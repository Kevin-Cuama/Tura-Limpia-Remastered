import { afterEach, describe, expect, it, vi } from 'vitest';
import { Conductor } from '../../conductores/models/conductor.model.js';
import { ProgramacionRepository } from '../../programaciones/repositories/programacion.repository.js';
import { Ruta } from '../../rutas/models/ruta.model.js';
import { Vehiculo } from '../../vehiculos/models/vehiculo.model.js';
import { DashboardService } from './dashboard.service.js';

/**
 * Simula los conteos que hace el dashboard en la base de datos.
 * `vehiculos` es lo que devuelve Vehiculo.count agrupado por estado operativo.
 */
function simularConteos({
  vehiculos = [] as { estadoOperativo: string; count: number | string }[],
  conductores = 0,
  conductoresActivos = 0,
  rutas = 0,
  rutasActivas = 0,
  rutasProgramadas = 0,
  programacionesActivas = 0,
  serviciosHoy = 0,
} = {}) {
  vi.spyOn(Vehiculo, 'count').mockResolvedValue(vehiculos as never);
  vi.spyOn(Conductor, 'count').mockImplementation((async (opciones?: {
    where?: object;
  }) => (opciones?.where ? conductoresActivos : conductores)) as never);
  vi.spyOn(Ruta, 'count').mockImplementation((async (opciones?: {
    where?: object;
  }) => (opciones?.where ? rutasActivas : rutas)) as never);
  vi.spyOn(ProgramacionRepository, 'contarRutasProgramadas').mockResolvedValue(
    rutasProgramadas,
  );
  vi.spyOn(ProgramacionRepository, 'contarActivas').mockResolvedValue(
    programacionesActivas,
  );
  vi.spyOn(ProgramacionRepository, 'contarDelDia').mockResolvedValue(
    serviciosHoy,
  );
}

describe('DashboardService: indicadores (RF-19)', () => {
  const servicio = new DashboardService();
  afterEach(() => vi.restoreAllMocks());

  it('cuenta los vehículos por estado operativo y suma el total', async () => {
    simularConteos({
      vehiculos: [
        { estadoOperativo: 'DISPONIBLE', count: 2 },
        { estadoOperativo: 'EN_SERVICIO', count: 1 },
        { estadoOperativo: 'MANTENIMIENTO', count: 1 },
        { estadoOperativo: 'FUERA_DE_SERVICIO', count: 1 },
      ],
    });
    const { vehiculos } = await servicio.indicadores();
    expect(vehiculos).toEqual({
      total: 5,
      disponibles: 2,
      enServicio: 1,
      mantenimiento: 1,
      fueraDeServicio: 1,
    });
  });

  it('pone en cero los estados que no tienen vehículos', async () => {
    simularConteos({
      vehiculos: [{ estadoOperativo: 'DISPONIBLE', count: 3 }],
    });
    const { vehiculos } = await servicio.indicadores();
    expect(vehiculos).toEqual({
      total: 3,
      disponibles: 3,
      enServicio: 0,
      mantenimiento: 0,
      fueraDeServicio: 0,
    });
  });

  it('convierte a número los conteos que PostgreSQL devuelve como texto', async () => {
    simularConteos({
      vehiculos: [{ estadoOperativo: 'MANTENIMIENTO', count: '4' }],
    });
    const { vehiculos } = await servicio.indicadores();
    expect(vehiculos.mantenimiento).toBe(4);
    expect(vehiculos.total).toBe(4);
  });

  it('calcula los conductores inactivos y las rutas suspendidas por diferencia', async () => {
    simularConteos({
      conductores: 5,
      conductoresActivos: 4,
      rutas: 3,
      rutasActivas: 2,
      rutasProgramadas: 2,
    });
    const { conductores, rutas } = await servicio.indicadores();
    expect(conductores).toEqual({ total: 5, activos: 4, inactivos: 1 });
    expect(rutas).toEqual({
      total: 3,
      activas: 2,
      suspendidas: 1,
      programadas: 2,
    });
  });

  it('incluye las programaciones activas, los servicios de hoy y la hora del cálculo', async () => {
    simularConteos({ programacionesActivas: 2, serviciosHoy: 1 });
    const resultado = await servicio.indicadores();
    expect(resultado.programaciones).toEqual({ activas: 2, serviciosHoy: 1 });
    expect(Number.isNaN(Date.parse(resultado.generadoEn))).toBe(false);
  });

  it('con la base vacía, todos los indicadores quedan en cero', async () => {
    simularConteos();
    const resultado = await servicio.indicadores();
    expect(resultado.vehiculos.total).toBe(0);
    expect(resultado.conductores).toEqual({
      total: 0,
      activos: 0,
      inactivos: 0,
    });
    expect(resultado.rutas).toEqual({
      total: 0,
      activas: 0,
      suspendidas: 0,
      programadas: 0,
    });
  });
});
