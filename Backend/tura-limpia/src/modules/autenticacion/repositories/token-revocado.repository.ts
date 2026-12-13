import { Op } from 'sequelize';
import { TokenRevocado } from '../models/token-revocado.model.js';

/** Consultas a la tabla token_revocado: los tokens de las sesiones cerradas. */
export class TokenRevocadoRepository {
  /** Guarda el token cerrado y de paso borra los que ya vencieron. */
  static async revocar(jti: string, expiraEn: Date): Promise<void> {
    await TokenRevocado.destroy({
      where: { expiraEn: { [Op.lt]: new Date() } },
    });
    await TokenRevocado.findOrCreate({
      where: { jti },
      defaults: { jti, expiraEn },
    });
  }

  /**
   * true si el token con ese identificador ya se cerró. Lo consulta el guard
   * en cada petición protegida.
   */
  static async estaRevocado(jti: string): Promise<boolean> {
    return (await TokenRevocado.count({ where: { jti } })) > 0;
  }
}
