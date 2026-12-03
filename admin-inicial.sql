-- Ejecutá en SQL Editor después de confirmar tu correo.
-- Reemplazá el ejemplo por TU correo registrado.
do $$
declare
  admin_email constant text := 'tu-correo@ejemplo.com';
  admin_id uuid;
begin
  if admin_email = 'tu-correo@ejemplo.com' then
    raise exception 'Reemplazá el correo de ejemplo por el tuyo';
  end if;
  select id into strict admin_id from auth.users
  where lower(email) = lower(admin_email) and email_confirmed_at is not null and not is_anonymous;
  insert into vcp_private.admins(user_id) values(admin_id) on conflict do nothing;
end $$;
