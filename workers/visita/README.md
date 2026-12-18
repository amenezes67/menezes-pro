# Worker `menezes-visita`

Recibe la encuesta de primera visita del sitio (`/assets/js/visita.js`) en `POST /api/visita`
y la envía por correo a `contacto_web@menezes.pro`.

## Puesta en marcha (una sola vez)

1. En Cloudflare, zona **menezes.pro** → **Email** → **Email Routing**: activarlo.
2. En **Destination addresses**, agregar y verificar `contacto_web@menezes.pro`
   (llega un correo de confirmación a esa casilla).
3. Desde esta carpeta, con una sesión de Cloudflare:

   ```
   npx wrangler login
   npx wrangler deploy
   ```

El Worker queda en la ruta `menezes.pro/api/visita` y envía desde `web@menezes.pro`.
Para cambiar remitente, destino u orígenes permitidos, editar `[vars]` en `wrangler.toml`.

## Prueba

```
curl -X POST https://menezes.pro/api/visita \
  -H "Origin: https://menezes.pro" -H "Content-Type: application/json" \
  -d '{"name":"Prueba","email":"prueba@example.com","lang":"es","page":"/es/"}'
```
