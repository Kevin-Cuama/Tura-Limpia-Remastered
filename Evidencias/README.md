# 📸 Evidencias

Capturas del funcionamiento de cada entrega. Las imágenes se pueden ver directamente en GitHub.

## Semana 1: Acceso administrativo

Las capturas corresponden al código del release [`semana-1`](https://github.com/Kevin-Cuama/Tura-Limpia-Remastered/releases/tag/semana-1). Los pasos para reproducirlas están en el [README principal](../README.md), puntos 1 a 7.

### Base de datos y backend

La conexión con PostgreSQL está configurada; las migraciones crean la base desde cero; existe el administrador inicial y datos de prueba; el backend responde.

**Captura 01 - Migraciones**

![Captura 01 - Migraciones](Semana%201/Captura%2001%20-%20Migraciones.png)

**Captura 02 - Seeders**

![Captura 02 - Seeders](Semana%201/Captura%2002%20-%20Seeders.png)

**Captura 08 - Tablas**

![Captura 08 - Tablas](Semana%201/Captura%2008%20-%20Tablas.png)

**Captura 09 - Datos de pruebas de vehiculos**

![Captura 09 - Datos de pruebas de vehiculos](Semana%201/Captura%2009%20-%20Datos%20de%20pruebas%20de%20vehiculos.png)

**Captura 10 - Datos del Admin**

![Captura 10 - Datos del Admin](Semana%201/Captura%2010%20-%20Datos%20del%20Admin.png)

**Captura 25 - Conexion con la DB**

![Captura 25 - Conexion con la DB](Semana%201/Captura%2025%20-%20Conexion%20con%20la%20DB.png)

**Captura 26 - Codigo de Migraciones**

![Captura 26 - Codigo de Migraciones](Semana%201/Captura%2026%20-%20Codigo%20de%20Migraciones.png)

**Captura 27 - Seeder del Admin**

![Captura 27 - Seeder del Admin](Semana%201/Captura%2027%20-%20Seeder%20del%20Admin.png)

**Captura 06 -Levantamiento del BackEnd**

![Captura 06 -Levantamiento del BackEnd](Semana%201/Captura%2006%20-Levantamiento%20del%20BackEnd.png)

**Captura 03 - Pruebas unitarias**

![Captura 03 - Pruebas unitarias](Semana%201/Captura%2003%20-%20Pruebas%20unitarias.png)

**Captura 04 - Pruebas e2e A**

![Captura 04 - Pruebas e2e A](Semana%201/Captura%2004%20-%20Pruebas%20e2e%20A.png)

**Captura 05 - Pruebas e2e B**

![Captura 05 - Pruebas e2e B](Semana%201/Captura%2005%20-%20Pruebas%20e2e%20B.png)

### Frontend y acceso administrativo en el navegador

Inicio de sesión, mensaje con credenciales incorrectas, dashboard con acceso a los módulos, sesión que persiste al recargar y cierre de sesión.

**Captura 07 - Levantamiento del FrontEnd**

![Captura 07 - Levantamiento del FrontEnd](Semana%201/Captura%2007%20-%20Levantamiento%20del%20FrontEnd.png)

**Captura 11 - Proyecto en Vivo**

![Captura 11 - Proyecto en Vivo](Semana%201/Captura%2011%20-%20Proyecto%20en%20Vivo.png)

**Captura 12 - Datos incorrectos**

![Captura 12 - Datos incorrectos](Semana%201/Captura%2012%20-%20Datos%20incorrectos.png)

**Captura 13 - Dashboard del Admin**

![Captura 13 - Dashboard del Admin](Semana%201/Captura%2013%20-%20Dashboard%20del%20Admin.png)

**Captura 14 - La sesión persiste tras F5**

![Captura 14 - La sesión persiste tras F5](Semana%201/Captura%2014%20-%20La%20sesi%C3%B3n%20persiste%20tras%20F5.png)

**Captura 15 - Modulo de Vehículos**

![Captura 15 - Modulo de Vehículos](Semana%201/Captura%2015%20-%20Modulo%20de%20Veh%C3%ADculos.png)

**Captura 16 - Sesión Cerrada**

![Captura 16 - Sesión Cerrada](Semana%201/Captura%2016%20-%20Sesi%C3%B3n%20Cerrada.png)

**Captura 18 - Datos de Token y Sesión en Chrome**

![Captura 18 - Datos de Token y Sesión en Chrome](Semana%201/Captura%2018%20-%20Datos%20de%20Token%20y%20Sesi%C3%B3n%20en%20Chrome.png)

### Pruebas contra la API (Postman)

El backend genera y valida el token, protege las rutas e invalida el token al cerrar sesión.

**Captura 19 - Iniciar Sesion (200)**

![Captura 19 - Iniciar Sesion (200)](Semana%201/Captura%2019%20-%20Iniciar%20Sesion%20%28200%29.png)

**Captura 20 - Correo o Contraseña Incorrecto (401)**

![Captura 20 - Correo o Contraseña Incorrecto (401)](Semana%201/Captura%2020%20-%20Correo%20o%20Contrase%C3%B1a%20Incorrecto%20%28401%29.png)

**Captura 21 - Ver Perfil del Administrador (200)**

![Captura 21 - Ver Perfil del Administrador (200)](Semana%201/Captura%2021%20-%20Ver%20Perfil%20del%20Administrador%20%28200%29.png)

**Captura 22 - Ver Perfil sin Token (401)**

![Captura 22 - Ver Perfil sin Token (401)](Semana%201/Captura%2022%20-%20Ver%20Perfil%20sin%20Token%20%28401%29.png)

**Captura 23 - Cerrar Sesión (200)**

![Captura 23 - Cerrar Sesión (200)](Semana%201/Captura%2023%20-%20Cerrar%20Sesi%C3%B3n%20%28200%29.png)

**Captura 24 - Usar el Token Después de Cerrar Sesión**

![Captura 24 - Usar el Token Después de Cerrar Sesión](Semana%201/Captura%2024%20-%20Usar%20el%20Token%20Despu%C3%A9s%20de%20Cerrar%20Sesi%C3%B3n.png)

**Captura 17 - Token Revocado**

![Captura 17 - Token Revocado](Semana%201/Captura%2017%20-%20Token%20Revocado.png)

### Código relevante

Fragmentos del código que implementan el acceso administrativo.

**Captura 28 - Código del Login**

![Captura 28 - Código del Login](Semana%201/Captura%2028%20-%20C%C3%B3digo%20del%20Login.png)

**Captura 29 - Código Guard del BackEnd**

![Captura 29 - Código Guard del BackEnd](Semana%201/Captura%2029%20-%20C%C3%B3digo%20Guard%20del%20BackEnd.png)

**Captura 30 - Código Ruta Protegida**

![Captura 30 - Código Ruta Protegida](Semana%201/Captura%2030%20-%20C%C3%B3digo%20Ruta%20Protegida.png)

**Captura 31 - Código Guard del FrontEnd**

![Captura 31 - Código Guard del FrontEnd](Semana%201/Captura%2031%20-%20C%C3%B3digo%20Guard%20del%20FrontEnd.png)

**Captura 32 - Código de Rutas del FrontEnd**

![Captura 32 - Código de Rutas del FrontEnd](Semana%201/Captura%2032%20-%20C%C3%B3digo%20de%20Rutas%20del%20FrontEnd.png)

**Captura 33 - Código Interceptor**

![Captura 33 - Código Interceptor](Semana%201/Captura%2033%20-%20C%C3%B3digo%20Interceptor.png)

---

`Evidencias.rar` contiene estas mismas capturas comprimidas.

---

## Semana 2: Vehículos, conductores y dashboard

Requisitos RF-05 a RF-08 y RF-19. Tomadas el 30 de noviembre de 2026 sobre el código de la rama `Produccion`, con una base de datos nueva (`npm run migrate` y `npm run seed`). Las de pantalla son del navegador con el backend y el frontend corriendo en local; las de terminal muestran la salida real de cada comando. Los pasos para reproducirlas están en el [README principal](../README.md), punto 7.

### Base de datos y pruebas

**Captura 01 - Migraciones.** Las migraciones crean las tablas desde una base vacía.

![Captura 01 - Migraciones](Semana%202/Captura%2001%20-%20Migraciones.png)

**Captura 02 - Administrador inicial y datos de prueba.** `npm run seed` crea el administrador y los datos de prueba.

![Captura 02 - Administrador inicial y datos de prueba](Semana%202/Captura%2002%20-%20Administrador%20inicial%20y%20datos%20de%20prueba.png)

**Captura 03 - Pruebas unitarias.** 65 pruebas unitarias en verde, una por línea.

![Captura 03 - Pruebas unitarias](Semana%202/Captura%2003%20-%20Pruebas%20unitarias.png)

**Captura 04 - Pruebas e2e.** 34 pruebas de punta a punta contra PostgreSQL, en verde.

![Captura 04 - Pruebas e2e](Semana%202/Captura%2004%20-%20Pruebas%20e2e.png)

### Vehículos (RF-05, RF-06)

**Captura 05 - Dashboard antes de los cambios.** Indicadores antes de registrar y desactivar vehículos y conductores.

![Captura 05 - Dashboard antes de los cambios](Semana%202/Captura%2005%20-%20Dashboard%20antes%20de%20los%20cambios.png)

**Captura 06 - Listado de vehiculos.** Listado con búsqueda, filtros, estado operativo y acciones.

![Captura 06 - Listado de vehiculos](Semana%202/Captura%2006%20-%20Listado%20de%20vehiculos.png)

**Captura 07 - Filtro de vehiculos por estado.** Filtro por estado operativo: solo los vehículos en mantenimiento.

![Captura 07 - Filtro de vehiculos por estado](Semana%202/Captura%2007%20-%20Filtro%20de%20vehiculos%20por%20estado.png)

**Captura 08 - Errores de validacion del vehiculo.** Mensajes en cada campo al registrar con datos inválidos.

![Captura 08 - Errores de validacion del vehiculo](Semana%202/Captura%2008%20-%20Errores%20de%20validacion%20del%20vehiculo.png)

**Captura 09 - Placa repetida.** "Ya existe un vehículo con esa placa."

![Captura 09 - Placa repetida](Semana%202/Captura%2009%20-%20Placa%20repetida.png)

**Captura 10 - Vehiculo registrado.** El vehículo nuevo aparece en el listado (la placa se guarda en mayúsculas).

![Captura 10 - Vehiculo registrado](Semana%202/Captura%2010%20-%20Vehiculo%20registrado.png)

**Captura 11 - Cambio de estado operativo.** Cambio de estado desde la tabla: Disponible → Mantenimiento.

![Captura 11 - Cambio de estado operativo](Semana%202/Captura%2011%20-%20Cambio%20de%20estado%20operativo.png)

**Captura 12 - Confirmar desactivacion del vehiculo.** El sistema pide confirmación antes de desactivar.

![Captura 12 - Confirmar desactivacion del vehiculo](Semana%202/Captura%2012%20-%20Confirmar%20desactivacion%20del%20vehiculo.png)

**Captura 13 - Vehiculo desactivado.** El vehículo queda desactivado, fuera de servicio y con el botón Activar.

![Captura 13 - Vehiculo desactivado](Semana%202/Captura%2013%20-%20Vehiculo%20desactivado.png)

### Conductores (RF-07, RF-08)

**Captura 14 - Listado de conductores.** Listado con licencia, vencimiento y estado.

![Captura 14 - Listado de conductores](Semana%202/Captura%2014%20-%20Listado%20de%20conductores.png)

**Captura 15 - Documento repetido.** "Ya existe un conductor con ese número de documento."

![Captura 15 - Documento repetido](Semana%202/Captura%2015%20-%20Documento%20repetido.png)

**Captura 16 - Licencia repetida.** "Ya existe un conductor con ese número de licencia."

![Captura 16 - Licencia repetida](Semana%202/Captura%2016%20-%20Licencia%20repetida.png)

**Captura 17 - Conductor registrado.** Registro con categoría y fecha de vencimiento de la licencia.

![Captura 17 - Conductor registrado](Semana%202/Captura%2017%20-%20Conductor%20registrado.png)

**Captura 18 - Conductor con licencia vencida.** El sistema marca la licencia vencida.

![Captura 18 - Conductor con licencia vencida](Semana%202/Captura%2018%20-%20Conductor%20con%20licencia%20vencida.png)

**Captura 19 - Conductor desactivado.** Desactivar un conductor.

![Captura 19 - Conductor desactivado](Semana%202/Captura%2019%20-%20Conductor%20desactivado.png)

### Dashboard con datos reales (RF-19)

**Captura 20 - Dashboard despues de los cambios.** Los indicadores cambiaron: un vehículo más, uno más fuera de servicio y un conductor inactivo más.

![Captura 20 - Dashboard despues de los cambios](Semana%202/Captura%2020%20-%20Dashboard%20despues%20de%20los%20cambios.png)

---

## Semana 3: Barrios, rutas y mapa

Requisitos RF-09 a RF-13. Tomadas el 30 de noviembre de 2026 sobre el código de la rama `Produccion`, con una base de datos nueva (`npm run migrate` y `npm run seed`). Las de pantalla son del navegador con el backend y el frontend corriendo en local; las de terminal muestran la salida real de cada comando. Los pasos para reproducirlas están en el [README principal](../README.md), punto 7.

### Barrios y sectores (RF-09)

**Captura 01 - Listado de barrios.** Barrios con la cantidad de rutas que los atienden.

![Captura 01 - Listado de barrios](Semana%203/Captura%2001%20-%20Listado%20de%20barrios.png)

**Captura 02 - Barrio registrado.** Registro de un barrio nuevo.

![Captura 02 - Barrio registrado](Semana%203/Captura%2002%20-%20Barrio%20registrado.png)

**Captura 03 - Barrio repetido aunque cambien las mayusculas.** "la playita" se rechaza porque ya existe "La Playita".

![Captura 03 - Barrio repetido aunque cambien las mayusculas](Semana%203/Captura%2003%20-%20Barrio%20repetido%20aunque%20cambien%20las%20mayusculas.png)

### Rutas (RF-10, RF-11)

**Captura 04 - Listado de rutas.** Rutas con tipo de servicio, barrios, puntos del recorrido y estado.

![Captura 04 - Listado de rutas](Semana%203/Captura%2004%20-%20Listado%20de%20rutas.png)

### Recorrido en el mapa (RF-12, RF-13)

**Captura 05 - El recorrido necesita al menos dos puntos.** Con un solo punto marcado no se puede guardar.

![Captura 05 - El recorrido necesita al menos dos puntos](Semana%203/Captura%2005%20-%20El%20recorrido%20necesita%20al%20menos%20dos%20puntos.png)

**Captura 06 - Crear ruta con barrios y recorrido en el mapa.** Ruta con barrios y 5 puntos marcados sobre la Calle 6: inicio (I), puntos intermedios y final (F).

![Captura 06 - Crear ruta con barrios y recorrido en el mapa](Semana%203/Captura%2006%20-%20Crear%20ruta%20con%20barrios%20y%20recorrido%20en%20el%20mapa.png)

**Captura 07 - Ruta creada.** La ruta nueva aparece en el listado con sus 5 puntos.

![Captura 07 - Ruta creada](Semana%203/Captura%2007%20-%20Ruta%20creada.png)

**Captura 08 - Recorrido guardado y reconstruido en el mapa.** Al consultar la ruta, el recorrido se reconstruye desde la base de datos.

![Captura 08 - Recorrido guardado y reconstruido en el mapa](Semana%203/Captura%2008%20-%20Recorrido%20guardado%20y%20reconstruido%20en%20el%20mapa.png)

**Captura 09 - Editar la ruta con su recorrido cargado.** Al editar, los puntos guardados se cargan en el mapa y en la lista.

![Captura 09 - Editar la ruta con su recorrido cargado](Semana%203/Captura%2009%20-%20Editar%20la%20ruta%20con%20su%20recorrido%20cargado.png)

### Suspender y reactivar (RF-11)

**Captura 10 - Confirmar suspension de la ruta.** El sistema pide confirmación antes de suspender.

![Captura 10 - Confirmar suspension de la ruta](Semana%203/Captura%2010%20-%20Confirmar%20suspension%20de%20la%20ruta.png)

**Captura 11 - Ruta suspendida.** La ruta queda suspendida.

![Captura 11 - Ruta suspendida](Semana%203/Captura%2011%20-%20Ruta%20suspendida.png)

**Captura 12 - Ruta reactivada.** La ruta vuelve a quedar activa.

![Captura 12 - Ruta reactivada](Semana%203/Captura%2012%20-%20Ruta%20reactivada.png)

---

## Semana 4: Turnos, programación y servicios del día

Requisitos RF-14 a RF-20. Tomadas el 30 de noviembre de 2026 sobre el código de la rama `Produccion`, con una base de datos nueva (`npm run migrate` y `npm run seed`). Las de pantalla son del navegador con el backend y el frontend corriendo en local; las de terminal muestran la salida real de cada comando. Los pasos para reproducirlas están en el [README principal](../README.md), punto 7.

### Turnos (RF-14)

**Captura 01 - Listado de turnos.** Turnos con su horario y duración.

![Captura 01 - Listado de turnos](Semana%204/Captura%2001%20-%20Listado%20de%20turnos.png)

**Captura 02 - Turno con la hora de fin antes de la de inicio.** "La hora de finalización debe ser posterior a la hora de inicio."

![Captura 02 - Turno con la hora de fin antes de la de inicio](Semana%204/Captura%2002%20-%20Turno%20con%20la%20hora%20de%20fin%20antes%20de%20la%20de%20inicio.png)

**Captura 03 - Turno creado.** Registro de un turno válido.

![Captura 03 - Turno creado](Semana%204/Captura%2003%20-%20Turno%20creado.png)

### Programación (RF-15 a RF-18)

**Captura 04 - Listado de programacion.** Programaciones con ruta, vehículo, conductor, horario, días y estado.

![Captura 04 - Listado de programacion](Semana%204/Captura%2004%20-%20Listado%20de%20programacion.png)

**Captura 05 - Programar una ruta.** Formulario con ruta, turno, vehículo, conductor, fecha de inicio y días, con el resumen antes de guardar.

![Captura 05 - Programar una ruta](Semana%204/Captura%2005%20-%20Programar%20una%20ruta.png)

**Captura 06 - Programacion registrada.** La programación nueva aparece en el listado.

![Captura 06 - Programacion registrada](Semana%204/Captura%2006%20-%20Programacion%20registrada.png)

**Captura 07 - Conflicto de vehiculo y conductor en el mismo horario.** El sistema advierte el cruce: el vehículo y el conductor ya tienen otra ruta el mismo día y horario.

![Captura 07 - Conflicto de vehiculo y conductor en el mismo horario](Semana%204/Captura%2007%20-%20Conflicto%20de%20vehiculo%20y%20conductor%20en%20el%20mismo%20horario.png)

**Captura 15 - Vehiculo en mantenimiento rechazado por la API.** Aunque se llame a la API directamente, no se puede programar un vehículo en mantenimiento.

![Captura 15 - Vehiculo en mantenimiento rechazado por la API](Semana%204/Captura%2015%20-%20Vehiculo%20en%20mantenimiento%20rechazado%20por%20la%20API.png)

**Captura 16 - Ruta suspendida rechazada por la API.** Tampoco una ruta suspendida o sin recorrido.

![Captura 16 - Ruta suspendida rechazada por la API](Semana%204/Captura%2016%20-%20Ruta%20suspendida%20rechazada%20por%20la%20API.png)

### Servicios del día (RF-20)

**Captura 08 - Servicios del dia.** Servicios del día en el panel, con horario, ruta, conductor, vehículo y estado.

![Captura 08 - Servicios del dia](Semana%204/Captura%2008%20-%20Servicios%20del%20dia.png)

**Captura 09 - Servicios del dia filtrados por vehiculo.** Los mismos servicios filtrados por vehículo.

![Captura 09 - Servicios del dia filtrados por vehiculo](Semana%204/Captura%2009%20-%20Servicios%20del%20dia%20filtrados%20por%20vehiculo.png)

### Desactivar, reactivar y cancelar (RF-18)

**Captura 10 - Programacion desactivada.** Programación desactivada (filtro "Desactivadas").

![Captura 10 - Programacion desactivada](Semana%204/Captura%2010%20-%20Programacion%20desactivada.png)

**Captura 11 - Programacion reactivada.** La misma programación, otra vez activa.

![Captura 11 - Programacion reactivada](Semana%204/Captura%2011%20-%20Programacion%20reactivada.png)

**Captura 12 - Confirmar cancelacion de la programacion.** El sistema pide confirmación antes de cancelar.

![Captura 12 - Confirmar cancelacion de la programacion](Semana%204/Captura%2012%20-%20Confirmar%20cancelacion%20de%20la%20programacion.png)

**Captura 13 - Programacion cancelada.** La programación queda cancelada.

![Captura 13 - Programacion cancelada](Semana%204/Captura%2013%20-%20Programacion%20cancelada.png)

### Dashboard final y API completa

**Captura 14 - Dashboard final.** Panel completo: indicadores y servicios del día.

![Captura 14 - Dashboard final](Semana%204/Captura%2014%20-%20Dashboard%20final.png)

**Captura 17 - Coleccion de Postman con Newman 1 de 2.** La colección de Postman ejecutada con Newman: acceso, vehículos, conductores, barrios y rutas.

![Captura 17 - Coleccion de Postman con Newman 1 de 2](Semana%204/Captura%2017%20-%20Coleccion%20de%20Postman%20con%20Newman%201%20de%202.png)

**Captura 18 - Coleccion de Postman con Newman 2 de 2.** Turnos, programación, dashboard y cierre de sesión. Resumen: 48 peticiones y 53 comprobaciones, 0 fallas.

![Captura 18 - Coleccion de Postman con Newman 2 de 2](Semana%204/Captura%2018%20-%20Coleccion%20de%20Postman%20con%20Newman%202%20de%202.png)
