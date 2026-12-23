# Worker `menezes-visita`

Recibe la encuesta de primera visita del sitio (`/assets/js/visita.js`) en `POST /api/visita`
y la envía por correo a `contacto_web@menezes.pro`.

## Puesta en marcha (una sola vez)

1. En Cloudflare, zona **menezes.pro** → **Email** → **Email Routing**: activarlo.
2. En **Destination addresses**, tener verificada la casilla que recibirá los avisos
   (Cloudflare solo deja enviar desde un Worker a direcciones de destino verificadas;
   una dirección de routing como `contacto_web@menezes.pro` no sirve como destino).
3. Desde esta carpeta, con una sesión de Cloudflare:

   ```
   npx wrangler login
   npx wrangler deploy
   npx wrangler secret put TO_ADDRESS   # la casilla verificada del paso 2
   ```

El Worker queda en la ruta `menezes.pro/api/visita`, envía desde `web@menezes.pro` a la casilla del secreto `TO_ADDRESS`.
Para cambiar remitente, destino u orígenes permitidos, editar `[vars]` en `wrangler.toml`.

## Formulario de la autoevaluación OPM3

`POST /api/opm3` recibe los datos de la empresa cuando alguien descarga el PDF de la autoevaluación
(`/assets/js/opm3-pdf.js`), un resumen de su puntaje y si desea contacto para una evaluación exhaustiva. El aviso sale desde `opm3_selfassessment@menezes.pro` y llega a la casilla de
`TO_ADDRESS`. Para que llegue a otra casilla verificada: `npx wrangler secret put OPM3_TO_ADDRESS`.
Para recibir también lo que se escriba directamente a esa dirección, crear en Email Routing una regla
`opm3_selfassessment@menezes.pro` → casilla verificada. Después de cambiar este código: `npx wrangler deploy`.

## Prueba

```
curl -X POST https://menezes.pro/api/visita \
  -H "Origin: https://menezes.pro" -H "Content-Type: application/json" \
  -d '{"name":"Prueba","email":"prueba@example.com","lang":"es","page":"/es/"}'
```
