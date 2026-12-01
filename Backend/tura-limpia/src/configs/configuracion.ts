import * as dotenv from 'dotenv';

dotenv.config();

export class Config {
  static readonly puerto = Number(process.env.PORT);
  static readonly puertoLocal = process.env.PUERTO_LOCAL;
  /**
   * URL completa de la base de datos (la entregan Render, Railway, Neon…).
   * Si existe, tiene prioridad sobre DB_HOST, DB_PORT, DB_USER, DB_PASS y DB_NAME.
   */
  static readonly dbUrl = process.env.DATABASE_URL;
  static readonly dbHost = process.env.DB_HOST;
  static readonly dbPuerto = Number(process.env.DB_PORT);
  static readonly dbUsuario = process.env.DB_USER;
  static readonly dbContrasenna = process.env.DB_PASS;
  static readonly dbBaseDatos = process.env.DB_NAME;
  /** true en bases alojadas en la nube, que exigen conexión cifrada (SSL). */
  static readonly dbSsl = process.env.DB_SSL === 'true';
  static readonly jwtSecret = process.env.JWT_SECRET;
  static readonly jwtExpiresIn = process.env.JWT_EXPIRES_IN ?? '8h';
  static readonly bcryptSaltos = Number(process.env.BCRYPT_SALTOS ?? 10);
  /** Direcciones del frontend separadas por coma. Vacío = se acepta cualquier origen. */
  static readonly corsOrigenes = (process.env.CORS_ORIGENES ?? '')
    .split(',')
    .map((origen) => origen.trim())
    .filter(Boolean);
}
