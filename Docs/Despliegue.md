# 🚀 Despliegue de Tura Limpia (URL pública)

Obligatorio desde la **entrega 3**. Se recomienda hacerlo apenas se fusione la entrega 2.

| Parte | Proveedor | Plan | Archivo de configuración |
| --- | --- | --- | --- |
| Base de datos PostgreSQL | Render | Gratis | `render.yaml` (raíz del repositorio) |
| Backend NestJS | Render | Gratis | `render.yaml` |
| Frontend Angular | Vercel | Hobby (gratis) | `Frontend/tura-limpia/vercel.json` |

> ⚠️ Ninguna contraseña ni secreto va en GitHub. Todo se escribe en los paneles de Render y Vercel.

## 1. Backend y base de datos en Render

1. Entrar a https://render.com con la cuenta de GitHub del líder.
2. **New → Blueprint** y elegir el repositorio `Tura-Limpia-Remastered`, rama `Produccion`.
3. Render lee `render.yaml` y propone crear `tura-limpia-db` (PostgreSQL) y `tura-limpia-api` (backend). Pedirá tres valores:
   - `ADMIN_CORREO`: `admin@turalimpia.com`
   - `ADMIN_CONTRASENA`: una contraseña segura (se envía al profesor por Teams, no por GitHub).
   - `CORS_ORIGENES`: dejar vacío por ahora; se llena en el paso 3.
4. **Apply**. El primer despliegue tarda unos minutos. Al arrancar, el backend ejecuta las migraciones y los seeders (no duplican datos si se repiten).
5. Verificar en el navegador: `https://tura-limpia-api.onrender.com/api/v1/salud` debe responder `{"estado":"ok","baseDeDatos":"conectada",…}`.

Si Render asigna otra URL (por ejemplo `tura-limpia-api-x1y2.onrender.com`), anótenla para el paso 2.

**Plan gratis de Render:** el backend se "duerme" tras 15 minutos sin uso; la primera petición tarda ~50 segundos en despertarlo. Antes de la revisión del profesor, abran la URL de salud para despertarlo. La base gratis dura 30 días: alcanza para el semestre (cierre 15 de diciembre).

## 2. Frontend en Vercel

1. Si la URL del backend no es `https://tura-limpia-api.onrender.com`, cambiarla en `Frontend/tura-limpia/vercel.json` (`rewrites` → `destination`) y hacer commit.
2. Entrar a https://vercel.com con GitHub → **Add New → Project** → importar el repositorio.
3. **Root Directory:** `Frontend/tura-limpia`. Framework: *Other* (el resto lo toma de `vercel.json`).
4. **Deploy**. Vercel entrega una URL como `https://tura-limpia.vercel.app`.

¿Por qué no hay variables en el frontend? `vercel.json` reenvía todo lo que empieza por `/api` al backend de Render. Para el navegador todo está en el mismo dominio, así que no hay problemas de CORS y no hay que recompilar si cambia algo del backend.

## 3. Cerrar el círculo

1. En Render → `tura-limpia-api` → **Environment**, poner `CORS_ORIGENES` = URL de Vercel (sin `/` al final) y guardar.
2. Abrir la URL de Vercel, iniciar sesión, crear un vehículo, recargar la página: el vehículo debe seguir ahí (los datos persisten).
3. Poner las dos URL en el README (sección **Acceso a la plataforma**).

## Problemas comunes

| Síntoma | Causa y solución |
| --- | --- |
| El login muestra "No se pudo conectar con el servidor" | El backend está dormido o la URL de `vercel.json` está mal. Abrir `/api/v1/salud` del backend y revisar el `destination`. |
| Al recargar una página de Vercel sale 404 | Falta la regla `"/(.*)" → "/index.html"` de `vercel.json`. |
| Render: `password authentication failed` o `SSL required` | Con la base interna de Render `DB_SSL=false`. Con Neon u otra base externa, `DB_SSL=true`. |
| Render: `Falta la variable JWT_SECRET` | La variable se borró: en Environment, *Generate* un valor nuevo. |
| El mapa sale gris | Bloqueo de red a `tile.openstreetmap.org`; probar en otra red. Los puntos y la línea se dibujan igual. |
