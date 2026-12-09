import { Op, WhereOptions } from 'sequelize';
import { limiteYDesplazamiento } from '../../../core/dtos/paginacion.dto.js';
import { ListarConductoresDto } from '../dtos/conductor.dto.js';
import { Conductor } from '../models/conductor.model.js';

/**
 * Consultas a la tabla conductor. Los servicios no usan Sequelize directamente:
 * siempre pasan por aquí.
 */
export class ConductorRepository {
  /**
   * Lista con búsqueda por nombres, apellidos, documento o licencia (sin
   * distinguir mayúsculas), filtro por estado, orden alfabético y paginación.
   */
  static listar(filtros: ListarConductoresDto) {
    const where: WhereOptions = {};
    if (filtros.buscar) {
      const texto = `%${filtros.buscar.trim()}%`;
      Object.assign(where, {
        [Op.or]: [
          { nombres: { [Op.iLike]: texto } },
          { apellidos: { [Op.iLike]: texto } },
          { numeroDocumento: { [Op.iLike]: texto } },
          { numeroLicencia: { [Op.iLike]: texto } },
        ],
      });
    }
    if (filtros.estado) Object.assign(where, { estado: filtros.estado });

    return Conductor.findAndCountAll({
      where,
      order: [
        ['nombres', 'ASC'],
        ['apellidos', 'ASC'],
      ],
      ...limiteYDesplazamiento(filtros),
    });
  }

  /** Busca un conductor por su id; devuelve null si no existe. */
  static buscarPorId(id: number) {
    return Conductor.findByPk(id);
  }

  /**
   * Busca otro conductor con el mismo documento o la misma licencia, sin contar
   * el conductor excluirId (el que se está editando).
   */
  static buscarPorCampo(
    campo: 'numeroDocumento' | 'numeroLicencia',
    valor: string,
    excluirId?: number,
  ) {
    return Conductor.findOne({
      where: { [campo]: valor, ...(excluirId ? { id: { [Op.ne]: excluirId } } : {}) },
    });
  }

  /** Inserta un conductor nuevo en la base de datos. */
  static crear(datos: Partial<Conductor>) {
    return Conductor.create(datos);
  }
}
