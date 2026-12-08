# 🗺️ Plan de trabajo: entregas 2, 3 y 4

El código de todos los módulos ya está listo y probado. Lo que falta es **subirlo bien a GitHub**: el profesor revisa que cada integrante tenga aportes desde su propia cuenta, organizados en ramas y pull requests, y en la entrega 1 pidió **repartir más los commits**.

> Regla de la materia: el uso de IA está permitido, pero **cada estudiante debe comprender y poder explicar su aporte**. Antes de abrir su PR, cada quien lee sus archivos, corre sus pruebas y prepara una explicación de 2 minutos (qué hace, qué requisito cumple, cómo se prueba).

## Cómo funciona cada PR

1. Actualizar la rama principal: `git checkout Produccion && git pull`.
2. Crear la rama: `git checkout -b <rama>` (nombre en la tabla).
3. Copiar **solo los archivos de su PR** desde la carpeta del proyecto completo, respetando las rutas.
4. Verificar que compila (`npm run build` en Backend o Frontend) y que pasan sus pruebas.
5. Commit con la convención del equipo, por ejemplo `feat(vehiculos): CRUD y estado operativo (RF-05, RF-06)`.
6. `git push -u origin <rama>` y abrir el PR hacia `Produccion`. Otro integrante lo revisa y lo aprueba.

**Fusionar en el orden de la tabla.** Así el proyecto compila después de cada PR (cada módulo solo depende de los que se fusionaron antes). El release se crea cuando esté fusionado el último PR de la semana.

## Entrega 2 — cierre lunes 30 de noviembre (todo el código)

Recomendación: fusionar **todo el código en esta semana** y dejar las semanas 3 y 4 para despliegue, evidencias, correcciones y documentación. Así no hay riesgo de que algo falte en la revisión final, y las semanas 3 y 4 igual tienen PR de todos.

### Backend (`Backend/tura-limpia/`)

| Orden | Rama | Responsable | Archivos | Requisitos |
| --- | --- | --- | --- | --- |
| 1 | `feature/backend-base-comun` | Rodrigo Pérez | `src/core/**` (paginación, fechas, pipes, filtro de errores, mensajes), `src/configurar-app.ts`, `package.json` y `package-lock.json` (agrega `@nestjs/mapped-types`), `src/core/utils/fechas.util.spec.ts` | Base de todos |
| 2 | `feature/backend-vehiculos` | Johan Grueso | `src/modules/vehiculos/**` | RF-05, RF-06 |
| 3 | `feature/backend-conductores` | Harold Arroyo | `src/modules/conductores/**` | RF-07, RF-08 |
| 4 | `feature/backend-barrios-turnos` | Johan Grueso | `src/modules/barrios/**`, `src/modules/turnos/**` | RF-09, RF-14 |
| 5 | `feature/backend-rutas-recorrido` | Harold Arroyo | `src/modules/rutas/**` | RF-10 a RF-13 |
| 6 | `feature/backend-programacion` | Rodrigo Pérez | `src/modules/programaciones/**` | RF-15 a RF-18 |
| 7 | `feature/backend-dashboard` | Rodrigo Pérez | `src/modules/dashboard/**`, `src/modules/salud/**` | RF-19, RF-20 |
| 8 | `feature/bd-conexion-modulos` | William Riascos | `src/modules/database/provider/turadb.ts`, `src/app.module.ts`, `src/config/config.js`, `src/configs/configuracion.ts`, `.env.example` | Conexión, `DATABASE_URL`, SSL |
| 9 | `test/backend-e2e` | William Riascos | `test/utilidades-e2e.ts`, `test/entrega2.e2e-spec.ts`, `test/entrega3.e2e-spec.ts`, `test/entrega4.e2e-spec.ts` | Pruebas de endpoints |

### Frontend (`Frontend/tura-limpia/`)

| Orden | Rama | Responsable | Archivos | Requisitos |
| --- | --- | --- | --- | --- |
| 10 | `feature/front-base-comun` | Kevin Cuama | `src/app/core/models/api.models.ts`, `src/app/core/services/api.service.ts` (+ `.spec.ts`), `src/app/shared/**` **excepto** `shared/mapa`, `src/styles.scss` | Base de todas las pantallas |
| 11 | `feature/front-vehiculos-conductores` | Jhonier Riascos | `src/app/features/vehiculos/**`, `src/app/features/conductores/**` | RF-05 a RF-08 |
| 12 | `feature/front-mapa-rutas` | Kevin Cuama | `src/app/shared/mapa/**`, `src/app/features/rutas/**`, `src/app/features/barrios/**`, `package.json` y `package-lock.json` (agrega Leaflet), `angular.json` | RF-09 a RF-13 |
| 13 | `feature/front-turnos-programacion` | Jhonier Riascos | `src/app/features/turnos/**`, `src/app/features/programacion/**` | RF-14 a RF-18 |
| 14 | `feature/front-dashboard-rutas-app` | Kevin Cuama | `src/app/features/dashboard/**`, `src/app/app.routes.ts`, `src/app/layout/panel-layout/*`, borrar `src/app/features/modulo-pendiente/` | RF-19, RF-20 |

