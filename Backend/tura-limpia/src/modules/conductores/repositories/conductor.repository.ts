import { Op, WhereOptions } from 'sequelize';
import { limiteYDesplazamiento } from '../../../core/dtos/paginacion.dto.js';
import { ListarConductoresDto } from '../dtos/conductor.dto.js';
import { Conductor } from '../models/conductor.model.js';

export class ConductorRepository {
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

  static buscarPorId(id: number) {
    return Conductor.findByPk(id);
  }

  static buscarPorCampo(
    campo: 'numeroDocumento' | 'numeroLicencia',
    valor: string,
    excluirId?: number,
  ) {
    return Conductor.findOne({
      where: { [campo]: valor, ...(excluirId ? { id: { [Op.ne]: excluirId } } : {}) },
    });
  }

  static crear(datos: Partial<Conductor>) {
    return Conductor.create(datos);
  }
}
