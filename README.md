# TrámitesPDF — web pública

Sitio estático (HTML + CSS, sin JavaScript, sin build) de la app Android «TrámitesPDF» (`es.tramitespdf.app`), publicador MRodas Digital.

- `index.html`: landing.
- `privacidad/index.html`: política de privacidad.
- `_headers`: cabeceras de seguridad (CSP estricta) de Cloudflare Pages.
- `fonts/` y `licenses/fonts/`: Plus Jakarta Sans, Inter y JetBrains Mono (licencia OFL), servidas desde el propio dominio.

## Probar en local

    python3 -m http.server 8000

## Despliegue en Cloudflare Pages (sin build)

1. Pages > Crear proyecto > Conectar a Git y elegir este repositorio.
2. Framework preset: *None*. Build command: vacío. Build output directory: `/` (raíz).
3. Añadir el dominio personalizado `tramitespdf.app`.

Los archivos se sirven tal cual. Antes de publicar la app, completar los datos de identificación del titular exigidos por la LSSI-CE.
