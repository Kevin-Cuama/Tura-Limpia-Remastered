# ♻️ Tura Limpia

**Tura Limpia** es una plataforma web para gestionar y planificar las operaciones de recolección y barrido en Buenaventura: administra de forma centralizada vehículos, conductores, barrios, rutas (con su recorrido en el mapa), turnos y la programación de servicios, e incluye un dashboard con indicadores reales y los servicios del día.

---

**Acceso a la plataforma**

| | Enlace |
| --- | --- |
| Repositorio | https://github.com/Kevin-Cuama/Tura-Limpia-Remastered |
| **Aplicación desplegada** | **https://tura-limpia.vercel.app/** |
| Estado del backend | https://tura-limpia.vercel.app/api/v1/salud (Vercel reenvía `/api` al backend en Render) |
| **Documentación interactiva de la API** | https://tura-limpia.vercel.app/api/docs (Swagger) |
| Releases | [semana-1](https://github.com/Kevin-Cuama/Tura-Limpia-Remastered/releases/tag/semana-1) · [semana-2](https://github.com/Kevin-Cuama/Tura-Limpia-Remastered/releases/tag/semana-2) · [Semana-3](https://github.com/Kevin-Cuama/Tura-Limpia-Remastered/releases/tag/Semana-3) · [semana-4](https://github.com/Kevin-Cuama/Tura-Limpia-Remastered/releases/tag/semana-4) · [todos](https://github.com/Kevin-Cuama/Tura-Limpia-Remastered/releases) |
| **Guía para ponerlo a funcionar** | [Docs/Guia-de-instalacion.md](Docs/Guia-de-instalacion.md) |
| **Manual de usuario** | [Docs/Manual de Usuario/Manual-de-Usuario.pdf](Docs/Manual%20de%20Usuario/Manual-de-Usuario.pdf) |
| **Evidencias (capturas)** | [Evidencias/README.md](Evidencias/README.md): [semana 1](Evidencias/README.md#semana-1-acceso-administrativo) · [semana 2](Evidencias/README.md#semana-2-vehículos-conductores-y-dashboard) · [semana 3](Evidencias/README.md#semana-3-barrios-rutas-y-mapa) · [semana 4](Evidencias/README.md#semana-4-turnos-programación-y-servicios-del-día) · [entrega final](Evidencias/README.md#entrega-final-seguridad-documentación-de-la-api-pruebas-y-frontend) |
| Índice de la documentación | [Docs/README.md](Docs/README.md) |
| Registro de cambios por entrega | [CHANGELOG.md](CHANGELOG.md) |
| Guía de despliegue | [Docs/Despliegue.md](Docs/Despliegue.md) |
| Cómo contribuir | [CONTRIBUTING.md](CONTRIBUTING.md) |

> [!NOTE]
> **Aviso sobre el tiempo de carga inicial:** A causa del desuso o la inactividad del enlace (plan gratuito de Render), el servidor backend entra en reposo tras 15 minutos sin actividad; por ello, es posible que la próxima vez que se use la plataforma se demore aproximadamente entre **30 y 50 segundos** en responder mientras el servicio vuelve a iniciar. Una vez activo, el resto de consultas responden con normalidad.

**Usuario local de prueba:** `admin@turalimpia.com` / `Admin12345`. Las credenciales de la versión pública las envía el líder por Teams.

## ✨ Funcionalidades

| Módulo | Qué permite | Requisitos | Entrega |
|--------|-------------|------------|---------|
| Acceso | Inicio y cierre de sesión (token JWT revocable), control de acceso al panel y creación del administrador inicial. | RF-01 a RF-04 | 1 ✅ |
| Vehículos | Registrar, listar, buscar, consultar, editar, desactivar y activar. Placa única. Estado operativo: disponible, en servicio, mantenimiento o fuera de servicio. | RF-05, RF-06 | 2 ✅ |
| Conductores | Registrar, listar, consultar, editar, desactivar y activar. Documento y licencia únicos, categoría y vencimiento de la licencia (avisa si está vencida). | RF-07, RF-08 | 2 ✅ |
| Barrios y sectores | Registrar, listar y editar. Nombre único sin importar mayúsculas. | RF-09 | 3 ✅ |
| Rutas | Crear, listar, consultar, editar, suspender y reactivar, con nombre, descripción, tipo de servicio, estado y barrios. | RF-10, RF-11 | 3 ✅ |
| Mapa | Mapa centrado en Buenaventura: se marcan los puntos del inicio al final, se dibuja el recorrido, se guarda en la base y se reconstruye al consultar o editar. | RF-12, RF-13 | 3 ✅ |
| Turnos | Crear, listar y editar turnos; la hora de fin debe ser posterior a la de inicio. | RF-14 | 4 ✅ |
| Programación | Programar una ruta con vehículo, conductor, turno, fecha y días; editar, desactivar, reactivar y cancelar. No permite recursos no disponibles y advierte cruces de horario. | RF-15 a RF-18 | 4 ✅ |
| Dashboard | Indicadores reales de vehículos, conductores, rutas y programaciones; tabla de servicios del día filtrable por fecha, ruta, conductor y vehículo, con acceso al mapa del recorrido. | RF-19, RF-20 | 2–4 ✅ |
| Seguridad y API | Cabeceras de seguridad HTTP, límite de 5 intentos fallidos de inicio de sesión por minuto, documentación interactiva de la API en `/api/docs` y mensaje en español para las direcciones que no existen. | RNF-07, RNF-16 a RNF-18 | Final ✅ |
| Interfaz | Modo oscuro automático o elegido con un botón, tablas en tarjetas en el celular, descarga de vehículos y conductores en CSV, impresión de los servicios del día, aviso de cambios sin guardar, indicador de carga, página "No encontrada" y enlace "Saltar al contenido". | RNF-07, RNF-08, RNF-15 | Final ✅ |

Cada requisito, con su endpoint, pantalla, criterios de aceptación, pruebas y evidencias, está en la [matriz de trazabilidad](Docs/Trazabilidad.pdf).

## 🛠️ Tecnologías

| Capa | Tecnología |
|------|------------|
| Frontend | Angular 22 (componentes standalone y signals), TypeScript, Leaflet + OpenStreetMap |
| Backend | NestJS 12, TypeScript, Sequelize 6, JWT, bcrypt, class-validator, helmet, Swagger (OpenAPI), Vitest + Supertest |
| Base de datos | PostgreSQL 16 en local y PostgreSQL 17 en Neon |
| Despliegue | Vercel (frontend), Render (backend) y Neon (base de datos PostgreSQL) |
| Control de versiones | Git, GitHub (ramas, pull requests y releases) |

## 🧱 Arquitectura

```
Navegador (Angular) ──/api/v1──► Vercel (reenvía /api) ──► Render: NestJS ──► Neon: PostgreSQL
   │ authInterceptor agrega el token          │ helmet agrega las cabeceras de seguridad
   │ authGuard protege las páginas            │ AdministradorGuard valida token y rol en cada petición
   └ Leaflet dibuja el recorrido             │ ValidationPipe valida los datos (mensajes en español)
                                             └ Controlador → Servicio (reglas) → Repositorio → Modelo Sequelize
```

- **Backend** (`Backend/tura-limpia/src/modules/<módulo>/`): cada módulo tiene `controllers`, `services`, `repositories`, `models` y `dtos`. Las reglas de programación (RF-17, RF-18, RF-20) están en funciones puras en `programaciones/services/reglas-programacion.ts`, con sus propias pruebas. Lo común a todos los módulos (guard, filtros de errores, límite de intentos, paginación) está en `src/core/`.
- **Frontend** (`Frontend/tura-limpia/src/app/`): `core` (modelos, servicios de la API, guard, interceptor), `shared` (mapa, avisos, confirmación, paginador), `features/<módulo>` (una pantalla de lista y una de formulario por módulo). Las páginas se cargan bajo demanda (lazy loading).
- **Base de datos**: la crean las migraciones; ver [Database/README.md](Database/README.md) y el [diccionario de datos](Database/Diccionario-de-Datos.pdf).

## 📚 Documentación

El [índice de la documentación](Docs/README.md) lista todos los documentos y dice cuál es la versión vigente de cada uno. Los principales:

| Tema | Documentos |
| --- | --- |
| Contexto y requisitos | [Visión y contexto](Docs/Contexto%20Tura%20Limpia/Vision%20y%20Contexto%20Tura%20Limpia.pdf) · [Requerimientos funcionales V-002](Docs/Requerimientos%20Funcionales/Requerimientos-Funcionales-V-002.pdf) · [Requerimientos no funcionales V-002](Docs/Requisitos/Requerimientos-No-Funcionales-V-002.pdf) · [Reglas de negocio](Docs/Requisitos/Reglas-de-Negocio.pdf) · [Criterios de aceptación V-002](Docs/Requisitos/Criterios-de-Aceptacion-V-002.pdf) · [Restricciones y supuestos](Docs/Requisitos/Restricciones-y-Supuestos.pdf) · [Matriz de trazabilidad](Docs/Trazabilidad.pdf) |
| Backend | Swagger en `/api/docs` · [API REST](Docs/Documentacion%20Backend/API-REST.pdf) · [Estructura](Docs/Documentacion%20Backend/Estructura-del-Backend.pdf) · [Seguridad](Docs/Documentacion%20Backend/Seguridad%20Del%20Backend.pdf) · [Pruebas](Docs/Documentacion%20Backend/Prueba%20del%20Backend.pdf) · [Configuración y variables de entorno V-002](Docs/Documentacion%20Backend/Configuracion-y-Variables-de-Entorno-V-002.pdf) · [Conexión con PostgreSQL](Docs/Documentacion%20Backend/Tura_Limpia_Conexion_PostgreSQL_V-001.pdf) |
| Frontend | [Documentación del frontend V-002](Docs/Documentacion%20Frontend/Documentacion-Frontend-V-002.pdf) |
| Base de datos | [Database/README.md](Database/README.md) · [Diccionario de datos](Database/Diccionario-de-Datos.pdf) · [Respaldo y restauración](Docs/Respaldo-de-Base-de-Datos.md) |
| Pruebas | [Reporte de pruebas V-002](Docs/Pruebas/Reporte-de-Pruebas-V-002.pdf) · [Casos de prueba manuales](Docs/Pruebas/Casos-de-Prueba-Manuales.pdf) · [Colección de Postman](Docs/Postman/Tura-Limpia-API.postman_collection.json) · [Entorno de Postman para la versión publicada](Docs/Postman/Tura-Limpia-Produccion.postman_environment.json) |
| Uso y despliegue | [Manual de usuario](Docs/Manual%20de%20Usuario/Manual-de-Usuario.pdf) · [Guía de instalación](Docs/Guia-de-instalacion.md) · [Despliegue en Neon, Render y Vercel](Docs/Despliegue.md) |
| Trabajo en equipo | [Guía de contribución](CONTRIBUTING.md) · [Registro de cambios](CHANGELOG.md) · [Manejo del repositorio](Docs/Manejo%20del%20Repositorio/Guia%20Uso%20Administracion%20Repositorio%20Tura%20Limpia%20V-001.pdf) |

---

## ⚙️ 1. Requisitos previos

| Programa | Versión | Descarga |
| --- | --- | --- |
| Node.js | 22 o superior (LTS) | nodejs.org |
| PostgreSQL | 16 (sirve 15 o superior) | postgresql.org/download/windows |
| Git | cualquiera reciente | git-scm.com |
| Postman | cualquiera (opcional) | postman.com/downloads |

Al instalar PostgreSQL: guarda la contraseña que elijas para el usuario `postgres`, deja el puerto en 5432 y la configuración regional por defecto, y desmarca Stack Builder en la última pantalla.

Para comprobar que quedaron instalados, abre PowerShell y ejecuta:

```powershell
git --version
node -v
```

## 🚀 Instalación y ejecución

### 2. Descargar el repositorio

En PowerShell, desde la carpeta donde quieras guardar el proyecto:

```powershell
git clone https://github.com/Kevin-Cuama/Tura-Limpia-Remastered.git
cd Tura-Limpia-Remastered
```

La rama principal (`Produccion`) contiene la última entrega; no hace falta cambiar de rama.

### 3. Crear la base de datos

Abre la consola de PostgreSQL. Te pedirá la contraseña de `postgres`; no se ve mientras escribes, es normal.

```powershell
& 'C:\Program Files\PostgreSQL\16\bin\psql.exe' -U postgres -h localhost
```

Cuando aparezca `postgres=#`, escribe una por una:

```sql
CREATE USER tura WITH PASSWORD 'tura';
CREATE DATABASE tura_limpia OWNER tura;
\q
```

Debe responder `CREATE ROLE` y `CREATE DATABASE`. Si dice que ya existen, se continúa. Estas credenciales son solo para desarrollo local.

### 4. Backend

**4.1 Instalar dependencias.** Desde la carpeta del repositorio:

```powershell
cd Backend\tura-limpia
npm install
```

Los avisos de "vulnerabilities" son normales. No ejecutes `npm audit fix`.

**4.2 Crear el archivo `.env`.**

```powershell
Copy-Item .env.example .env
```

Genera una clave secreta y copia el texto que salga:

```powershell
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

Abre el archivo con el Bloc de notas (`notepad .env`), cambia estas líneas, guarda y cierra. Las demás (`PORT=3000`, `DB_PORT=5432`, etc.) se quedan como vienen.

```
DB_USER=tura
DB_PASS=tura
DB_NAME=tura_limpia
JWT_SECRET=<pega aquí la clave que generaste>
ADMIN_CORREO=admin@turalimpia.com
ADMIN_CONTRASENA=Admin12345
```

El archivo `.env` nunca se sube a GitHub y no se muestra en capturas.

**4.3 Crear las tablas y los datos de prueba.**

```powershell
npm run migrate
npm run seed
```

`migrate` crea 11 tablas (son 12 migraciones porque una solo agrega una restricción). `seed` crea el administrador y datos de prueba (5 vehículos, 5 conductores, 3 rutas, 8 barrios, 3 turnos y 2 programaciones).

**4.4 Pruebas (opcional).**

```powershell
npm test
npm run test:e2e
```

Deben pasar **103 pruebas unitarias** y **37 e2e** (acceso, vehículos, conductores, barrios, rutas, mapa, turnos, programación y límite de intentos). El frontend tiene sus propias **23 pruebas**: `npx ng test --watch=false` en `Frontend\tura-limpia`. El resultado de cada prueba está en el [reporte de pruebas V-002](Docs/Pruebas/Reporte-de-Pruebas-V-002.pdf).

**4.5 Levantar el backend.**

```powershell
npm run start:dev
```

Está listo cuando aparecen "Conexión exitosa con PostgreSQL" y "Nest application successfully started". Deja esta ventana abierta y no hagas clic dentro de ella. La documentación de la API queda en http://localhost:3000/api/docs.

### 5. Frontend

Abre otra ventana de PowerShell (la del backend sigue corriendo) y entra a la carpeta del frontend dentro del repositorio:

```powershell
cd <ruta-del-repositorio>\Frontend\tura-limpia
npm install
npm start
```

Está listo cuando aparece `Local: http://localhost:4200/`. Deja esta ventana abierta también. Los avisos de `install-scripts` durante `npm install` son normales.

### 6. Entrar al sistema

1. Abre **http://localhost:4200** en el navegador.
2. Inicia sesión con **admin@turalimpia.com / Admin12345**.
3. Debe entrar al dashboard. Los indicadores se calculan en el backend con los datos reales de la base.

### 7. Verificar el funcionamiento

**7.1 Acceso administrativo (entrega 1), en el navegador**

| # | Qué hacer | Resultado esperado |
| --- | --- | --- |
| 1 | Sin haber iniciado sesión, abrir http://localhost:4200/dashboard | Redirige al login |
| 2 | Iniciar sesión con una contraseña incorrecta | "Correo o contraseña incorrectos." |
| 3 | Iniciar sesión con admin@turalimpia.com / Admin12345 | Entra al dashboard |
| 4 | Recargar la página (F5) | La sesión sigue abierta |
| 5 | Clic en Cerrar sesión y volver a /dashboard | Pide iniciar sesión otra vez |

**7.2 Vehículos, conductores y dashboard (entrega 2)**

| # | Qué hacer | Resultado esperado |
| --- | --- | --- |
| 1 | Vehículos → Registrar vehículo con placa `TLA101` | "Ya existe un vehículo con esa placa." |
| 2 | Registrar con la placa vacía o `12` | Mensajes de validación en cada campo |
| 3 | Registrar `ABC123` y cambiar su estado desde la tabla a Mantenimiento | El chip cambia de color y de texto |
| 4 | Volver al Panel | Total de vehículos +1 y En mantenimiento +1 |
| 5 | Desactivar el vehículo | Queda "Desactivado", en Fuera de servicio y con el botón Activar |
| 6 | Conductores → Registrar con documento `1111000001` | "Ya existe un conductor con ese número de documento." |
| 7 | Desactivar un conductor y volver al Panel | Activos −1, Inactivos +1 |

**7.3 Barrios, rutas y mapa (entrega 3)**

| # | Qué hacer | Resultado esperado |
| --- | --- | --- |
| 1 | Barrios → registrar "la playita" | "Ya existe un barrio con ese nombre." |
| 2 | Rutas → Crear ruta, elegir barrios y hacer clic en el mapa 3 o más veces | Aparece la línea con Inicio (I) y Final (F) |
| 3 | Guardar y volver a abrir la ruta | El recorrido se reconstruye igual |
| 4 | Suspender la ruta | Estado "Suspendida"; Panel: Suspendidas +1 |

**7.4 Turnos y programación (entrega 4)**

| # | Qué hacer | Resultado esperado |
| --- | --- | --- |
| 1 | Turnos → crear de 22:00 a 06:00 | "La hora de finalización debe ser posterior a la hora de inicio." |
| 2 | Programación → Programar ruta | Vehículos en mantenimiento, conductores inactivos o con licencia vencida y rutas suspendidas o sin recorrido aparecen deshabilitados, con el motivo |
| 3 | Programar Ruta Isla Cascajal, turno Mañana, vehículo TLA101, lunes | Aviso de conflicto: TLA101 ya está en Ruta Centro los lunes de 06:00 a 14:00 |
| 4 | Panel → Servicios del día, cambiar fecha y filtros | La tabla muestra ruta, conductor, vehículo, horario y estado; "Ver mapa" abre el recorrido |

**7.5 Seguridad, documentación de la API y frontend (entrega final)**

| # | Qué hacer | Resultado esperado |
| --- | --- | --- |
| 1 | Abrir http://localhost:3000/api/docs | Swagger con los 43 endpoints agrupados por módulo |
| 2 | En Swagger: `POST /api/v1/login` → *Try it out* con los datos del administrador → copiar el token → *Authorize* | Las demás rutas se pueden probar desde el navegador |
| 3 | En el login del frontend, escribir 6 veces una contraseña incorrecta para un mismo correo | El sexto intento: "Demasiados intentos fallidos. Espere N segundos e intente de nuevo." |
| 4 | En PowerShell: `curl.exe -I http://localhost:3000/api/v1/salud` | Cabeceras `Content-Security-Policy`, `Strict-Transport-Security`, `X-Content-Type-Options` y `X-Frame-Options` |
| 5 | Abrir http://localhost:3000/api/v1/no-existe | 404 "La dirección GET /api/v1/no-existe no existe en la API. Las direcciones válidas están en /api/docs." |
| 6 | En el panel, presionar el botón de la luna (barra superior) y recargar con F5 | Tema oscuro, y se mantiene al recargar |
| 7 | Abrir Vehículos con la ventana angosta (F12 → vista de celular) | Cada vehículo es una tarjeta, sin desplazamiento lateral |
| 8 | En Vehículos, presionar **Descargar CSV** y abrir el archivo en Excel | Una columna por dato y las tildes correctas |
| 9 | Abrir http://localhost:4200/vehiculoss | "Página no encontrada" con la dirección escrita |
| 10 | En Registrar vehículo, escribir una marca y hacer clic en Conductores | Pregunta "¿Salir sin guardar?" |
| 11 | En el panel, en Servicios de hoy, presionar **Imprimir** | La vista de impresión trae solo la lista del día |

Los 32 casos de prueba completos, paso a paso, están en [Docs/Pruebas/Casos-de-Prueba-Manuales.pdf](Docs/Pruebas/Casos-de-Prueba-Manuales.pdf).

**7.6 Contra la API con Postman**

Importar `Docs/Postman/Tura-Limpia-API.postman_collection.json`, poner la variable `contrasena` = `Admin12345` y ejecutar **toda la colección** (48 peticiones y 53 comprobaciones, todas en verde). La pestaña *Examples* de cada petición principal muestra una respuesta real. La misma colección se puede correr desde la terminal con Newman, en la carpeta del repositorio:

```powershell
npx newman run Docs/Postman/Tura-Limpia-API.postman_collection.json --env-var contrasena=Admin12345
```

Para la versión publicada se usa el entorno `Docs/Postman/Tura-Limpia-Produccion.postman_environment.json` (la contraseña se pide por Teams).

Con PowerShell, los ejemplos de la entrega 1 siguen funcionando:

```powershell
$r = Invoke-RestMethod -Method Post -Uri http://localhost:3000/api/v1/login -ContentType 'application/json' -Body '{"correo":"admin@turalimpia.com","contrasena":"Admin12345"}'
$h = @{ Authorization = "Bearer $($r.token)" }
Invoke-RestMethod -Uri http://localhost:3000/api/v1/dashboard/indicadores -Headers $h
Invoke-RestMethod -Uri "http://localhost:3000/api/v1/vehiculos?paginaActual=1&paginasRegistro=5" -Headers $h
```

### 8. Problemas comunes

| Problema | Solución |
| --- | --- |
| El login se queda en "Verificando..." | Se hizo clic dentro de la ventana del backend y Windows la congeló ("modo de selección"). Entra a esa ventana y presiona **Esc**. |
| `'psql' no se reconoce como comando` | Usa la ruta completa: `& 'C:\Program Files\PostgreSQL\16\bin\psql.exe' ...` |
| `password authentication failed for user "tura"` | Revisa que el `.env` tenga `DB_USER=tura` y `DB_PASS=tura`, y que el paso 3 haya funcionado. |
| `port 3000 already in use` | Ya hay otro backend corriendo. Cierra esa ventana. |
| El backend no se conecta a PostgreSQL | Abre Servicios de Windows y enciende `postgresql-x64-16`. |
| El dashboard muestra un correo viejo | Cierra sesión, o presiona F12 → Application → Local Storage → Clear, y recarga. |
| "Demasiados intentos fallidos" al iniciar sesión | Se equivocó 5 veces en un minuto con ese correo. Espera el tiempo que indica el mensaje y vuelve a intentar. |
| La base local quedó llena de datos de ensayo | En `Backend\tura-limpia`, `npm run db:reiniciar` borra las tablas, las vuelve a crear y carga los datos de prueba. **Borra todos los datos**: úsalo solo con la base local. |

### 9. Para volver a usarlo otro día

Los pasos 1 a 4.4 se hacen una sola vez. Después solo hace falta:

1. PostgreSQL arranca solo con Windows.
2. Backend: `npm run start:dev` en `Backend\tura-limpia`.
3. Frontend, en otra ventana: `npm start` en `Frontend\tura-limpia`.
4. Abrir http://localhost:4200. Para apagarlos, presiona Ctrl + C en cada ventana.

## 🔌 Endpoints (`/api/v1`)

Todos exigen `Authorization: Bearer <token>` excepto `POST /login` y `GET /salud`. Los listados aceptan `paginaActual`, `paginasRegistro` (máx. 100) y `buscar`, y responden `{ datos, total, paginaActual, paginasRegistro, totalPaginas }`. La lista completa, con los datos que recibe cada endpoint, está en Swagger (`/api/docs`).

| Módulo | Método y ruta | Descripción |
| --- | --- | --- |
| Acceso | `POST /login` · `POST /logout` · `GET /administrador/perfil` | Sesión del administrador |
| Salud | `GET /salud` | Backend vivo y conectado a PostgreSQL (para Render) |
| Vehículos | `GET /vehiculos` (`estadoOperativo`, `activo`) · `POST /vehiculos` · `GET`/`PATCH /vehiculos/:id` · `PATCH /vehiculos/:id/estado` · `PATCH /vehiculos/:id/desactivar` · `PATCH /vehiculos/:id/activar` | RF-05, RF-06 |
| Conductores | `GET /conductores` (`estado`) · `POST /conductores` · `GET`/`PATCH /conductores/:id` · `PATCH /conductores/:id/desactivar` · `PATCH /conductores/:id/activar` | RF-07, RF-08 |
| Barrios | `GET /barrios` · `POST /barrios` · `GET`/`PATCH /barrios/:id` | RF-09 |
| Rutas | `GET /rutas` (`estado`, `tipoServicio`) · `POST /rutas` (con `barrios` y `puntos`) · `GET`/`PATCH /rutas/:id` · `PATCH /rutas/:id/suspender` · `PATCH /rutas/:id/activar` · `PUT /rutas/:id/barrios` · `GET`/`PUT /rutas/:id/recorrido` | RF-10 a RF-13 |
| Turnos | `GET /turnos` · `POST /turnos` · `GET`/`PATCH /turnos/:id` | RF-14 |
| Programación | `GET /programaciones` (`fecha`, `idRuta`, `idConductor`, `idVehiculo`, `estado`) · `POST /programaciones` · `GET`/`PATCH /programaciones/:id` · `PATCH /programaciones/:id/desactivar` · `/activar` · `/cancelar` | RF-15 a RF-18 |
| Dashboard | `GET /dashboard/indicadores` · `GET /dashboard/servicios-del-dia` (`fecha`, `idRuta`, `idConductor`, `idVehiculo`) | RF-19, RF-20 |

Códigos de respuesta: `400` datos inválidos o recurso no disponible (lista de motivos en `message`), `401` sin sesión, `404` no existe (también para direcciones de la API que no existen, con un mensaje en español), `409` dato repetido o cruce de horario (lista en `conflictos`), `429` demasiados intentos fallidos de inicio de sesión (la cabecera `Retry-After` dice cuántos segundos esperar).

## 🔐 Variables de entorno del backend

| Variable | Para qué | Ejemplo |
| --- | --- | --- |
| `PORT` | Puerto del backend | `3000` |
| `DATABASE_URL` | Conexión completa (en la nube, la de Neon). Si existe, se ignoran las `DB_*` | `postgres://u:c@host:5432/tura_limpia` |
| `DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASS`, `DB_NAME` | Conexión local | `localhost`, `5432`, `tura`, `tura`, `tura_limpia` |
| `DB_SSL` | `true` para bases externas que exigen SSL, como Neon | `false` en local, `true` con Neon |
| `JWT_SECRET`, `JWT_EXPIRES_IN` | Firma y duración del token | texto aleatorio, `8h` |
| `BCRYPT_SALTOS` | Costo del hash de contraseñas | `10` |
| `ADMIN_NOMBRE`, `ADMIN_CORREO`, `ADMIN_CONTRASENA` | Administrador inicial que crea `npm run seed` | |
| `CORS_ORIGENES` | URL del frontend permitidas, separadas por coma | `https://tura-limpia.vercel.app` |

Las cabeceras de seguridad, el límite de intentos y Swagger no necesitan variables. El frontend tampoco: en local, `proxy.conf.json` envía `/api` al backend; en Vercel lo hace `vercel.json`. Más detalle en la [configuración V-002](Docs/Documentacion%20Backend/Configuracion-y-Variables-de-Entorno-V-002.pdf).

## 🛠️ Correcciones por entrega

El detalle de cada entrega está en el [registro de cambios](CHANGELOG.md).

- **Desde la entrega 1:** el dashboard muestra **datos reales** de `GET /api/v1/dashboard/indicadores` (se quitó el modo "datos de ejemplo") y los números cambian al modificar vehículos, conductores o rutas; se reemplazaron las páginas "en construcción"; los aportes se reparten entre los nueve integrantes con un pull request por cambio.
- **Desde la entrega 2:** las pruebas e2e quedaron en su carpeta y corren una después de otra (antes solo corrían 7 de 34); las pantallas de vehículos y conductores se movieron a `Frontend/`; la conexión con Neon usa `DATABASE_URL` y SSL.
- **En la entrega final:** las direcciones de la API que no existen responden en español; las del panel muestran "Página no encontrada" en lugar de mandar al dashboard sin avisar; las tablas se pueden usar en el celular; el inicio de sesión tiene límite de intentos; el PDF de configuración tiene su nombre correcto; este README dice 11 tablas (antes decía 12) y las cantidades de pruebas actuales.

## 🚧 Limitaciones y trabajo pendiente (próximo semestre)

- Un solo rol (administrador). Pendiente: usuarios para conductores y supervisores, y recuperación de contraseña.
- El recorrido une los puntos con líneas rectas; no sigue las calles. Pendiente: ajustar el trazado a la vía (por ejemplo con OSRM).
- Las programaciones no tienen fecha de fin y los turnos no pueden cruzar la medianoche (22:00–06:00); para la noche se usan dos turnos.
- No hay seguimiento en tiempo real (GPS) ni registro de servicios ejecutados; el estado del servicio del día se calcula por la hora.
- No se eliminan registros (se desactivan) para conservar el historial.
- El conteo de intentos fallidos de inicio de sesión está en la memoria del backend: se reinicia si el backend se reinicia. Sirve para un solo servidor.
- El plan gratis de Render duerme el backend tras 15 minutos sin uso; la primera petición tarda.

## 🏷️ Nombre del equipo: EcoTura (Empresa 2)

## 👥 Equipo de Desarrollo

| Integrante | Rol |
| :--- | :--- |
| **Johan Steven Grueso Cetter** | Backend |
| **Harold Ricardo Arroyo Bueno** | Backend |
| **Rodrigo Arturo Pérez Angulo** | Backend · Líder |
| **William David Riascos Asprilla** | Base de Datos |
| **Kevin Andres Cuama Valencia** | Frontend |
| **Jhonier Julián Riascos Cortes** | Frontend |
| **Geraldine Andrea Valencia Riascos** | Documentación y QA |
| **Lina María Alomia Viveros** | Documentación y QA |
| **Joselin Adriana Ruiz Prado** | Documentación y QA |

Para subir un cambio, sigue la [guía de contribución](CONTRIBUTING.md).
