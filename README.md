# Ariel & Valentina — sitio de tango

Landing bilingüe creada con Astro, React, Tailwind CSS, Sanity y Cloudinary. El contenido inicial se toma de `src/content/landing.ts`; al configurar Sanity, las páginas se generan desde las entradas `landingPage` en español e inglés.

## Desarrollo local

1. Instalar Node.js 22.12 o posterior y ejecutar `npm install`.
2. Copiar `.env.example` a `.env` y completar:
   - `PUBLIC_SANITY_PROJECT_ID` y `PUBLIC_SANITY_DATASET` para conectar el CMS.
   - `SANITY_API_READ_TOKEN` solo si el dataset es privado (guardarlo como variable secreta).
   - `PUBLIC_CLOUDINARY_CLOUD_NAME` para servir fotos optimizadas.
   - `PUBLIC_SITE_URL` con el dominio canónico (por ejemplo, `https://tudominio.com`) para habilitar canonical y hreflang.
3. Ejecutar `npm run dev`. Sin credenciales de Sanity, el sitio usa contenido de ejemplo.
4. Ejecutar `npm run sanity` para iniciar el CMS en otra terminal. En `studio/.env.local`, definir `SANITY_STUDIO_PROJECT_ID`, `SANITY_STUDIO_DATASET`, `SANITY_STUDIO_CLOUDINARY_CLOUD_NAME` y `SANITY_STUDIO_CLOUDINARY_UPLOAD_PRESET`.

Crear un proyecto/dataset de Sanity y un preset de carga **unsigned** en Cloudinary. El preset es público por diseño: restringir formatos y tamaño de archivo desde Cloudinary. En el CMS, crear una entrada `Landing page` para cada idioma. El campo de imagen permite cargar directamente a Cloudinary y guardar su public ID en Sanity.

## Deploy

Importar el repositorio en Vercel, configurar las variables `PUBLIC_*` y desplegar. La salida es estática; para publicar cambios del CMS sin esperar otro cambio de código, configurar un webhook de Sanity que dispare un nuevo deploy de Vercel. El sitio publica `/es/` y `/en/`; la raíz redirige a español.

Los videos se agregan en Sanity con URL de YouTube o Vimeo. Las imágenes se entregan desde Cloudinary con `f_webp,q_auto` y límite de ancho.
