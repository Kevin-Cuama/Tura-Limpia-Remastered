import { BadRequestException, ConflictException } from '@nestjs/common';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { MensajesError } from '../../../core/constants/mensajes-error.js';
import { ConductorRepository } from '../../conductores/repositories/conductor.repository.js';
import { RutaRepository } from '../../rutas/repositories/ruta.repository.js';
import { TurnoRepository } from '../../turnos/repositories/turno.repository.js';
import { VehiculoRepository } from '../../vehiculos/repositories/vehiculo.repository.js';
import { ProgramacionRepository } from '../repositories/programacion.repository.js';
import { ProgramacionService } from './programacion.service.js';

const conGet = <T extends object>(o: T) => ({ ...o, get: (k?: string) => (k ? (o as never)[k] : o) });

const ruta = conGet({ id: 1, nombre: 'Ruta Centro', estado: 'ACTIVA', tipoServicio: 'Barrido', cantidadPuntos: 4 });
const vehiculo = { id: 1, placa: 'TLA101', activo: true, estadoOperativo: 'DISPONIBLE' };
const conductor = conGet({
  id: 1, nombres: 'Carlos', apellidos: 'Rentería', estado: 'ACTIVO', vencimientoLicencia: '2100-12-31',
});
const turno = { id: 1, nombre: 'Mañana', horaInicio: '06:00:00', horaFin: '14:00:00' };

const datos = {
  idRuta: 1, idVehiculo: 1, idConductor: 1, idTurno: 1, fecha: '2099-01-05', dias: ['LUNES' as const],
};

describe('ProgramacionService (RF-15 a RF-18)', () => {
  const servicio = new ProgramacionService();

  beforeEach(() => {
    vi.spyOn(RutaRepository, 'buscarPorId').mockResolvedValue(ruta as never);
    vi.spyOn(VehiculoRepository, 'buscarPorId').mockResolvedValue(vehiculo as never);
    vi.spyOn(ConductorRepository, 'buscarPorId').mockResolvedValue(conductor as never);
    vi.spyOn(TurnoRepository, 'buscarPorId').mockResolvedValue(turno as never);
    vi.spyOn(ProgramacionRepository, 'activasDeRecursos').mockResolvedValue([]);
  });
  afterEach(() => vi.restoreAllMocks());

  it('no programa con fecha pasada', async () => {
    await expect(servicio.crear({ ...datos, fecha: '2020-01-01' })).rejects.toThrow(
      new BadRequestException(MensajesError.FECHA_PASADA),
    );
  });

  it('no permite repetir días', async () => {
    await expect(servicio.crear({ ...datos, dias: ['LUNES', 'LUNES'] })).rejects.toThrow(
      new BadRequestException(MensajesError.DIAS_DUPLICADOS),
    );
  });

  it('RF-17: rechaza un vehículo en mantenimiento con un mensaje claro', async () => {
    vi.spyOn(VehiculoRepository, 'buscarPorId').mockResolvedValue({
      ...vehiculo, estadoOperativo: 'MANTENIMIENTO',
    } as never);
    const error = await servicio.crear(datos).catch((e: BadRequestException) => e);
    expect(error).toBeInstanceOf(BadRequestException);
    expect((error as BadRequestException).getResponse()).toMatchObject({
      message: ['El vehículo TLA101 está en mantenimiento.'],
    });
  });

  it('RF-18: responde 409 con la lista de conflictos', async () => {
    vi.spyOn(ProgramacionRepository, 'activasDeRecursos').mockResolvedValue([
      {
        id: 9, idVehiculo: 1, idConductor: 5, dias: [{ diaSemana: 'LUNES' }], turno,
        ruta: { nombre: 'Ruta Isla' }, vehiculo, conductor: { nombres: 'Otro', apellidos: 'Conductor' },
      },
    ] as never);
    const error = await servicio.crear(datos).catch((e: ConflictException) => e);
    expect(error).toBeInstanceOf(ConflictException);
    const cuerpo = (error as ConflictException).getResponse() as { conflictos: { tipo: string }[] };
    expect(cuerpo.conflictos).toHaveLength(1);
    expect(cuerpo.conflictos[0].tipo).toBe('VEHICULO');
  });

  it('una programación cancelada no se puede editar ni reactivar', async () => {
    vi.spyOn(ProgramacionRepository, 'buscarPorId').mockResolvedValue({ id: 3, estado: 'CANCELADA' } as never);
    await expect(servicio.actualizar(3, { dias: ['MARTES'] })).rejects.toThrow(
      new ConflictException(MensajesError.PROGRAMACION_CANCELADA),
    );
    await expect(servicio.activar(3)).rejects.toThrow(ConflictException);
  });
});
