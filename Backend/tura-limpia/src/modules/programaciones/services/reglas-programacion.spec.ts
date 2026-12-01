import { describe, expect, it } from 'vitest';
import {
  buscarConflictos,
  estadoDelServicio,
  nombresDias,
  ocurreEnFecha,
  problemasDeDisponibilidad,
  type DatosDisponibilidad,
  type ProgramacionParaCruce,
} from './reglas-programacion.js';

const disponible: DatosDisponibilidad = {
  vehiculo: { placa: 'TLA101', activo: true, estadoOperativo: 'DISPONIBLE' },
  conductor: { nombreCompleto: 'Carlos Rentería', estado: 'ACTIVO', vencimientoLicencia: '2030-01-01' },
  ruta: { nombre: 'Ruta Centro', estado: 'ACTIVA', cantidadPuntos: 4 },
  fecha: '2026-12-01',
};

describe('RF-17: disponibilidad de los recursos', () => {
  it('sin problemas cuando todo está disponible', () => {
    expect(problemasDeDisponibilidad(disponible)).toEqual([]);
  });

  it('un vehículo en servicio sí se puede programar para otro horario', () => {
    const datos = { ...disponible, vehiculo: { ...disponible.vehiculo, estadoOperativo: 'EN_SERVICIO' } };
    expect(problemasDeDisponibilidad(datos)).toEqual([]);
  });

  it.each([
    [{ activo: false, estadoOperativo: 'FUERA_DE_SERVICIO' }, 'desactivado'],
    [{ activo: true, estadoOperativo: 'MANTENIMIENTO' }, 'mantenimiento'],
    [{ activo: true, estadoOperativo: 'FUERA_DE_SERVICIO' }, 'fuera de servicio'],
  ])('rechaza el vehículo %o', (vehiculo, texto) => {
    const problemas = problemasDeDisponibilidad({
      ...disponible,
      vehiculo: { ...disponible.vehiculo, ...vehiculo },
    });
    expect(problemas).toHaveLength(1);
    expect(problemas[0]).toContain(texto);
  });

  it('rechaza conductores inactivos', () => {
    const problemas = problemasDeDisponibilidad({
      ...disponible,
      conductor: { ...disponible.conductor, estado: 'INACTIVO' },
    });
    expect(problemas[0]).toContain('inactivo');
  });

  it('rechaza conductores con la licencia vencida en la fecha programada', () => {
    const problemas = problemasDeDisponibilidad({
      ...disponible,
      conductor: { ...disponible.conductor, vencimientoLicencia: '2026-11-30' },
    });
    expect(problemas[0]).toContain('vencida');
  });

  it('rechaza rutas suspendidas y rutas sin recorrido, y reporta todo junto', () => {
    const problemas = problemasDeDisponibilidad({
      ...disponible,
      ruta: { nombre: 'Ruta Continente', estado: 'SUSPENDIDA', cantidadPuntos: 1 },
    });
    expect(problemas).toEqual([
      'La ruta Ruta Continente está suspendida.',
      'La ruta Ruta Continente no tiene el recorrido trazado en el mapa.',
    ]);
  });
});

describe('RF-18: conflictos de asignación', () => {
  const existente: ProgramacionParaCruce = {
    id: 7,
    idVehiculo: 1,
    idConductor: 1,
    dias: ['LUNES', 'MIERCOLES', 'VIERNES'],
    turno: { horaInicio: '06:00:00', horaFin: '14:00:00' },
    ruta: { nombre: 'Ruta Centro' },
    vehiculo: { placa: 'TLA101' },
    conductor: { nombreCompleto: 'Carlos Rentería' },
  };

  it('detecta el mismo vehículo, el mismo día y horarios que se cruzan', () => {
    const conflictos = buscarConflictos(
      { idVehiculo: 1, idConductor: 2, dias: ['LUNES'], turno: { horaInicio: '10:00', horaFin: '12:00' } },
      [existente],
    );
    expect(conflictos).toHaveLength(1);
    expect(conflictos[0]).toMatchObject({ tipo: 'VEHICULO', idProgramacion: 7, dias: ['LUNES'] });
    expect(conflictos[0].descripcion).toBe(
      'El vehículo TLA101 ya está asignado a Ruta Centro los lunes de 06:00 – 14:00.',
    );
  });

  it('reporta vehículo y conductor por separado cuando ambos chocan', () => {
    const conflictos = buscarConflictos(
      { idVehiculo: 1, idConductor: 1, dias: ['MIERCOLES', 'VIERNES'], turno: { horaInicio: '06:00', horaFin: '14:00' } },
      [existente],
    );
    expect(conflictos.map((c) => c.tipo)).toEqual(['VEHICULO', 'CONDUCTOR']);
  });

  it('no hay conflicto si no comparten días', () => {
    expect(
      buscarConflictos(
        { idVehiculo: 1, idConductor: 1, dias: ['MARTES', 'JUEVES'], turno: { horaInicio: '06:00', horaFin: '14:00' } },
        [existente],
      ),
    ).toEqual([]);
  });

  it('no hay conflicto si el horario no se cruza', () => {
    expect(
      buscarConflictos(
        { idVehiculo: 1, idConductor: 1, dias: ['LUNES'], turno: { horaInicio: '14:00', horaFin: '22:00' } },
        [existente],
      ),
    ).toEqual([]);
  });

  it('al editar, la programación no choca consigo misma', () => {
    expect(
      buscarConflictos(
        { id: 7, idVehiculo: 1, idConductor: 1, dias: ['LUNES'], turno: { horaInicio: '06:00', horaFin: '14:00' } },
        [existente],
      ),
    ).toEqual([]);
  });
});

describe('RF-20: servicios del día', () => {
  const prog = { fecha: '2026-11-23', dias: ['LUNES', 'MIERCOLES'] as const };

  it('presta servicio los días indicados a partir de la fecha de inicio', () => {
    expect(ocurreEnFecha({ ...prog, dias: [...prog.dias] }, '2026-11-23')).toBe(true); // lunes
    expect(ocurreEnFecha({ ...prog, dias: [...prog.dias] }, '2026-11-25')).toBe(true); // miércoles
    expect(ocurreEnFecha({ ...prog, dias: [...prog.dias] }, '2026-11-24')).toBe(false); // martes
    expect(ocurreEnFecha({ ...prog, dias: [...prog.dias] }, '2026-11-16')).toBe(false); // antes de empezar
  });

  it('calcula el estado del servicio según la hora de Colombia', () => {
    const turno = { horaInicio: '06:00:00', horaFin: '14:00:00' };
    expect(estadoDelServicio('2026-11-24', turno, '2026-11-24', '05:59')).toBe('PROGRAMADO');
    expect(estadoDelServicio('2026-11-24', turno, '2026-11-24', '06:00')).toBe('EN_CURSO');
    expect(estadoDelServicio('2026-11-24', turno, '2026-11-24', '14:00')).toBe('FINALIZADO');
    expect(estadoDelServicio('2026-11-20', turno, '2026-11-24', '10:00')).toBe('FINALIZADO');
    expect(estadoDelServicio('2026-11-30', turno, '2026-11-24', '10:00')).toBe('PROGRAMADO');
  });

  it('escribe los días en orden y en español', () => {
    expect(nombresDias(['VIERNES', 'LUNES', 'MIERCOLES'])).toBe('lunes, miércoles y viernes');
    expect(nombresDias(['DOMINGO', 'SABADO'])).toBe('sábado y domingo');
  });
});
