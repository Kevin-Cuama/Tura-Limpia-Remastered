
require('dotenv').config();

const usarSSL = process.env.DB_SSL === 'true';

const configuracionLocal = {
  username: process.env.DB_USER,
  password: process.env.DB_PASS,
  database: process.env.DB_NAME,
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT ?? 5432),
  dialect: 'postgres',
};

// Si existe DATABASE_URL, se utiliza la conexión en la nube.
// De lo contrario, se conserva la configuración local.
const configuracionDB = process.env.DATABASE_URL
  ? {
      use_env_variable: 'DATABASE_URL',
      dialect: 'postgres',
    }
  : configuracionLocal;

// Activar SSL únicamente cuando DB_SSL=true.
if (usarSSL) {
  configuracionDB.dialectOptions = {
    ssl: {
      require: true,
      rejectUnauthorized: true,
    },
  };
}

module.exports = {
  development: { ...configuracionDB },
  test: { ...configuracionDB },
  production: { ...configuracionDB },
};
