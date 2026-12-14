# Documentación de Tura Limpia

Índice de todos los documentos del proyecto. Para cada tema dice cuál es la **versión vigente** y cuáles son **versiones anteriores**. Las versiones anteriores no se borran: se conservan como historial de cada entrega (ver la sección 8 de [CONTRIBUTING.md](../CONTRIBUTING.md)).

## Por dónde empezar

| Si quieres… | Lee |
| --- | --- |
| Instalar el sistema y probarlo en tu computador | [Guía de instalación](Guia-de-instalacion.md) y el [README](../README.md) |
| Usar el sistema publicado | [Manual de usuario](Manual%20de%20Usuario/Manual-de-Usuario.pdf) |
| Probar la API | Swagger en `/api/docs` (en la versión publicada: https://tura-limpia.vercel.app/api/docs) o la [colección de Postman](Postman/Tura-Limpia-API.postman_collection.json) |
| Saber qué requisito cumple cada pantalla, endpoint y prueba | [Matriz de trazabilidad](Trazabilidad.pdf) |
| Saber qué cambió en cada entrega | [Registro de cambios](../CHANGELOG.md) |
| Ver las capturas de cada entrega | [Evidencias](../Evidencias/README.md) |
| Subir un cambio al repositorio | [Guía de contribución](../CONTRIBUTING.md) |

## 1. Contexto y requisitos

| Documento | Versión vigente | Versión anterior | Qué contiene |
| --- | --- | --- | --- |
| Visión y contexto | [Vision y Contexto Tura Limpia.pdf](Contexto%20Tura%20Limpia/Vision%20y%20Contexto%20Tura%20Limpia.pdf) | — | El problema de Buenaventura, los objetivos y el alcance |
| Requerimientos funcionales | [Requerimientos-Funcionales-V-002.pdf](Requerimientos%20Funcionales/Requerimientos-Funcionales-V-002.pdf) | [V-001](Requerimientos%20Funcionales/Tura%20Limpia%20Requerimientos%20Funcionales%20V-001.pdf) | RF-01 a RF-20: qué hace el sistema |
| Requerimientos no funcionales | [Requerimientos-No-Funcionales-V-002.pdf](Requisitos/Requerimientos-No-Funcionales-V-002.pdf) | [V-001](Requisitos/Requerimientos-No-Funcionales.pdf) | RNF-01 a RNF-19: seguridad, usabilidad, rendimiento, disponibilidad y mantenimiento |
| Reglas de negocio | [Reglas-de-Negocio.pdf](Requisitos/Reglas-de-Negocio.pdf) | — | Las validaciones exactas del sistema y el mensaje que muestra cada una |
| Criterios de aceptación | [Criterios-de-Aceptacion-V-002.pdf](Requisitos/Criterios-de-Aceptacion-V-002.pdf) | [V-001](Requisitos/Criterios-de-Aceptacion.pdf) | CA-01 a CA-33: cómo comprobar cada requisito (*dado que… cuando… entonces…*) |
| Restricciones y supuestos | [Restricciones-y-Supuestos.pdf](Requisitos/Restricciones-y-Supuestos.pdf) | — | Lo que el sistema no hace, lo que se da por hecho y el trabajo pendiente |
| Matriz de trazabilidad | [Trazabilidad.pdf](Trazabilidad.pdf) | — | Cada RF con su endpoint, pantalla, módulo, criterios, pruebas y evidencias |

## 2. Base de datos

| Documento | Versión vigente | Qué contiene |
| --- | --- | --- |
| Base de datos | [Database/README.md](../Database/README.md) | Cómo se crea la base con las migraciones y los datos de prueba |
| Diccionario de datos | [Diccionario-de-Datos.pdf](../Database/Diccionario-de-Datos.pdf) | Las 11 tablas, sus campos, tipos y restricciones |
| Respaldo y restauración | [Respaldo-de-Base-de-Datos.pdf](Respaldo-de-Base-de-Datos.pdf) | Copia de la base de Neon con `pg_dump` y cómo restaurarla |

## 3. Backend

| Documento | Versión vigente | Versión anterior | Qué contiene |
| --- | --- | --- | --- |
| Documentación interactiva de la API | Swagger en `/api/docs` | — | Los 43 endpoints, generados desde el código; se pueden probar desde el navegador |
| API REST | [API-REST.pdf](Documentacion%20Backend/API-REST.pdf) | — | Los endpoints con ejemplos reales de petición y respuesta |
| Estructura del backend | [Estructura-del-Backend.pdf](Documentacion%20Backend/Estructura-del-Backend.pdf) | — | Módulos, capas (controlador, servicio, repositorio) y la carpeta `core` |
| Seguridad del backend | [Seguridad Del Backend.pdf](Documentacion%20Backend/Seguridad%20Del%20Backend.pdf) | — | Token JWT, validación de datos, contraseñas y claves. Las protecciones de la entrega final (cabeceras HTTP y límite de intentos) están en la configuración V-002 y en el reporte de pruebas V-002 |
| Pruebas del backend | [Prueba del Backend.pdf](Documentacion%20Backend/Prueba%20del%20Backend.pdf) | — | Cómo están hechas las pruebas unitarias y e2e. Las cantidades actuales están en el reporte de pruebas V-002 |
| Configuración y variables de entorno | [Configuracion-y-Variables-de-Entorno-V-002.pdf](Documentacion%20Backend/Configuracion-y-Variables-de-Entorno-V-002.pdf) | [V-001](Documentacion%20Backend/Configuracion-y-Variables-de-Entorno-V-001.pdf) | El archivo `.env`, local y producción (Neon, Render, Vercel) y problemas comunes |
| Conexión con PostgreSQL | [Tura_Limpia_Conexion_PostgreSQL_V-001.pdf](Documentacion%20Backend/Tura_Limpia_Conexion_PostgreSQL_V-001.pdf) | — | Cómo se configuró y se comprobó la conexión con la base local |
| README del backend | [Backend/tura-limpia/README.md](../Backend/tura-limpia/README.md) | — | Comandos del backend |

## 4. Frontend

| Documento | Versión vigente | Versión anterior | Qué contiene |
| --- | --- | --- | --- |
| Documentación del frontend | [Documentacion-Frontend-V-002.pdf](Documentacion%20Frontend/Documentacion-Frontend-V-002.pdf) | [V-001 (entrega 2)](Documentacion%20Frontend/Tura_Limpia_Frontend_Entrega_2_V-001.pdf) | Pantallas, servicios, guards, interceptor y mapa |
| README del frontend | [Frontend/tura-limpia/README.md](../Frontend/tura-limpia/README.md) | — | Comandos del frontend |

## 5. Pruebas y calidad

| Documento | Versión vigente | Versión anterior | Qué contiene |
| --- | --- | --- | --- |
| Reporte de pruebas | [Reporte-de-Pruebas-V-002.pdf](Pruebas/Reporte-de-Pruebas-V-002.pdf) | [V-001](Pruebas/Reporte-de-Pruebas.pdf) | Resultado de las pruebas automáticas, los criterios de aceptación, Postman, los casos manuales y la seguridad |
| Casos de prueba manuales | [Casos-de-Prueba-Manuales.pdf](Pruebas/Casos-de-Prueba-Manuales.pdf) | — | 32 casos paso a paso desde la pantalla, con su registro de ejecución |
| Colección de Postman | [Tura-Limpia-API.postman_collection.json](Postman/Tura-Limpia-API.postman_collection.json) | — | 48 peticiones en 9 carpetas, con comprobaciones y ejemplos de respuesta |
| Entorno de Postman | [Tura-Limpia-Produccion.postman_environment.json](Postman/Tura-Limpia-Produccion.postman_environment.json) | — | Para correr la colección contra la versión publicada |
| Evidencias | [Evidencias/README.md](../Evidencias/README.md) | — | Capturas de las semanas 1 a 4 y de la entrega final |

## 6. Uso, despliegue y trabajo en equipo

| Documento | Versión vigente | Qué contiene |
| --- | --- | --- |
| Manual de usuario | [Manual-de-Usuario.pdf](Manual%20de%20Usuario/Manual-de-Usuario.pdf) | Cómo usar cada pantalla del sistema, con capturas |
| Guía de instalación | [Guia-de-instalacion.md](Guia-de-instalacion.md) | Instalar y ejecutar el sistema en Windows, paso a paso |
| Despliegue | [Despliegue.md](Despliegue.md) | Cómo se publicó en Neon, Render y Vercel |
| Guía de contribución | [CONTRIBUTING.md](../CONTRIBUTING.md) | Ramas, mensajes de commit, pull requests y revisión: el flujo de trabajo vigente |
| Manejo del repositorio | [Guia Uso Administracion Repositorio Tura Limpia V-001.pdf](Manejo%20del%20Repositorio/Guia%20Uso%20Administracion%20Repositorio%20Tura%20Limpia%20V-001.pdf) | Primera guía del repositorio (semana 1). Usaba las ramas `develop` y `main`; hoy son `Desarrollo` y `Produccion`, como explica la guía de contribución |
| Registro de cambios | [CHANGELOG.md](../CHANGELOG.md) | Qué se entregó y qué se corrigió en cada entrega |
| Plan de entregas | [Plan-de-entregas.md](Plan-de-entregas.md) | Reparto del trabajo de las entregas 2 a 4. Es historial: el trabajo de la entrega final está en el registro de cambios |

## 7. Cómo agregar un documento

1. Ponlo en la carpeta de su tema, con un nombre sin espacios ni tildes (`Mi-Documento.pdf`).
2. Si reemplaza a uno anterior, no borres el anterior: el nuevo lleva `-V-002` (o el número que siga) en el nombre.
3. Agrégalo a este índice, en su sección, y marca cuál es la versión vigente.
4. Si tiene que ver con un requisito, agrégalo también a la [matriz de trazabilidad](Trazabilidad.pdf).
