import { Injectable } from '@nestjs/common';
import {
  diaDeLaSemana,
  horaCorta,
  horaEnColombia,
  hoyEnColombia,
} from '../../../core/utils/fechas.util.js';
import { Conductor } from '../../conductores/models/conductor.model.js';
import { ProgramacionRepository } from '../../programaciones/repositories/programacion.repository.js';
import { diasDe, nombreCompleto } from '../../programaciones/services/programacion.service.js';
import {
  estadoDelServicio,
  problemasDeDisponibilidad,
} from '../../programaciones/services/reglas-programacion.js';
import { Ruta } from '../../rutas/models/ruta.model.js';
import { Vehiculo } from '../../vehiculos/models/vehiculo.model.js';
import {
  IndicadoresDashboard,
  RespuestaServiciosDelDia,
  ServiciosDelDiaDto,
} from '../dtos/dashboard.dto.js';

/**
 * Indicadores del dashboard (RF-19) y servicios del día (RF-20).
 * Todo se calcula en cada petición con los datos reales de la base:
 * nada está escrito a mano.
 */
@Injectable()
export class DashboardService {
  /**
   * Calcula los indicadores del panel.
   * Hace las ocho consultas al mismo tiempo (Promise.all) para responder rápido:
   * vehículos agrupados por estado, conductores, rutas, rutas con programación,
   * programaciones activas y servicios de hoy. Los inactivos y las suspendidas
   * se obtienen por diferencia con el total.
   */
  async indicadores(): Promise<IndicadoresDashboard> {
    const hoy = hoyEnColombia();
    const [
      vehiculosPorEstado,
      totalConductores,
      conductoresActivos,
      totalRutas,
      rutasActivas,
      rutasProgramadas,
      programacionesActivas,
      serviciosHoy,
    ] = await Promise.all([
      Vehiculo.count({ group: ['estadoOperativo'] }),
      Conductor.count(),
      Conductor.count({ where: { estado: 'ACTIVO' } }),
      Ruta.count(),
      Ruta.count({ where: { estado: 'ACTIVA' } }),
      ProgramacionRepository.contarRutasProgramadas(),
      ProgramacionRepository.contarActivas(),
      ProgramacionRepository.contarDelDia(hoy),
    ]);

    // Cuántos vehículos hay en un estado; 0 si ninguno. PostgreSQL devuelve
    // los conteos agrupados como texto, por eso se convierten con Number().
    const porEstado = (estado: string) =>
      Number(
        (vehiculosPorEstado as unknown as { estadoOperativo: string; count: number }[]).find(
          (fila) => fila.estadoOperativo === estado,
        )?.count ?? 0,
      );
    const vehiculos = {
      disponibles: porEstado('DISPONIBLE'),
      enServicio: porEstado('EN_SERVICIO'),
      mantenimiento: porEstado('MANTENIMIENTO'),
      fueraDeServicio: porEstado('FUERA_DE_SERVICIO'),
    };

    return {
      vehiculos: {
        total:
          vehiculos.disponibles +
          vehiculos.enServicio +
          vehiculos.mantenimiento +
          vehiculos.fueraDeServicio,
        ...vehiculos,
      },
      conductores: {
        total: totalConductores,
        activos: conductoresActivos,
        inactivos: totalConductores - conductoresActivos,
      },
      rutas: {
        total: totalRutas,
        activas: rutasActivas,
        suspendidas: totalRutas - rutasActivas,
        programadas: rutasProgramadas,
      },
      programaciones: { activas: programacionesActivas, serviciosHoy },
      generadoEn: new Date().toISOString(),
    };
  }

  /**
   * Arma la tabla de servicios de un día.
   * Busca las programaciones activas que prestan servicio esa fecha (según sus
   * días y su fecha de inicio), y a cada una le calcula el estado del servicio
   * según la hora de Colombia (programado, en curso o finalizado) y las
   * advertencias si algo cambió después de programar.
   */
  async serviciosDelDia(filtros: ServiciosDelDiaDto): Promise<RespuestaServiciosDelDia> {
    const hoy = hoyEnColombia();
    const fecha = filtros.fecha ?? hoy;
    const horaActual = horaEnColombia();

    const programaciones = await ProgramacionRepository.delDia({ ...filtros, fecha });
    const servicios = programaciones.map((p) => {
      const turno = {
        id: p.turno.id,
        nombre: p.turno.nombre,
        horaInicio: horaCorta(p.turno.horaInicio),
        horaFin: horaCorta(p.turno.horaFin),
      };
      return {
        idProgramacion: p.id,
        ruta: { id: p.ruta.id, nombre: p.ruta.nombre, tipoServicio: p.ruta.tipoServicio },
        conductor: { id: p.conductor.id, nombreCompleto: nombreCompleto(p.conductor) },
        vehiculo: { id: p.vehiculo.id, placa: p.vehiculo.placa },
        turno,
        dias: diasDe(p),
        estado: estadoDelServicio(fecha, turno, hoy, horaActual),
        // Lo que cambió después de programar (vehículo en taller, ruta suspendida…).
        advertencias: problemasDeDisponibilidad({
          vehiculo: p.vehiculo,
          conductor: { ...p.conductor.get(), nombreCompleto: nombreCompleto(p.conductor) },
          ruta: {
            nombre: p.ruta.nombre,
            estado: p.ruta.estado,
            cantidadPuntos: Number(p.ruta.get('cantidadPuntos')),
          },
          fecha,
        }),
      };
    });

    return { fecha, diaSemana: diaDeLaSemana(fecha), total: servicios.length, servicios };
  }
}
