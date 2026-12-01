# 🛠️ Guía para poner a funcionar Tura Limpia

**Versión:** Proyecto completo (entregas 1 a 4)

Esta guía explica, paso a paso y desde cero, cómo dejar funcionando Tura Limpia en un computador con Windows. Sirve para cualquier integrante del equipo y para verificar la entrega.

Al final vas a tener dos programas corriendo al mismo tiempo:

| Programa | Qué es | Dirección |
| --- | --- | --- |
| **Backend** (NestJS) | El servidor: guarda y valida los datos en PostgreSQL | http://localhost:3000 |
| **Frontend** (Angular) | La página web que se abre en el navegador | http://localhost:4200 |

---

## 0. ¿Qué terminal estoy usando?

Los comandos cambian un poco según la terminal. Mira cómo empieza la línea donde escribes:

| Si ves algo como… | Estás en… | Usa los comandos marcados como |
| --- | --- | --- |
| `PS C:\Users\...>` | **PowerShell** | **PowerShell** |
| `usuario@PC MINGW64 ~` o `UCRT64` y un `$` | **Git Bash / MSYS2** (también la terminal *bash* de VS Code) | **Bash** |

Donde no se indica nada, el comando es igual en las dos.

> ⚠️ El error `bash: Copy-Item: command not found` significa que escribiste un comando de PowerShell en Bash. Usa la versión **Bash**.

---

## 1. Programas que hay que tener instalados (una sola vez)

| Programa | Versión | Dónde se descarga |
| --- | --- | --- |
| Node.js | 22 o superior (LTS) | https://nodejs.org |
| PostgreSQL | 16 (sirve 15 o superior) | https://www.postgresql.org/download/windows |
| Git | cualquiera reciente | https://git-scm.com |
| Postman | cualquiera (opcional) | https://www.postman.com/downloads |

Al instalar PostgreSQL:
- **Anota la contraseña** que pongas para el usuario `postgres`. La vas a necesitar en el paso 3.
- Deja el puerto en `5432`.
- En la última pantalla puedes desmarcar *Stack Builder*.

Para comprobar que quedaron instalados:
```
node -v
git --version
```

---

## 2. Descargar el proyecto

**Opción A, desde GitHub:**
```
git clone https://github.com/Kevin-Cuama/Tura-Limpia-Remastered.git
cd Tura-Limpia-Remastered
```

**Opción B, desde el archivo comprimido:** descomprime `Tura-Limpia-Remastered-completo.zip` en una carpeta, por ejemplo `D:\Archivos\`.

En esta guía, la carpeta del proyecto se llama `Tura-Limpia-Remastered`. Adentro están `Backend`, `Frontend`, `Database`, `Docs` y `Evidencias`.

---

## 3. Crear la base de datos (una sola vez)

El proyecto **no** trae la base de datos hecha. Hay que crear un usuario y una base **vacía**; las tablas las crea el proyecto en el paso 5.

### 3.1 Abrir la consola de PostgreSQL

**Forma fácil:** presiona la tecla Windows, escribe **psql** y abre **SQL Shell (psql)**. Te hará varias preguntas:

```
Server [localhost]:        ← Enter
Database [postgres]:       ← Enter
Port [5432]:               ← Enter
Username [postgres]:       ← Enter
Contraseña para usuario postgres:   ← la contraseña de la instalación y Enter
```
Mientras escribes la contraseña no se ve nada en pantalla. Es normal.

**Otra forma (PowerShell):**
```powershell
& 'C:\Program Files\PostgreSQL\16\bin\psql.exe' -U postgres -h localhost
```
Si tu versión de PostgreSQL no es la 16, mira el número de la carpeta en `C:\Program Files\PostgreSQL\` y cámbialo en el comando.

### 3.2 Crear el usuario y la base

Cuando aparezca `postgres=#`, escribe estas líneas **una por una**, con Enter después de cada una:

```sql
CREATE USER tura WITH PASSWORD 'tura';
CREATE DATABASE tura_limpia OWNER tura;
\q
```

Debe responder `CREATE ROLE` y `CREATE DATABASE`. Si dice que **ya existen**, no pasa nada: sigue con el paso 4.

> Estas credenciales (`tura` / `tura`) son solo para trabajar en tu computador.

---

## 4. Configurar el backend (una sola vez)

Abre una terminal y entra a la carpeta del backend:

```
cd <carpeta-del-proyecto>/Backend/tura-limpia
```
(por ejemplo `cd /d/Archivos/Tura-Limpia-Remastered/Backend/tura-limpia` en Bash).

### 4.1 Instalar las dependencias
```
npm install
```
Los avisos de *vulnerabilities* o *deprecated* son normales. **No** ejecutes `npm audit fix`.

### 4.2 Crear el archivo `.env`

El `.env` guarda la conexión a la base de datos y las claves. **Sin este archivo nada funciona.**

