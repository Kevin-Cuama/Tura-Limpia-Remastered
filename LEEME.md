# Aportes de la entrega final: Jhonier Riascos (frontend)

5 cambios, ya hechos y probados juntos sobre la versión de la entrega final (backend y documentación incluidos): el frontend compila, pasan sus 21 pruebas y cada pantalla se revisó en el navegador, en computador y en celular, en tema claro y oscuro. Cada cambio es un pull request hacia `Desarrollo`.

> Antes de subir cada cambio, **léelo y entiéndelo**: abajo está qué hace, por qué y qué decir si el profesor pregunta.

> Tu cambio 5 edita `app.routes.ts`, igual que el cambio 3 de Kevin: súbelo solo cuando el de Kevin ya esté aceptado. Tu cambio 1 crea `shared/tabla-tarjetas.scss`, que también usa William; súbelo pronto.

## Cómo subir cada cambio (desde la página de GitHub)

**Cada cambio es un pull request.** Súbelos en orden y **espera a que acepten uno antes de subir el siguiente**.

1. Descomprime este zip.
2. Entra a https://github.com/Kevin-Cuama/Tura-Limpia-Remastered con tu cuenta y cambia a la rama **`Desarrollo`** (Rodrigo la deja al día con `Produccion` antes de que empiecen a subir).
3. Desde la página principal del repositorio (no dentro de una carpeta): **Add file → Upload files** y arrastra lo que hay **dentro** de la carpeta numerada (la carpeta `Frontend` o `Docs`). GitHub respeta las subcarpetas: los archivos que ya existen se reemplazan y los nuevos se crean.
4. En **Commit changes**:
   - **Borra** "Add files via upload" y **pega el mensaje del commit** de la tabla. Es lo que revisa el profesor.
   - Elige **Create a new branch for this commit and start a pull request** con el nombre de rama de la tabla.
   - Presiona **Propose changes**.
5. En la página del PR: base **`Desarrollo`**, el título y la descripción de abajo → **Create pull request**. En "Capturas", arrastra la imagen de la carpeta `Capturas-para-los-PR` que indica cada cambio (esa carpeta **no** se sube al repositorio).
6. Otra persona lo revisa y lo acepta con **Create a merge commit**. Después subes el siguiente.

**Fechas:** los cambios 1, 2 y 3, hasta el **jueves 10 de diciembre**; el 4 y el 5, el **domingo 13 en la mañana**, antes de los últimos de documentación. El lunes 14 Rodrigo pasa todo a `Produccion` y crea el release final.

**Antes de subir, si puedes:** probar el cambio en tu computador. Copia los archivos de la carpeta numerada encima de tu copia del repositorio (rama `Desarrollo` al día) y en `Frontend/tura-limpia` corre `npx ng build`, `npx ng test --watch=false` (21 de 21) y `npm start`.

## Tus cambios

| # | Fecha | Carpeta | Rama | Mensaje del commit |
| --- | --- | --- | --- | --- |
| 1 | Jueves 10 | `1-front-vehiculos-tarjetas` | `feat/front-vehiculos-tarjetas` | `feat(front-vehiculos): tarjetas en pantallas pequeñas` |
| 2 | Jueves 10 | `2-front-conductores-tarjetas` | `feat/front-conductores-tarjetas` | `feat(front-conductores): tarjetas en pantallas pequeñas` |
| 3 | Jueves 10 | `3-front-vehiculos-csv` | `feat/front-vehiculos-csv` | `feat(front-vehiculos): exportar el listado a CSV` |
| 4 | Domingo 13 | `4-front-conductores-csv` | `feat/front-conductores-csv` | `feat(front-conductores): exportar el listado a CSV` |
| 5 | Domingo 13 | `5-front-cambios-sin-guardar` | `feat/front-cambios-sin-guardar` | `feat(front): aviso de cambios sin guardar` |

## 1. Vehículos en tarjetas en pantallas pequeñas

**Fecha:** hasta el jueves 10 de diciembre · **Rama:** `feat/front-vehiculos-tarjetas` · **Mensaje del commit:** `feat(front-vehiculos): tarjetas en pantallas pequeñas`

