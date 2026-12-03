# Publicar CarlosGuia con cuentas y moderación

La carpeta CarlosGuia contiene la web estática. GitHub Pages entrega sus archivos y Supabase guarda las cuentas, reseñas, comentarios, fotos y acciones de moderación. Los visitantes leen el foro sin iniciar sesión. Para participar pueden entrar con Google o confirmar su correo al crear una cuenta con contraseña.

## Conectar tu proyecto

1. En **Supabase → SQL Editor**, ejecutá todo **foro.sql**. Podés usar tu proyecto anterior de CarlosGuia. El script actualiza las reglas y conserva publicaciones y comentarios existentes.
2. En **Authentication → Sign In / Providers**, habilitá el proveedor Email, el registro y la confirmación de correo. Podés desactivar **Allow anonymous sign-ins**. Una cuenta anónima anterior mantiene su contenido público y necesita registrarse para volver a participar.
3. En **Authentication → URL Configuration**, configurá **Site URL** con la dirección pública de la guía. Agregá la URL exacta de **foro.html** a **Redirect URLs**, incluida la carpeta de tu proyecto si tu GitHub Pages tiene una. El enlace de confirmación vuelve a esa página.
4. Copiá **Project URL** y la clave pública **publishable** o **anon** a **foro-config.js**. Las contraseñas y claves privadas quedan fuera de la carpeta pública.
5. Subí la carpeta al directorio que publica tu GitHub Pages. Si ya tenés un **foro-config.js** válido, conservá tus valores al actualizar. Abrí **Comunidad → Mi cuenta → Crear cuenta** y confirmá tu correo.

## Habilitar Continuar con Google

1. En **Supabase → Authentication → Sign In / Providers → Google**, copiá la URL de callback del proyecto.
2. En **Google Auth Platform**, configurá la pantalla de consentimiento como **CarlosGuia** y elegí audiencia **Externa**. Creá un cliente OAuth de tipo **Aplicación web**. En **Orígenes autorizados de JavaScript**, poné `https://4lex-h69.github.io`. En **URI de redireccionamiento autorizados**, pegá el callback de Supabase.
3. En la configuración del proveedor **Google** de Supabase, activalo y pegá el **Client ID** y el **Client Secret**. El secreto se guarda en Supabase. En **URL Configuration → Redirect URLs**, agregá `https://4lex-h69.github.io/CarlosGuia/foro.html`.
4. Para una prueba con audiencia externa en estado **Testing**, agregá tu cuenta a **Test users**. Para que pueda entrar el público, publicá la aplicación en **Audience**. El botón aparece en **Comunidad → Mi cuenta** al habilitar el proveedor.

[Documentación de Google en Supabase](https://supabase.com/docs/guides/auth/social-sign-in/auth-google)

## Activar tu cuenta administradora

1. En **Supabase → SQL Editor**, pegá **admin-inicial.sql**, reemplazá el correo de ejemplo por el mismo correo confirmado de tu cuenta y ejecutalo.
2. Entrá al foro con esa cuenta y recargá. Aparece **Moderación**. Desde cada publicación o comentario podés retirar el contenido o bloquear a su autor. Desde el panel podés buscar cuentas por correo y bloquearlas o desbloquearlas.
3. Cada acción requiere un motivo y queda registrada con fecha e ID del administrador en **vcp_private.moderation_log**. El bloqueo corta las escrituras de esa cuenta en el foro, incluso con una sesión ya iniciada. El contenido anterior se puede retirar por separado.

El modo de prueba aparece cuando **foro-config.js** está vacío. Sus aportes se guardan solamente en el navegador. Para probar dos usuarios y la confirmación de correo se necesita un proyecto conectado.

Documentación de [GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages) y [registro por contraseña en Supabase](https://supabase.com/docs/guides/auth/passwords).