**Bash:**
```bash
cp .env.example .env
notepad .env
```
**PowerShell:**
```powershell
Copy-Item .env.example .env
notepad .env
```
(En Bash, si `notepad` no abre, usa `nano .env`: guardas con Ctrl+O y Enter, y sales con Ctrl+X.)

Cambia **solo estas líneas**, guarda y cierra. Las demás se quedan como vienen:

```
DB_USER=tura
DB_PASS=tura
DB_NAME=tura_limpia
JWT_SECRET=escribe_aqui_un_texto_largo_y_aleatorio_123456789
ADMIN_CORREO=admin@turalimpia.com
ADMIN_CONTRASENA=Admin12345
```

Para generar un `JWT_SECRET` seguro puedes usar:
```
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

Para comprobar que quedó bien (Bash):
```bash
grep DB_ .env
```
Debe mostrar `DB_USER=tura`, `DB_PASS=tura` y `DB_NAME=tura_limpia`.

> 🔒 El `.env` **nunca** se sube a GitHub (ya está en `.gitignore`) y no debe salir en las capturas.

---

## 5. Crear las tablas y los datos de prueba (una sola vez)

En la misma terminal del backend:

```
npm run migrate
npm run seed
```

- `migrate` crea las **12 tablas**. Verás varias líneas que terminan en `migrated`.
- `seed` crea el **administrador** (con el correo y la contraseña del `.env`) y datos de prueba: 5 vehículos, 5 conductores, 8 barrios, 3 turnos, 3 rutas y 2 programaciones.

Si ves `◇ injected env (13) from .env` (un número mayor que 0), el `.env` se está leyendo bien. Si dice `(0)`, el archivo no existe o está en otra carpeta.

Los dos comandos se pueden repetir sin problema: no duplican datos.

---

## 6. Encender el backend

En la terminal del backend:
```
npm run start:dev
```
Está listo cuando aparecen:
```
Conexión exitosa con PostgreSQL
Nest application successfully started
```
**Deja esta terminal abierta** y no hagas clic dentro de ella: Windows puede congelarla (si pasa, entra y presiona **Esc**).

Puedes comprobarlo abriendo en el navegador http://localhost:3000/api/v1/login. Debe responder un mensaje de error en JSON, y eso significa que el servidor sí contesta.

---

## 7. Encender el frontend

Abre **otra terminal** (la del backend sigue corriendo):
```
cd <carpeta-del-proyecto>/Frontend/tura-limpia
npm install
npm start
```
Está listo cuando aparece `Local: http://localhost:4200/`. Deja esta terminal abierta también.

---

## 8. Entrar al sistema

1. Abre **http://localhost:4200** en el navegador.
2. Inicia sesión con las credenciales del `.env`:
   - **Correo:** `admin@turalimpia.com`
   - **Contraseña:** `Admin12345`
3. Debe abrir el **Panel** (dashboard) con los indicadores.

---

## 9. Comprobar que todo funciona

### Acceso (entrega 1)
| # | Qué hacer | Resultado esperado |
| --- | --- | --- |
| 1 | Sin sesión, abrir http://localhost:4200/dashboard | Redirige al login |
| 2 | Iniciar sesión con una contraseña incorrecta | "Correo o contraseña incorrectos." |
| 3 | Iniciar sesión bien y presionar F5 | La sesión sigue abierta |
| 4 | Clic en **Cerrar sesión** | Vuelve al login |

### Vehículos, conductores y dashboard (entrega 2)
| # | Qué hacer | Resultado esperado |
| --- | --- | --- |
| 1 | Vehículos → Registrar vehículo con placa `TLA101` | "Ya existe un vehículo con esa placa." |
| 2 | Registrar con la placa `12` y la marca vacía | Mensajes de validación en cada campo |
| 3 | Registrar `ABC123` y en la tabla cambiar su estado a Mantenimiento | El chip cambia de color y de texto |
| 4 | Ir al Panel | Total de vehículos +1 y En mantenimiento +1 |
| 5 | Desactivar el vehículo | Queda "Fuera de servicio" y desactivado |
| 6 | Conductores → Registrar con documento `1111000001` | "Ya existe un conductor con ese número de documento." |
| 7 | Desactivar un conductor y volver al Panel | Activos −1, Inactivos +1 |

### Barrios, rutas y mapa (entrega 3)
| # | Qué hacer | Resultado esperado |
| --- | --- | --- |
| 1 | Barrios → registrar "la playita" | "Ya existe un barrio con ese nombre." |
| 2 | Rutas → Crear ruta, elegir barrios y hacer clic en el mapa 3 o más veces | Aparece la línea con Inicio (I) y Final (F) |
| 3 | Guardar y volver a abrir la ruta | El recorrido se reconstruye igual |
| 4 | Suspender la ruta | Estado "Suspendida"; en el Panel, Suspendidas +1 |