**Qué hace:** En pantallas angostas (720 px o menos, como un celular), la tabla de vehículos se muestra como tarjetas: una por vehículo, con el nombre de cada dato a la izquierda y los botones abajo, del ancho de la tarjeta. Los estilos quedan en un archivo compartido nuevo, `shared/tabla-tarjetas.scss`, que también usan conductores y programación.

**Por qué:** En el celular la tabla obligaba a desplazarse de lado y los botones "Ver y editar" y "Desactivar" quedaban ocultos a la derecha.

**Cómo se prueba:**

1. Abrir Vehículos y achicar la ventana (o F12 → ícono de celular, 390 px de ancho).
2. Cada vehículo sale como tarjeta, sin desplazamiento lateral, con los botones visibles.
3. Cambiar el estado desde la tarjeta: funciona igual que en la tabla.
4. En la pantalla grande, la tabla se ve como antes.

**Si el profesor pregunta:** No se duplicó el HTML: es la misma tabla, y con CSS (`@media screen and (max-width: 720px)`) cada fila pasa a ser un bloque. Cada celda lleva `data-etiqueta="Placa"`, etc., y el CSS lo muestra como título con `content: attr(data-etiqueta)`. Los títulos de la tabla se ocultan a la vista pero no a los lectores de pantalla. El componente incluye el archivo compartido en `styleUrls`.

**Archivos:**

- `Frontend/tura-limpia/src/app/features/vehiculos/vehiculos-lista.html` (se reemplaza)
- `Frontend/tura-limpia/src/app/features/vehiculos/vehiculos-lista.ts` (se reemplaza)
- `Frontend/tura-limpia/src/app/shared/tabla-tarjetas.scss` (nuevo)

**Cómo se sube:**

En la página principal del repositorio (rama `Desarrollo`): **Add file → Upload files** y arrastra **lo que hay dentro** de la carpeta `1-front-vehiculos-tarjetas` (la carpeta `Frontend`), no la carpeta numerada. Antes de confirmar, revisa que la lista muestre 3 archivo(s) y que la ruta empiece por `Frontend/`.

**Título del PR:** `Vehículos en tarjetas en pantallas pequeñas`

**Descripción del PR** (cópiala tal cual):

```markdown
## Qué cambia

En pantallas angostas (720 px o menos, como un celular), la tabla de vehículos se muestra como tarjetas: una por vehículo, con el nombre de cada dato a la izquierda y los botones abajo, del ancho de la tarjeta. Los estilos quedan en un archivo compartido nuevo, `shared/tabla-tarjetas.scss`, que también usan conductores y programación.

## Por qué

En el celular la tabla obligaba a desplazarse de lado y los botones "Ver y editar" y "Desactivar" quedaban ocultos a la derecha.

## Requisito relacionado

RF-05 y RF-06 (vehículos) en celular; RNF-15 (uso desde el celular).

## Cómo probarlo

1. En VS Code: `git pull` de la rama del PR, luego en `Frontend/tura-limpia` correr `npx ng build` y `npm start`, y abrir http://localhost:4200 con el backend encendido.
2. Abrir Vehículos y achicar la ventana (o F12 → ícono de celular, 390 px de ancho).
3. Cada vehículo sale como tarjeta, sin desplazamiento lateral, con los botones visibles.
4. Cambiar el estado desde la tarjeta: funciona igual que en la tabla.
5. En la pantalla grande, la tabla se ve como antes.

## Capturas

<!-- Arrastra aquí la imagen `1-celular-vehiculos.png` de la carpeta Capturas-para-los-PR -->

## Revisión antes de pedir aprobación

- [x] La base del PR es `Desarrollo`.
- [x] El mensaje del commit sigue el formato `tipo(área): qué hace` (no "Add files via upload").
- [x] Solo están los archivos de este cambio, en la carpeta correcta.
- [x] El frontend compila (`npx ng build`) y pasan sus pruebas (`npx ng test --watch=false`: 21 de 21).
- [x] No se sube el `.env`, contraseñas, `node_modules` ni archivos comprimidos.
```

## 2. Conductores en tarjetas en pantallas pequeñas

