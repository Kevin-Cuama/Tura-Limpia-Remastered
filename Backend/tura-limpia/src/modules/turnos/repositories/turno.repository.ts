import { Op, fn, col, where as condicion } from 'sequelize';
import { Turno } from '../models/turno.model.js';

/**
 * Consultas a la tabla turno. Los servicios no usan Sequelize directamente:
 * siempre pasan por aquí.
 */
export class TurnoRepository {
  /** Todos los turnos, del más temprano al más tarde. */
  static listar() {
    return Turno.findAll({ order: [['horaInicio', 'ASC']] });
  }

  /** Busca un turno por su id; devuelve null si no existe. */
  static buscarPorId(id: number) {
    return Turno.findByPk(id);
  }

  /**
   * Busca otro turno con el mismo nombre sin distinguir mayúsculas (compara
   * LOWER(nombre)), sin contar el turno excluirId.
   */
  static buscarPorNombre(nombre: string, excluirId?: number) {
    return Turno.findOne({
      where: {
        [Op.and]: [
          condicion(fn('lower', col('nombre')), nombre.toLowerCase()),
          ...(excluirId ? [{ id: { [Op.ne]: excluirId } }] : []),
        ],
      },
    });
  }

  /** Inserta un turno nuevo en la base de datos. */
  static crear(datos: Partial<Turno>) {
    return Turno.create(datos);
  }
}
