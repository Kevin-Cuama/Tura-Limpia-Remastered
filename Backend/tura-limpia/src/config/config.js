require('dotenv').config();

/**
 * Configuración que usa sequelize-cli para las migraciones y los seeders.
 *
 * - En local se usan DB_HOST, DB_PORT, DB_USER, DB_PASS y DB_NAME.
 * - En la nube basta con DATABASE_URL (Render, Railway y Neon la entregan).
 * - DB_SSL=true activa la conexión cifrada que piden las bases alojadas.
 */
const ssl =
  process.env.DB_SSL === 'true'
    ? { ssl: { require: true, rejectUnauthorized: false } }
    : {};

const conexion = process.env.DATABASE_URL
  ? { use_env_variable: 'DATABASE_URL' }
  : {
      username: process.env.DB_USER,
      password: process.env.DB_PASS,
      database: process.env.DB_NAME,
      host: process.env.DB_HOST,
      port: Number(process.env.DB_PORT ?? 5432),
    };

const entorno = { ...conexion, dialect: 'postgres', dialectOptions: ssl };

module.exports = {
  development: entorno,
  test: entorno,
  production: entorno,
};