**Fecha:** hasta el jueves 10 de diciembre · **Rama:** `feat/front-conductores-tarjetas` · **Mensaje del commit:** `feat(front-conductores): tarjetas en pantallas pequeñas`

**Cuándo subirlo:** Después de que acepten tu cambio 1 (usa el archivo `shared/tabla-tarjetas.scss`).

**Qué hace:** Lo mismo del cambio 1 para la tabla de conductores: en el celular, cada conductor es una tarjeta con nombre, documento, licencia, vencimiento, estado y botones.

**Por qué:** Igual que en vehículos: en el celular la tabla obligaba a desplazarse de lado y los botones quedaban ocultos.

**Cómo se prueba:**

1. Abrir Conductores con la ventana angosta (390 px).
2. Cada conductor sale como tarjeta; si la licencia está vencida se ve el chip "Vencida".
3. En la pantalla grande, la tabla se ve como antes.

**Si el profesor pregunta:** Reutiliza `shared/tabla-tarjetas.scss` del cambio 1: solo se agregó la clase `tabla--tarjetas`, el `data-etiqueta` de cada celda y el archivo en `styleUrls`.

**Archivos:**

- `Frontend/tura-limpia/src/app/features/conductores/conductores-lista.html` (se reemplaza)
- `Frontend/tura-limpia/src/app/features/conductores/conductores-lista.ts` (se reemplaza)

**Cómo se sube:**

En la página principal del repositorio (rama `Desarrollo`): **Add file → Upload files** y arrastra **lo que hay dentro** de la carpeta `2-front-conductores-tarjetas` (la carpeta `Frontend`), no la carpeta numerada. Antes de confirmar, revisa que la lista muestre 2 archivo(s) y que la ruta empiece por `Frontend/`.

**Título del PR:** `Conductores en tarjetas en pantallas pequeñas`

**Descripción del PR** (cópiala tal cual):

```markdown
## Qué cambia

Lo mismo del cambio 1 para la tabla de conductores: en el celular, cada conductor es una tarjeta con nombre, documento, licencia, vencimiento, estado y botones.

## Por qué

Igual que en vehículos: en el celular la tabla obligaba a desplazarse de lado y los botones quedaban ocultos.

## Requisito relacionado

RF-07 y RF-08 (conductores) en celular; RNF-15 (uso desde el celular).

## Cómo probarlo

1. En VS Code: `git pull` de la rama del PR, luego en `Frontend/tura-limpia` correr `npx ng build` y `npm start`, y abrir http://localhost:4200 con el backend encendido.
2. Abrir Conductores con la ventana angosta (390 px).
3. Cada conductor sale como tarjeta; si la licencia está vencida se ve el chip "Vencida".
4. En la pantalla grande, la tabla se ve como antes.

## Capturas

<!-- Arrastra aquí la imagen `2-celular-conductores.png` de la carpeta Capturas-para-los-PR -->

## Revisión antes de pedir aprobación

- [x] La base del PR es `Desarrollo`.
- [x] El mensaje del commit sigue el formato `tipo(área): qué hace` (no "Add files via upload").
- [x] Solo están los archivos de este cambio, en la carpeta correcta.
- [x] El frontend compila (`npx ng build`) y pasan sus pruebas (`npx ng test --watch=false`: 21 de 21).
- [x] No se sube el `.env`, contraseñas, `node_modules` ni archivos comprimidos.
```

## 3. Exportar el listado de vehículos a CSV

**Fecha:** hasta el jueves 10 de diciembre · **Rama:** `feat/front-vehiculos-csv` · **Mensaje del commit:** `feat(front-vehiculos): exportar el listado a CSV`

**Cuándo subirlo:** Después de que acepten tu cambio 2 (el 1 y el 3 tocan los mismos archivos de vehículos).

**Qué hace:** Agrega el botón **Descargar CSV** en Vehículos. Descarga `vehiculos-AAAA-MM-DD.csv` con todos los vehículos que cumplen los filtros actuales (no solo la página visible): placa, marca, modelo, capacidad, estado operativo y si está activo. Se abre directo en Excel con las tildes bien. La lógica queda en `shared/exportar-csv.ts`, para reutilizarla en conductores.

