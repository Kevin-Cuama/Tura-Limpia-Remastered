import { Op, fn, col, where as condicion } from 'sequelize';
import { Turno } from '../models/turno.model.js';

export class TurnoRepository {
  static listar() {
    return Turno.findAll({ order: [['horaInicio', 'ASC']] });
  }

  static buscarPorId(id: number) {
    return Turno.findByPk(id);
  }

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

  static crear(datos: Partial<Turno>) {
    return Turno.create(datos);
  }
}
