# 🚀 Despliegue de Tura Limpia

**Aplicación publicada:** https://tura-limpia.vercel.app/

| Parte | Proveedor | Plan | Dónde se configura |
| --- | --- | --- | --- |
| Base de datos PostgreSQL | Neon | Free | Panel de Neon; su cadena de conexión va en `DATABASE_URL` del backend |
| Backend NestJS | Render | Free | Panel de Render (variables de entorno) |
| Frontend Angular | Vercel | Hobby (gratis) | `Frontend/tura-limpia/vercel.json` |

> ⚠️ Ninguna contraseña ni secreto va en GitHub. Todo se escribe en los paneles de Neon, Render y Vercel.

**Repositorio que se despliega.** El repositorio oficial es el de Kevin Cuama. No fue posible conectarlo directamente con Render y Vercel, así que se despliega desde una copia espejo en la cuenta de GitHub de Harold Arroyo, con el mismo contenido de la rama `Produccion` (ver la sección 5 para mantenerla al día).

## 1. Base de datos en Neon

1. Entrar a https://neon.tech, crear un proyecto (por ejemplo `tura-limpia`) con PostgreSQL 16 y una base `tura_limpia`.
2. En **Connection Details**, copiar la cadena de conexión. Tiene esta forma (con los datos reales en lugar de los de ejemplo):

   `postgresql://usuario:contraseña@ep-xxxx.us-east-2.aws.neon.tech/tura_limpia?sslmode=require`

3. No hace falta crear tablas: el backend corre las migraciones y los seeders cada vez que arranca, y no duplican datos si se repiten.

## 2. Backend en Render

1. Entrar a https://render.com con la cuenta de GitHub dueña de la copia espejo.
2. **New → Web Service** y elegir el repositorio y la rama.
3. Configuración:

| Campo | Valor |
| --- | --- |
| Root Directory | `Backend/tura-limpia` |
| Runtime | Node |
| Build Command | `npm ci && npm run build` |
| Start Command | `npm run migrate && npm run seed && npm run start:prod` |
| Health Check Path | `/api/v1/salud` |
| Instance Type | Free |

4. Variables de entorno (**Environment**):

| Variable | Valor |
| --- | --- |
| `NODE_VERSION` | `22` |
| `DATABASE_URL` | La cadena de conexión de Neon (paso 1) |
| `DB_SSL` | `true` (Neon exige conexión cifrada) |
| `JWT_SECRET` | Un texto largo y aleatorio (Render lo puede generar con **Generate**) |
| `JWT_EXPIRES_IN` | `8h` |
| `ADMIN_NOMBRE` | `Administrador` |
| `ADMIN_CORREO` | `admin@turalimpia.com` |
| `ADMIN_CONTRASENA` | Una contraseña segura; se comparte con el profesor por Teams, no por GitHub |
| `CORS_ORIGENES` | `https://tura-limpia.vercel.app` (sin `/` al final) |

5. **Create Web Service**. El primer despliegue tarda unos minutos. Al terminar, el backend queda en `https://tura-limpia-api.onrender.com`.
6. Verificar en el navegador: `https://tura-limpia-api.onrender.com/api/v1/salud` debe responder `{"estado":"ok","baseDeDatos":"conectada",…}`.

Si Render asigna otra dirección (por ejemplo `tura-limpia-api-x1y2.onrender.com`), hay que ponerla en `vercel.json` (sección 3).

**Alternativa con la base de Render.** `render.yaml`, en la raíz del repositorio, describe el despliegue con la base de datos de Render (**New → Blueprint**): crea `tura-limpia-db` y el backend con `DATABASE_URL` tomada de esa base y `DB_SSL=false`. La base gratis de Render vence a los 30 días; la de Neon no. Para la versión publicada se usa Neon.

## 3. Frontend en Vercel

1. Si la dirección del backend no es `https://tura-limpia-api.onrender.com`, cambiarla en `Frontend/tura-limpia/vercel.json` (`rewrites` → `destination`) y hacer commit.
2. Entrar a https://vercel.com con la cuenta de GitHub dueña de la copia espejo → **Add New → Project** → importar el repositorio.
3. **Root Directory:** `Frontend/tura-limpia`. Framework: *Other* (el resto lo toma de `vercel.json`).
4. **Deploy**. La dirección queda en https://tura-limpia.vercel.app/.

¿Por qué el frontend no tiene variables? `vercel.json` reenvía todo lo que empieza por `/api` al backend en Render. Para el navegador todo está en el mismo dominio, así que no hay problemas de CORS y no hay que recompilar si cambia algo del backend. La segunda regla devuelve `index.html` para que las rutas de Angular funcionen al recargar la página.

## 4. Comprobar que todo funciona

1. Abrir https://tura-limpia.vercel.app/api/v1/salud: debe responder `"estado":"ok"` y `"baseDeDatos":"conectada"`. Esa petición pasa por Vercel, llega a Render y consulta Neon.
2. Abrir https://tura-limpia.vercel.app/, iniciar sesión, registrar un vehículo y recargar la página: el vehículo debe seguir ahí.
3. Con Postman: importar `Docs/Postman/Tura-Limpia-Produccion.postman_environment.json`, elegir ese entorno, poner la contraseña en la variable `contrasena` y ejecutar la colección. Ojo: la colección crea registros de prueba (vehículos, rutas, programaciones…) en la base publicada.

## 5. Mantener la copia espejo al día

Los cambios se hacen siempre en el repositorio oficial. Cuando se fusiona algo en `Produccion`, se sube también a la copia espejo, y Render y Vercel vuelven a desplegar solos. En un clon del repositorio oficial que tenga la copia como remoto `espejo`:

```
git fetch origin Produccion
git push espejo origin/Produccion:refs/heads/main
```

(Si la rama de la copia no se llama `main`, se cambia ese nombre.)

## Problemas comunes

| Síntoma | Causa y solución |
| --- | --- |
| El login muestra "No se pudo conectar con el servidor" | El backend está dormido o la dirección de `vercel.json` está mal. Abrir `/api/v1/salud` del backend y revisar el `destination`. |
| La primera petición tarda unos 50 segundos | El plan gratis de Render duerme el backend tras 15 minutos sin uso, y Neon suspende la base tras unos minutos sin consultas. Antes de una revisión, abrir la dirección de salud para despertarlos. |
| Al recargar una página de Vercel sale 404 | Falta la regla `"/(.*)" → "/index.html"` de `vercel.json`. |
| Render: `connection is insecure`, `SSL required` o `no encryption` | Falta `DB_SSL=true` (Neon exige SSL). |
| Render: `password authentication failed` | La cadena de `DATABASE_URL` está incompleta o la contraseña cambió en Neon; volver a copiarla. |
| Render: `Falta la variable JWT_SECRET` | La variable se borró: en Environment, *Generate* un valor nuevo. |
| El navegador muestra un error de CORS | `CORS_ORIGENES` no coincide con la dirección de Vercel (sin `/` al final). |
| El mapa sale gris | Bloqueo de red a `tile.openstreetmap.org`; probar en otra red. Los puntos y la línea se dibujan igual. |