**Por qué:** El administrador necesita sacar el listado para informes o para compartirlo, y antes tenía que copiarlo a mano de la pantalla, página por página.

**Cómo se prueba:**

1. En Vehículos, presionar **Descargar CSV**: se descarga el archivo y sale el aviso "Se descargaron N vehículos".
2. Abrirlo en Excel: columnas separadas y tildes correctas (por ejemplo "Capacidad (m³)").
3. Filtrar por estado "En servicio" y descargar: solo salen esos.

**Si el profesor pregunta:** La API entrega máximo 100 registros por página, así que `traerTodos` pide página por página hasta completar. El CSV usa punto y coma (lo que espera Excel en español) y empieza con un BOM (`\uFEFF`), una marca invisible que le dice a Excel que el archivo es UTF-8; sin ella, las tildes salen dañadas. Los valores con punto y coma, comillas o saltos de línea se encierran entre comillas.

**Archivos:**

- `Frontend/tura-limpia/src/app/features/vehiculos/vehiculos-lista.html` (se reemplaza)
- `Frontend/tura-limpia/src/app/features/vehiculos/vehiculos-lista.ts` (se reemplaza)
- `Frontend/tura-limpia/src/app/shared/exportar-csv.ts` (nuevo)

**Cómo se sube:**

En la página principal del repositorio (rama `Desarrollo`): **Add file → Upload files** y arrastra **lo que hay dentro** de la carpeta `3-front-vehiculos-csv` (la carpeta `Frontend`), no la carpeta numerada. Antes de confirmar, revisa que la lista muestre 3 archivo(s) y que la ruta empiece por `Frontend/`.

**Título del PR:** `Exportar el listado de vehículos a CSV`

**Descripción del PR** (cópiala tal cual):

```markdown
## Qué cambia

Agrega el botón **Descargar CSV** en Vehículos. Descarga `vehiculos-AAAA-MM-DD.csv` con todos los vehículos que cumplen los filtros actuales (no solo la página visible): placa, marca, modelo, capacidad, estado operativo y si está activo. Se abre directo en Excel con las tildes bien. La lógica queda en `shared/exportar-csv.ts`, para reutilizarla en conductores.

## Por qué

El administrador necesita sacar el listado para informes o para compartirlo, y antes tenía que copiarlo a mano de la pantalla, página por página.

## Requisito relacionado

RF-05 (consulta de vehículos).

## Cómo probarlo

1. En VS Code: `git pull` de la rama del PR, luego en `Frontend/tura-limpia` correr `npx ng build` y `npm start`, y abrir http://localhost:4200 con el backend encendido.
2. En Vehículos, presionar **Descargar CSV**: se descarga el archivo y sale el aviso "Se descargaron N vehículos".
3. Abrirlo en Excel: columnas separadas y tildes correctas (por ejemplo "Capacidad (m³)").
4. Filtrar por estado "En servicio" y descargar: solo salen esos.

## Capturas

<!-- Arrastra aquí la imagen `3-vehiculos-oscuro.png` de la carpeta Capturas-para-los-PR -->

## Revisión antes de pedir aprobación

- [x] La base del PR es `Desarrollo`.
- [x] El mensaje del commit sigue el formato `tipo(área): qué hace` (no "Add files via upload").
- [x] Solo están los archivos de este cambio, en la carpeta correcta.
- [x] El frontend compila (`npx ng build`) y pasan sus pruebas (`npx ng test --watch=false`: 21 de 21).
- [x] No se sube el `.env`, contraseñas, `node_modules` ni archivos comprimidos.
```

## 4. Exportar el listado de conductores a CSV

**Fecha:** domingo 13 de diciembre, en la mañana · **Rama:** `feat/front-conductores-csv` · **Mensaje del commit:** `feat(front-conductores): exportar el listado a CSV`

**Cuándo subirlo:** Después de que acepten tu cambio 3 (usa `shared/exportar-csv.ts`).

