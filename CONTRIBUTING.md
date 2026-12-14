# Cómo contribuir a Tura Limpia

Guía de trabajo del equipo **EcoTura (Empresa 2)**. Explica cómo se organizan las ramas, cómo se escribe un commit, cómo se sube un cambio desde la página de GitHub y cómo se abre y se revisa un pull request.

## 1. Ramas

| Rama | Para qué | Quién escribe en ella |
| --- | --- | --- |
| `Produccion` | Versión entregada y desplegada (Vercel, Render y Neon). Es la rama principal. | Solo el líder, con un PR desde `Desarrollo` al final de cada entrega |
| `Desarrollo` | Donde se juntan los cambios de todos antes de pasar a `Produccion` | Nadie directamente: solo por pull request |
| `tipo/descripcion-corta` | Un cambio de una persona: una función, un arreglo, un documento | Quien hace el cambio |

El nombre de la rama de trabajo empieza con el mismo tipo del commit y describe el cambio en pocas palabras, en minúsculas y con guiones: `feat/seguridad-helmet`, `test/barrios-servicio`, `docs/guia-de-contribucion`.

Antes de crear una rama, revisa que `Desarrollo` esté al día con `Produccion`. Si no lo está, avisa al líder.

## 2. Mensajes de commit

Formato: **`tipo(área): qué hace`**, en español, en presente y sin punto final.

| Tipo | Cuándo se usa | Ejemplo |
| --- | --- | --- |
| `feat` | Función nueva | `feat(rutas): suspender y reactivar rutas` |
| `fix` | Arreglo de un error | `fix(conductores): validar la licencia vencida al editar` |
| `test` | Pruebas nuevas o corregidas | `test(barrios): pruebas unitarias del servicio` |
| `docs` | Documentación, README, comentarios | `docs(requisitos): criterios de aceptación` |
| `chore` | Configuración, dependencias, plantillas | `chore: plantilla de pull request` |

El `área` es el módulo o la parte del proyecto: `vehiculos`, `conductores`, `rutas`, `front`, `bd`, `readme`, `postman`… Se puede omitir cuando el cambio es general.

**No se aceptan** mensajes como "Add files via upload", "Update README.md", "cambios" o "arreglos": no dicen qué se hizo. El profesor revisa el historial de commits y cada mensaje debe explicar el cambio.

Un commit = un cambio. Si subes dos cosas distintas (por ejemplo, un documento y un arreglo de código), van en commits separados.

## 3. Subir un cambio desde la página de GitHub

No hace falta instalar nada.

1. Entra al repositorio con tu cuenta y cambia a la rama **`Desarrollo`** con el selector de ramas.
2. **Archivo nuevo o reemplazo:** entra a la carpeta donde va el archivo y elige **Add file → Upload files**. Arrastra **solo el archivo**, no la carpeta que lo contiene. Revisa que la ruta que muestra GitHub sea la correcta.
   - Si el archivo va en una carpeta que todavía no existe (por ejemplo `.github/`), usa **Add file → Create new file** y escribe la ruta completa en el nombre: al escribir `/`, GitHub crea la carpeta.
3. En **Commit changes**:
   - **Borra** el texto que GitHub pone por defecto ("Add files via upload" o "Create …") y escribe el mensaje con el formato de la sección 2.
   - Elige **Create a new branch for this commit and start a pull request** y escribe el nombre de la rama (sección 1).
   - Presiona **Propose changes**.
4. Si el cambio necesita otro commit (por ejemplo, borrar un archivo viejo), entra a la rama nueva y hazlo ahí, eligiendo **Commit directly to the `…` branch**.

**Renombrar o borrar un PDF:** GitHub no deja renombrar archivos binarios desde la página. Se sube el archivo con el nombre nuevo (un commit) y se borra el viejo con el menú **…** → **Delete file** (otro commit en la misma rama).

## 4. Abrir el pull request

- **Base:** `Desarrollo`. **Compare:** tu rama. Nunca abras un PR directo a `Produccion`.
- **Título:** qué hace el cambio, en una frase (`Pruebas unitarias del servicio de barrios`).
- **Descripción:** llena la plantilla que aparece al abrir el PR: qué cambia, por qué, qué requisito toca, cómo probarlo y capturas si se ve en pantalla.
- Un PR por cambio. Si tu cambio depende de otro PR, dilo en la descripción y espera a que acepten ese primero.

## 5. Revisar y aceptar un pull request

Cada PR lo revisa **otra persona** del equipo, no quien lo abrió.

1. Lee la pestaña **Files changed**: que estén solo los archivos del cambio y en la carpeta correcta.
2. Revisa que el mensaje del commit siga el formato (pestaña **Commits**).
3. Si es código, prueba lo que dice "Cómo probarlo" o revisa que las verificaciones automáticas estén en verde.
4. Si algo está mal, deja un comentario en el PR explicando qué corregir.
5. Si está bien, acéptalo con **Create a merge commit** (no "Squash" ni "Rebase"): así cada commit conserva su autor.
6. Después de aceptarlo, borra la rama con el botón **Delete branch**.

## 6. Antes de abrir un PR de código

| Parte | Comandos (en su carpeta) | Debe dar |
| --- | --- | --- |
| Backend (`Backend/tura-limpia`) | `npm run build` · `npm test` · `npm run lint` | Compila, pasan todas las pruebas y no hay advertencias nuevas |
| Backend con base de datos | `npm run test:e2e` | Pasan todas las pruebas de punta a punta |
| Frontend (`Frontend/tura-limpia`) | `npx ng build` · `npx ng test --watch=false` | Compila y pasan todas las pruebas |

## 7. Lo que nunca se sube

- El archivo `.env` ni ninguna contraseña, token o cadena de conexión real (las de Neon y Render se comparten solo por Teams).
- Las carpetas `node_modules/`, `dist/` o `.angular/`.
- Archivos comprimidos (`.rar`, `.zip`) con código o documentos: se suben los archivos sueltos para que se puedan ver en GitHub.
- Archivos de prueba personales, copias ("final final", "v2 bueno") o carpetas con el nombre de una persona.

## 8. Documentos

- Van en `Docs/`, en la carpeta de su tema (`Requisitos`, `Documentacion Backend`, `Pruebas`…).
- Nombre del archivo sin espacios ni tildes, con guiones: `Reporte-de-Pruebas.pdf`.
- Cuando un documento se actualiza para una entrega nueva, se conserva la versión anterior y la nueva lleva el número de versión: `…-V-001.pdf`, `…-V-002.pdf`.
- La primera página dice el título, el equipo, quién lo elaboró y la fecha.

## 9. Releases

Al final de cada entrega, el líder pasa `Desarrollo` a `Produccion` con un PR y crea un release con etiqueta (`semana-1`, `semana-2`…). La descripción del release dice qué funciones se entregan (con sus RF), qué se corrigió desde la entrega anterior y cómo verificarlo.
