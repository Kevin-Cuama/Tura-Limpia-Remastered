import { Op, WhereOptions, fn, col, where as condicion, literal } from 'sequelize';
import { PaginacionDto, limiteYDesplazamiento } from '../../../core/dtos/paginacion.dto.js';
import { Barrio } from '../models/barrio.model.js';

/** Número de rutas de cada barrio, calculado en la misma consulta. */
const CANTIDAD_RUTAS = literal(
  '(SELECT COUNT(*)::int FROM ruta_barrio rb WHERE rb.id_barrio = "Barrio"."id_barrio")',
);

export class BarrioRepository {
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

  static buscarPorId(id: number) {
    return Barrio.findByPk(id, { attributes: { include: [[CANTIDAD_RUTAS, 'cantidadRutas']] } });
  }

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

  static crear(datos: Partial<Barrio>) {
    return Barrio.create(datos);
  }
}