**Qué hace:** El mismo botón **Descargar CSV** en Conductores: `conductores-AAAA-MM-DD.csv` con nombres, apellidos, documento, número y categoría de licencia, vencimiento (DD/MM/AAAA), si la licencia está vigente y el estado, respetando la búsqueda y el filtro de estado.

**Por qué:** Igual que en vehículos; además sirve para revisar qué licencias están por vencer.

**Cómo se prueba:**

1. En Conductores, presionar **Descargar CSV** y abrir el archivo en Excel.
2. Revisar que el vencimiento salga como 30/06/2029 y la columna "Licencia vigente" diga Sí o No.

**Si el profesor pregunta:** Reutiliza `shared/exportar-csv.ts` del cambio 3; solo se definen las columnas. La API guarda la fecha como AAAA-MM-DD y para el archivo se voltea a DD/MM/AAAA, como se usa en Colombia.

**Archivos:**

- `Frontend/tura-limpia/src/app/features/conductores/conductores-lista.html` (se reemplaza)
- `Frontend/tura-limpia/src/app/features/conductores/conductores-lista.ts` (se reemplaza)

**Cómo se sube:**

En la página principal del repositorio (rama `Desarrollo`): **Add file → Upload files** y arrastra **lo que hay dentro** de la carpeta `4-front-conductores-csv` (la carpeta `Frontend`), no la carpeta numerada. Antes de confirmar, revisa que la lista muestre 2 archivo(s) y que la ruta empiece por `Frontend/`.

**Título del PR:** `Exportar el listado de conductores a CSV`

**Descripción del PR** (cópiala tal cual):

```markdown
## Qué cambia

El mismo botón **Descargar CSV** en Conductores: `conductores-AAAA-MM-DD.csv` con nombres, apellidos, documento, número y categoría de licencia, vencimiento (DD/MM/AAAA), si la licencia está vigente y el estado, respetando la búsqueda y el filtro de estado.

## Por qué

Igual que en vehículos; además sirve para revisar qué licencias están por vencer.

## Requisito relacionado

RF-07 (consulta de conductores).

## Cómo probarlo

1. En VS Code: `git pull` de la rama del PR, luego en `Frontend/tura-limpia` correr `npx ng build` y `npm start`, y abrir http://localhost:4200 con el backend encendido.
2. En Conductores, presionar **Descargar CSV** y abrir el archivo en Excel.
3. Revisar que el vencimiento salga como 30/06/2029 y la columna "Licencia vigente" diga Sí o No.

## Capturas

<!-- Arrastra aquí la imagen `4-celular-conductores.png` de la carpeta Capturas-para-los-PR -->

## Revisión antes de pedir aprobación

- [x] La base del PR es `Desarrollo`.
- [x] El mensaje del commit sigue el formato `tipo(área): qué hace` (no "Add files via upload").
- [x] Solo están los archivos de este cambio, en la carpeta correcta.
- [x] El frontend compila (`npx ng build`) y pasan sus pruebas (`npx ng test --watch=false`: 21 de 21).
- [x] No se sube el `.env`, contraseñas, `node_modules` ni archivos comprimidos.
```

## 5. Aviso de cambios sin guardar

**Fecha:** domingo 13 de diciembre, en la mañana · **Rama:** `feat/front-cambios-sin-guardar` · **Mensaje del commit:** `feat(front): aviso de cambios sin guardar`

**Cuándo subirlo:** Después de que acepten tu cambio 4 **y el cambio 3 de Kevin**: los dos editan `app.routes.ts`.

**Qué hace:** En los formularios de vehículos y conductores (registrar y editar), si se escribió algo y se intenta salir sin guardar (menú, botón Cancelar o flecha "atrás"), pregunta "¿Salir sin guardar?" con la ventana de confirmación del panel. Si no se cambió nada o ya se guardó, deja salir sin preguntar.

**Por qué:** Era fácil perder lo escrito en un formulario largo con un clic en el menú.

**Cómo se prueba:**

1. Ir a Vehículos → Registrar vehículo, escribir una marca y hacer clic en "Conductores" del menú: sale la pregunta.
2. **Volver**: sigue en el formulario con lo escrito. **Salir sin guardar**: se va.
3. Abrir el formulario, no escribir nada y salir: no pregunta.
4. Llenar y guardar: no pregunta al volver a la lista.