### Documentación y QA

| Orden | Rama | Responsable | Qué hace |
| --- | --- | --- | --- |
| 15 | `docs/readme-entrega-2` | Lina Alomia | `README.md` (nuevo), `Database/README.md`, `Docs/Plan-de-entregas.md`, sección **Correcciones de la entrega 1** |
| 16 | `docs/evidencias-semana-2` | Geraldine Valencia | Capturas en `Evidencias/Semana 2/` y su sección en `Evidencias/README.md` (lista abajo) |
| 17 | `test/qa-entrega-2` | Joselin Ruiz | Base limpia (`migrate:undo:all`, `migrate`, `seed`), todas las pruebas, colección de Postman completa, revisar la lista de chequeo y crear el **release `semana-2`** |

**Correcciones de la entrega 1 que hay que reportar** (las pide la publicación):
- El dashboard ya no está "en construcción": los indicadores salen de `GET /api/v1/dashboard/indicadores` y cambian al modificar datos (antes eran de ejemplo).
- Los commits quedaron repartidos entre los 9 integrantes mediante PR por módulo.
- Se eliminaron las páginas "en construcción": todos los módulos del menú funcionan.

**Capturas para `Evidencias/Semana 2/`** (mismo estilo que la semana 1):
1. Migraciones en una base limpia (`npm run migrate:undo:all` y `npm run migrate`).
2. `npm test` (65 pruebas) y `npm run test:e2e` (34 pruebas) en verde.
3. Listado de vehículos con filtros; registro de un vehículo; error de **placa repetida**; errores de validación del formulario.
4. Cambio de estado operativo desde la tabla; desactivar y activar.
5. Listado de conductores; error de **documento repetido** y de **licencia repetida**; conductor con licencia vencida.
6. Dashboard **antes y después** de registrar un vehículo en mantenimiento (los números cambian).
7. Postman: carpetas 2, 3 y 8 en verde.

## Entrega 3 — cierre lunes 7 de diciembre (URL pública)

| Rama | Responsable | Qué hace |
| --- | --- | --- |
| `deploy/render-backend-bd` | William Riascos | Crear la base y el backend en Render con `render.yaml` (ver `Docs/Despliegue.md`). Verificar `/api/v1/salud`. |
| `deploy/vercel-frontend` | Kevin Cuama | Proyecto en Vercel, ajustar `vercel.json` si cambia la URL del backend, configurar `CORS_ORIGENES`. |
| `fix/observaciones-entrega-2` | Johan, Harold, Rodrigo o Jhonier (según lo que diga el profesor) | Correcciones de la revisión del martes 1 de diciembre. |
| `test/verificacion-publica` | Rodrigo Pérez | Correr la colección de Postman contra la URL pública (`baseUrl` = URL de Render). |
| `docs/readme-urls-publicas` | Lina Alomia | URL públicas e instrucciones de verificación remota en el README. |
| `docs/evidencias-semana-3` | Geraldine Valencia | Capturas **desde la URL pública**: barrios, crear ruta trazando el mapa, ruta reconstruida al abrirla, suspender/reactivar, dashboard de rutas. |
| `test/qa-entrega-3` | Joselin Ruiz | Lista de chequeo 3 punto por punto desde otro computador, release **`semana-3`**. |

El líder envía las credenciales de demostración por Teams el lunes.

## Entrega 4 — cierre lunes 14 de diciembre (cierre, 40 %)

| Rama | Responsable | Qué hace |
| --- | --- | --- |
| `fix/observaciones-entrega-3` | Backend y frontend | Correcciones de la revisión del 8 de diciembre. |
| `test/flujos-programacion` | Harold Arroyo | Escenarios de programación en la URL pública: vehículo en mantenimiento, conductor inactivo, ruta suspendida o sin trazado, cruce de horario. |
| `chore/datos-demo` | William Riascos | Dejar datos de demostración presentables en producción (rutas reales trazadas, programaciones de la semana). |
| `docs/readme-final` | Lina Alomia | README final: arquitectura, endpoints, variables de entorno, limitaciones y trabajo pendiente (ya hay una base en el README). |
| `docs/video-demo` | Geraldine Valencia | Video corto (3–5 min): login, vehículos, conductores, ruta con mapa, programación con conflicto, servicios del día, cerrar sesión. Enlazarlo en el README. |
| `test/qa-final` | Joselin Ruiz | Lista de chequeo 4 completa, que el mapa cargue sin recursos rotos, release final **`semana-4`**. |
| `docs/explicacion-aportes` | Todos | Cada quien agrega en el README una línea de lo que hizo y el enlace a sus PR. |
