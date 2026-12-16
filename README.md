# TrámitesPDF — web pública (`tramitespdf.app`)

Sitio estático (HTML + CSS + JavaScript mínimo propio, sin frameworks, sin cookies y sin dependencias externas) de la aplicación Android **TrámitesPDF** (`es.tramitespdf.app`), publicada por **MRodas Digital**.

## Estructura principal

- `index.html`: portada principal con simulador interactivo de DNI protegido, comparador de compresión por sede electrónica, demostración de anonimizado para IA, las 13 herramientas de la app Android, modelo de precio sin suscripciones, preguntas frecuentes y enlaces a guías.
- `herramientas/index.html`: página informativa de la futura versión Web / PWA («Próximamente»).
- `guias/`: directorio con 8 guías SEO prácticas orientadas a trámites en España.
- `privacidad/index.html`: política de privacidad oficial en `/privacidad/` (URL enlazada en Google Play).
- `aviso-legal/index.html`: aviso legal conforme a la LSSI-CE (completar datos fiscales del titular antes de activar publicidad o servicios remunerados en la web).
- `styles.css` y `app.js`: sistema visual «Bóveda Cobalto» (claro/oscuro) e interactividad local sin cookies.
- `_headers`: cabeceras de seguridad de Cloudflare (`Content-Security-Policy` estricta con `connect-src 'none'`, HSTS, `X-Frame-Options: DENY`).
- `fonts/` y `licenses/fonts/`: tipografías Plus Jakarta Sans, Inter y JetBrains Mono (licencia OFL), optimizadas en `.woff2` (con `.ttf` de respaldo) y servidas desde el propio dominio.

## Probar en local

Para probar la navegación básica:

```bash
python3 -m http.server 8000
```

## Despliegue en Cloudflare

1. El proyecto incluye `wrangler.jsonc` para Cloudflare Workers Static Assets (`auto-trailing-slash` y `404-page`).
2. Cada `push` a la rama `main` despliega automáticamente en `tramitespdf.app`.
3. Antes de activar Google AdMob / `app-ads.txt` o servicios remunerados web, añadir `app-ads.txt` en la raíz y completar los datos identificativos del titular en `aviso-legal/index.html`.
