import { Op, WhereOptions, fn, col, where as condicion, literal } from 'sequelize';
import { PaginacionDto, limiteYDesplazamiento } from '../../../core/dtos/paginacion.dto.js';
import { Barrio } from '../models/barrio.model.js';

/** Número de rutas de cada barrio, calculado en la misma consulta. */
const CANTIDAD_RUTAS = literal(
  '(SELECT COUNT(*)::int FROM ruta_barrio rb WHERE rb.id_barrio = "Barrio"."id_barrio")',
);

/**
 * Consultas a la tabla barrio. Los servicios no usan Sequelize directamente:
 * siempre pasan por aquí.
 */
export class BarrioRepository {
  /**
   * Lista con búsqueda por nombre (sin distinguir mayúsculas), la cantidad de
   * rutas de cada barrio, orden alfabético y paginación.
   */
  static listar(filtros: PaginacionDto) {
    const where: WhereOptions = filtros.buscar
      ? { nombre: { [Op.iLike]: `%${filtros.buscar.trim()}%` } }
      : {};
    return Barrio.findAndCountAll({
      where,
      attributes: { include: [[CANTIDAD_RUTAS, 'cantidadRutas']] },
      order: [['nombre', 'ASC']],
      ...limiteYDesplazamiento(filtros),
    });
  }

  /** Busca un barrio por su id, con su cantidad de rutas; null si no existe. */
  static buscarPorId(id: number) {
    return Barrio.findByPk(id, { attributes: { include: [[CANTIDAD_RUTAS, 'cantidadRutas']] } });
  }

  /** Trae varios barrios a la vez. Lo usan las rutas para asignar sus barrios. */
  static buscarVarios(ids: number[]) {
    return Barrio.findAll({ where: { id: ids } });
  }

  /** El nombre es único sin importar mayúsculas (índice LOWER(nombre)). */
  static buscarPorNombre(nombre: string, excluirId?: number) {
    return Barrio.findOne({
      where: {
        [Op.and]: [
          condicion(fn('lower', col('nombre')), nombre.toLowerCase()),
          ...(excluirId ? [{ id: { [Op.ne]: excluirId } }] : []),
        ],
      },
    });
  }

  /** Inserta un barrio nuevo en la base de datos. */
  static crear(datos: Partial<Barrio>) {
    return Barrio.create(datos);
  }
}
