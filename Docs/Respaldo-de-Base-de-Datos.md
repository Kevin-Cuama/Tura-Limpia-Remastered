# 💾 Respaldo y restauración de la base de datos

La base de datos publicada está en **Neon** (PostgreSQL 17) y la local en el PostgreSQL de cada integrante. Esta guía explica cómo sacar una copia completa (tablas y datos) y cómo volver a cargarla. Se usan `pg_dump` y `pg_restore`, que vienen con PostgreSQL.

**Cuándo hacer un respaldo:** antes de cada entrega, antes de correr migraciones nuevas sobre la base publicada y antes de borrar o cambiar datos a mano.

> ⚠️ Un respaldo contiene todos los datos, incluido el hash de la contraseña del administrador. **No se sube a GitHub** ni se comparte por chat: se guarda fuera de la carpeta del repositorio.

## 1. Requisitos

- `pg_dump` y `pg_restore` de una versión **igual o mayor** a la del servidor. Neon usa PostgreSQL 17, así que hacen falta las herramientas de PostgreSQL 17 o más nuevas. Si se usan las de PostgreSQL 16, `pg_dump` se detiene con el error `aborting because of server version mismatch`.
- En Windows, las herramientas están en `C:\Program Files\PostgreSQL\17\bin\`. Si PowerShell no las reconoce, se escriben con la ruta completa: `& 'C:\Program Files\PostgreSQL\17\bin\pg_dump.exe' …`.
- La **cadena de conexión directa** de Neon: en el panel de Neon, **Connection Details**, con la opción de conexión agrupada (*pooled*) desactivada. La directa no tiene `-pooler` en el nombre del servidor:

  `postgresql://usuario:contraseña@ep-xxxx.us-east-2.aws.neon.tech/tura_limpia?sslmode=require`

## 2. Sacar un respaldo de Neon

```
pg_dump "postgresql://usuario:contraseña@ep-xxxx.us-east-2.aws.neon.tech/tura_limpia?sslmode=require" -Fc --no-owner --no-privileges -f tura_limpia_2026-12-10.dump
```

| Opción | Para qué |
| --- | --- |
| `-Fc` | Formato comprimido de PostgreSQL; se restaura con `pg_restore` |
| `--no-owner --no-privileges` | No guarda el usuario dueño ni los permisos, porque en Neon y en cada computador los usuarios son distintos |
| `-f` | Nombre del archivo; conviene ponerle la fecha |

El archivo queda en la carpeta donde se ejecutó el comando. Con los datos de prueba pesa menos de 100 KB.

## 3. Restaurar el respaldo en una base local

Sirve para revisar los datos publicados sin tocar Neon, o para trabajar con los mismos datos.

1. Crear una base vacía (en `psql`, como en el paso 3 del README):

   ```
   CREATE DATABASE tura_limpia_copia OWNER tura;
   ```

2. Cargar el respaldo:

   ```
   pg_restore --no-owner --no-privileges -d "postgresql://tura:tura@localhost:5432/tura_limpia_copia" tura_limpia_2026-12-10.dump
   ```

3. Para usarla con el backend, poner `DB_NAME=tura_limpia_copia` en el `.env`. No hace falta correr `npm run migrate`: el respaldo trae la tabla `SequelizeMeta` con las migraciones ya aplicadas.

## 4. Restaurar el respaldo en Neon

Solo si se dañaron los datos publicados. **Reemplaza todas las tablas**, así que primero conviene sacar un respaldo de cómo está la base en ese momento (paso 2).

```
> ⚠️ **Advertencia:** La opción `--clean` elimina objetos existentes
> de la base de datos de destino. Antes de restaurar, confirme
> la base seleccionada, tenga un respaldo reciente y cuente
> con autorización. Nunca ejecute este comando sobre la
> base de datos anterior del proyecto.
pg_restore --clean --if-exists --no-owner --no-privileges -d "postgresql://usuario:contraseña@ep-xxxx.us-east-2.aws.neon.tech/tura_limpia?sslmode=require" tura_limpia_2026-12-10.dump
```

`--clean --if-exists` borra cada tabla antes de volver a crearla con los datos del respaldo. Después, abrir `https://tura-limpia.vercel.app/api/v1/salud` para confirmar que el backend sigue conectado.

Neon también guarda un historial de cambios de la base y permite volver a un momento anterior desde su panel; cuánto tiempo hacia atrás depende del plan. El respaldo con `pg_dump` es independiente de eso y no vence.

## 5. Respaldo de la base local

Es igual que con Neon, cambiando la cadena de conexión:

```
pg_dump "postgresql://USUARIO@localhost:5432/tura_limpia_remastered" -Fc --no-owner --no-privileges -f tura_limpia_remastered_local.dump
```

## 6. Comprobar que la restauración quedó bien

En `psql`, conectado a la base restaurada:

```
SELECT COUNT(*) FROM vehiculo;
SELECT COUNT(*) FROM "SequelizeMeta";
```

El primero debe dar la misma cantidad de vehículos que la base original y el segundo, **12** (las migraciones aplicadas). Después se puede levantar el backend con esa base y entrar al panel.

## Si no hay respaldo

La estructura siempre se puede recrear desde cero con las migraciones y los datos de prueba (`npm run migrate` y `npm run seed`, ver `Database/README.md`), pero así solo quedan los datos de prueba: lo que se haya registrado después se pierde. Por eso conviene sacar el respaldo antes de cada entrega.
