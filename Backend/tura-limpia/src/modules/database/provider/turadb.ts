
import { Config } from '../../../configs/configuracion.js';
import { Sequelize } from 'sequelize-typescript';

import { Administrador } from '../../administrador/models/administrador.model.js';
import { TokenRevocado } from '../../autenticacion/models/token-revocado.model.js';
import { Vehiculo } from '../../vehiculos/models/vehiculo.model.js';
import { Conductor } from '../../conductores/models/conductor.model.js';
import { Barrio } from '../../barrios/models/barrio.model.js';
import { Ruta } from '../../rutas/models/ruta.model.js';
import { RutaBarrio } from '../../rutas/models/ruta-barrio.model.js';
import { PuntoRuta } from '../../rutas/models/punto-ruta.model.js';
import { Turno } from '../../turnos/models/turno.model.js';
import { Programacion } from '../../programaciones/models/programacion.model.js';
import { ProgramacionDia } from '../../programaciones/models/programacion-dia.model.js';

export const models = [
  Administrador,
  TokenRevocado,
  Vehiculo,
  Conductor,
  Barrio,
  Turno,
  Ruta,
  RutaBarrio,
  PuntoRuta,
  Programacion,
  ProgramacionDia,
];

export const TURADB = {
  provide: 'SEQUELIZE_CITAS',
  useFactory: async () => {
    const opcionesSSL = Config.dbSSL
      ? {
          ssl: {
            require: true,
            rejectUnauthorized: true,
          },
        }
      : {};

const opcionesSequelize = {
  dialect: 'postgres' as const,
  dialectOptions: opcionesSSL,
  timezone: 'America/Bogota',
};

const sequelize = Config.dbUrl
  ? new Sequelize(Config.dbUrl, opcionesSequelize)
  : new Sequelize({
      ...opcionesSequelize,
      host: Config.dbHost,
      port: Config.dbPuerto,
      username: Config.dbUsuario,
      password: Config.dbContrasenna,
      database: Config.dbBaseDatos,
    });


    sequelize.addModels(models);

    // Verificar la conexión real con PostgreSQL
    try {
      await sequelize.authenticate();

      console.log('Conexión exitosa con PostgreSQL');
      console.log(
        'Modo de conexión:',
        Config.dbUrl ? 'DATABASE_URL' : 'Variables locales',
      );
    } catch (error) {
      console.error('Error al conectar con PostgreSQL:', error);
      throw error;
    }

    return sequelize;
  },
};
