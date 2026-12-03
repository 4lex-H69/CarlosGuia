begin;
create table if not exists public.vcp_posts (
  id uuid primary key,
  owner_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  place text not null check (place ~ '^[a-z0-9-]{1,220}$'),
  alias text not null check (length(trim(alias)) between 1 and 40),
  body text not null check (length(trim(body)) between 1 and 1800),
  stars smallint check (stars between 1 and 5),
  photo text check (length(photo) <= 350000 and photo ~ '^data:image/jpeg;base64,/9j/[a-zA-Z0-9+/=]+$'),
  created_at timestamptz not null default now()
);
create table if not exists public.vcp_comments (
  id uuid primary key,
  post_id uuid not null references public.vcp_posts(id) on delete cascade,
  owner_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  alias text not null check (length(trim(alias)) between 1 and 40),
  body text not null check (length(trim(body)) between 1 and 600),
  created_at timestamptz not null default now()
);
create index if not exists vcp_posts_feed on public.vcp_posts(created_at desc,id desc);
create index if not exists vcp_places_feed on public.vcp_posts(place,created_at desc,id desc);
create index if not exists vcp_comment_thread on public.vcp_comments(post_id,created_at,id);
alter table public.vcp_posts enable row level security;
alter table public.vcp_comments enable row level security;
revoke all on public.vcp_posts,public.vcp_comments from public,anon,authenticated;
grant select on public.vcp_posts,public.vcp_comments to anon,authenticated;
grant insert(id,place,alias,body,stars,photo) on public.vcp_posts to authenticated;
grant insert(id,post_id,alias,body) on public.vcp_comments to authenticated;
grant delete on public.vcp_posts,public.vcp_comments to authenticated;
create schema if not exists vcp_private;
revoke all on schema vcp_private from public,anon,authenticated;
create table if not exists vcp_private.admins (
  user_id uuid primary key references auth.users(id) on delete cascade
);
create table if not exists vcp_private.bans (
  user_id uuid primary key references auth.users(id) on delete cascade,
  reason text not null
);
create table if not exists vcp_private.moderation_log (
  id bigint generated always as identity primary key,
  actor_id uuid not null,
  target_id uuid not null,
  action text not null,
  reason text not null,
  created_at timestamptz not null default now()
);
revoke all on all tables in schema vcp_private from public,anon,authenticated;

create or replace function public.vcp_forum_access()
returns jsonb language sql stable security definer set search_path = ''
as $$
  select jsonb_build_object(
    'admin', exists(select 1 from vcp_private.admins where user_id = auth.uid()),
    'ban_reason', (select reason from vcp_private.bans where user_id = auth.uid()),
    'registered', exists(select 1 from auth.users where id = auth.uid()
                          and email_confirmed_at is not null and not is_anonymous)
  );
$$;

create or replace function public.vcp_forum_accounts(search text default '', page_offset integer default 0)
returns table(user_id uuid, email text, ban_reason text)
language plpgsql stable security definer set search_path = ''
as $$
begin
  if not exists(select 1 from vcp_private.admins a where a.user_id = auth.uid()) then
    raise exception 'Permiso de administrador requerido' using errcode = '42501';
  end if;
  return query select u.id, u.email::text, b.reason from auth.users u
    left join vcp_private.bans b on b.user_id = u.id
    where not u.is_anonymous and u.email_confirmed_at is not null
      and strpos(lower(coalesce(u.email,'')), lower(left(coalesce(search,''),254))) > 0
    order by u.created_at desc,u.id limit 26 offset greatest(coalesce(page_offset,0),0);
end;
$$;

create or replace function public.vcp_forum_moderate(operation text, target uuid, reason text)
returns void language plpgsql security definer set search_path = ''
as $$
declare
  actor uuid := auth.uid();
  explanation text := trim(coalesce(reason,''));
begin
  if not exists(select 1 from vcp_private.admins where user_id = actor) then
    raise exception 'Permiso de administrador requerido' using errcode = '42501';
  end if;
  if target is null or length(explanation) not between 1 and 300 then
    raise exception 'Indicá un motivo de 1 a 300 caracteres';
  end if;
  case operation
    when 'delete_post' then
      delete from public.vcp_posts where id=target;
    when 'delete_comment' then
      delete from public.vcp_comments where id=target;
    when 'ban', 'unban' then
      if exists(select 1 from vcp_private.admins where user_id=target) then
        raise exception 'Las cuentas administradoras están protegidas';
      end if;
      if operation='ban' then
        insert into vcp_private.bans(user_id,reason) select id,explanation from auth.users where id=target
          on conflict(user_id) do update set reason=excluded.reason;
      else
        delete from vcp_private.bans where user_id=target;
      end if;
    else
      raise exception 'Acción desconocida';
  end case;
  if not found then raise exception 'No se encontró el elemento'; end if;
  insert into vcp_private.moderation_log(actor_id,target_id,action,reason)
    values(actor,target,operation,explanation);
end;
$$;
revoke execute on function public.vcp_forum_access(),public.vcp_forum_accounts(text,integer),
  public.vcp_forum_moderate(text,uuid,text) from public,anon,authenticated;
grant execute on function public.vcp_forum_access(),public.vcp_forum_accounts(text,integer),
  public.vcp_forum_moderate(text,uuid,text) to authenticated;

do $$
declare t text;
begin
  foreach t in array array['vcp_posts','vcp_comments'] loop
    execute format('drop policy if exists public_read on public.%I',t);
    execute format('create policy public_read on public.%I for select using (true)',t);
    execute format('drop policy if exists author_insert on public.%I',t);
    execute format('drop policy if exists author_delete on public.%I',t);
    execute format('create policy author_insert on public.%I for insert to authenticated with check
      (owner_id = (select auth.uid()) and (select (public.vcp_forum_access()->>''registered'')::boolean)
      and (select public.vcp_forum_access()->>''ban_reason'') is null)',t);
    execute format('create policy author_delete on public.%I for delete to authenticated using
      (owner_id = (select auth.uid()) and (select public.vcp_forum_access()->>''ban_reason'') is null)',t);
  end loop;
end $$;
commit;