**Si el profesor pregunta:** Es un *guard* `canDeactivate` de Angular: el router lo consulta antes de salir de una ruta. Los formularios cumplen la interfaz `ConCambiosSinGuardar` con `tieneCambiosSinGuardar()`, que mira si el formulario está `dirty` (se modificó) y no se está guardando. El guard se asignó a las 4 rutas de formularios en `app.routes.ts` y usa el mismo `ConfirmarService` que la confirmación de desactivar.

**Archivos:**

- `Frontend/tura-limpia/src/app/app.routes.ts` (se reemplaza)
- `Frontend/tura-limpia/src/app/core/guards/cambios-sin-guardar.guard.ts` (nuevo)
- `Frontend/tura-limpia/src/app/features/conductores/conductor-formulario.ts` (se reemplaza)
- `Frontend/tura-limpia/src/app/features/vehiculos/vehiculo-formulario.ts` (se reemplaza)

**Cómo se sube:**

En la página principal del repositorio (rama `Desarrollo`): **Add file → Upload files** y arrastra **lo que hay dentro** de la carpeta `5-front-cambios-sin-guardar` (la carpeta `Frontend`), no la carpeta numerada. Antes de confirmar, revisa que la lista muestre 4 archivo(s) y que la ruta empiece por `Frontend/`.

**Título del PR:** `Aviso de cambios sin guardar`

**Descripción del PR** (cópiala tal cual):

```markdown
## Qué cambia

En los formularios de vehículos y conductores (registrar y editar), si se escribió algo y se intenta salir sin guardar (menú, botón Cancelar o flecha "atrás"), pregunta "¿Salir sin guardar?" con la ventana de confirmación del panel. Si no se cambió nada o ya se guardó, deja salir sin preguntar.

## Por qué

Era fácil perder lo escrito en un formulario largo con un clic en el menú.

## Requisito relacionado

RF-05 y RF-07 (registro y edición); relacionado con RNF-08 (confirmar antes de perder datos).

## Cómo probarlo

1. En VS Code: `git pull` de la rama del PR, luego en `Frontend/tura-limpia` correr `npx ng build` y `npm start`, y abrir http://localhost:4200 con el backend encendido.
2. Ir a Vehículos → Registrar vehículo, escribir una marca y hacer clic en "Conductores" del menú: sale la pregunta.
3. **Volver**: sigue en el formulario con lo escrito. **Salir sin guardar**: se va.
4. Abrir el formulario, no escribir nada y salir: no pregunta.
5. Llenar y guardar: no pregunta al volver a la lista.

## Capturas

<!-- Arrastra aquí la imagen `5-aviso-sin-guardar.png` de la carpeta Capturas-para-los-PR -->

## Revisión antes de pedir aprobación

- [x] La base del PR es `Desarrollo`.
- [x] El mensaje del commit sigue el formato `tipo(área): qué hace` (no "Add files via upload").
- [x] Solo están los archivos de este cambio, en la carpeta correcta.
- [x] El frontend compila (`npx ng build`) y pasan sus pruebas (`npx ng test --watch=false`: 21 de 21).
- [x] No se sube el `.env`, contraseñas, `node_modules` ni archivos comprimidos.
```

## Si algo sale mal

- **GitHub dice que hay conflictos:** casi siempre es porque el cambio anterior (tuyo o de quien indica "Cuándo subirlo") todavía no estaba aceptado, o porque `Desarrollo` no estaba al día. No los resuelvas a la fuerza; avisa al grupo.
- **La lista de archivos sale con la carpeta numerada** (por ejemplo `1-front-modo-oscuro/Frontend/…`): arrastraste la carpeta equivocada. Cancela y arrastra la carpeta `Frontend` o `Docs` que está **dentro**.
- **El commit quedó como "Add files via upload":** no se puede cambiar después. Por eso hay que pegar el mensaje **antes** de presionar el botón.
- **No subas la carpeta `Capturas-para-los-PR`**: las imágenes van en la descripción del PR, no en el repositorio.