> El mapa necesita **internet** para cargar el fondo (OpenStreetMap). Sin conexión se ve gris, pero los puntos y la línea se dibujan igual.

### Turnos y programación (entrega 4)
| # | Qué hacer | Resultado esperado |
| --- | --- | --- |
| 1 | Turnos → crear de 22:00 a 06:00 | "La hora de finalización debe ser posterior a la hora de inicio." |
| 2 | Programación → Programar ruta | Los vehículos en mantenimiento, los conductores inactivos o con licencia vencida y las rutas suspendidas o sin recorrido aparecen deshabilitados, con el motivo |
| 3 | Programar Ruta Isla Cascajal, turno Mañana, vehículo TLA101, lunes | Aviso de conflicto: TLA101 ya está en Ruta Centro los lunes de 06:00 a 14:00 |
| 4 | Panel → Servicios del día: cambiar la fecha y los filtros | La tabla muestra ruta, conductor, vehículo, horario y estado; "Ver mapa" abre el recorrido |

---

## 10. Pruebas automáticas (opcional)

Con el backend **apagado o encendido**, en una terminal dentro de `Backend/tura-limpia`:
```
npm test
npm run test:e2e
```
Deben pasar **65 pruebas unitarias** y **34 pruebas e2e**. Las e2e usan la base de datos del `.env`, así que antes hay que haber hecho el paso 5.

En `Frontend/tura-limpia`:
```
npm test
```
Deben pasar **21 pruebas**. Si la terminal se queda esperando, presiona `q` para salir.

---

## 11. Probar la API con Postman (opcional)

1. En Postman: **Import** → `Docs/Postman/Tura-Limpia-API.postman_collection.json`.
2. En la colección → **Variables**, pon `contrasena` = `Admin12345` y guarda.
3. **Run collection**: las 48 peticiones deben salir en verde.

---

## 12. Problemas comunes

| Mensaje o síntoma | Causa | Solución |
| --- | --- | --- |
| `bash: Copy-Item: command not found` | Comando de PowerShell en Bash | Usa `cp .env.example .env` |
| `client password must be a string` | No existe el `.env` o le falta `DB_PASS` | Haz el paso 4.2 |
| `node: .env: not found` | Estás en otra carpeta o no creaste el `.env` | Entra a `Backend/tura-limpia` y crea el `.env` |
| `injected env (0) from .env` | El `.env` está vacío o en otra carpeta | Revisa el paso 4.2 |
| `password authentication failed for user "tura"` | No se creó el usuario o la contraseña no coincide | Haz el paso 3.2 y revisa `DB_USER` y `DB_PASS` |
| `database "tura_limpia" does not exist` | Falta crear la base | Paso 3.2 |
| `connect ECONNREFUSED 127.0.0.1:5432` | PostgreSQL está apagado | Windows + R → `services.msc` → **postgresql-x64-16** → Iniciar |
| `'psql' no se reconoce` | psql no está en el PATH | Usa **SQL Shell (psql)** o la ruta completa del paso 3.1 |
| `Falta la variable JWT_SECRET` | `JWT_SECRET` vacío en el `.env` | Pon un texto largo (paso 4.2) |
| `port 3000 already in use` / `EADDRINUSE` | Ya hay otro backend encendido | Cierra la otra terminal o presiona Ctrl+C en ella |
| `port 4200 is already in use` | Ya hay otro frontend encendido | Ciérralo, o acepta usar otro puerto |
| El login dice "No se pudo conectar con el servidor" | El backend no está corriendo | Paso 6 |
| El login dice "Correo o contraseña incorrectos." con los datos correctos | El administrador no se creó (se corrió `seed` sin `.env`) | Vuelve a correr `npm run seed` |
| El login se queda en "Verificando…" | La terminal del backend se congeló | Entra a esa terminal y presiona **Esc** |
| El dashboard muestra un correo viejo | Sesión guardada de antes | Cierra sesión, o F12 → Application → Local Storage → Clear |
| Quiero empezar la base de cero | | `npm run migrate:undo:all`, luego `npm run migrate` y `npm run seed` |

---

## 13. Para usarlo otro día

Los pasos 1 a 5 se hacen **una sola vez**. Después solo hace falta:

1. Que PostgreSQL esté encendido (normalmente arranca solo con Windows).
2. **Terminal 1:** `cd Backend/tura-limpia` y `npm run start:dev`
3. **Terminal 2:** `cd Frontend/tura-limpia` y `npm start`
4. Abrir http://localhost:4200

Para apagar todo, presiona **Ctrl+C** en cada terminal.

Si hiciste `git pull` y llegaron cambios nuevos, antes de encender corre `npm install` en las dos carpetas y `npm run migrate` en el backend.

---

## 14. Versión pública (desde la entrega 3)

Para publicar la aplicación en internet (Render para el backend y la base de datos, Vercel para el frontend), sigue [Despliegue.md](Despliegue.md).

