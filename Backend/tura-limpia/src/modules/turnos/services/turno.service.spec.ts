import { BadRequestException } from '@nestjs/common';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { MensajesError } from '../../../core/constants/mensajes-error.js';
import { TurnoRepository } from '../repositories/turno.repository.js';
import { TurnoService } from './turno.service.js';

describe('TurnoService (RF-14)', () => {
  const servicio = new TurnoService();
  afterEach(() => vi.restoreAllMocks());

  it('rechaza un turno que termina antes de empezar', async () => {
    await expect(
      servicio.crear({ nombre: 'Noche', horaInicio: '22:00', horaFin: '06:00' }),
    ).rejects.toThrow(new BadRequestException(MensajesError.HORARIO_INVALIDO));
  });

  it('rechaza un turno que empieza y termina a la misma hora', async () => {
    await expect(
      servicio.crear({ nombre: 'X', horaInicio: '08:00', horaFin: '08:00' }),
    ).rejects.toThrow(BadRequestException);
  });

  it('crea un turno válido y calcula su duración', async () => {
    vi.spyOn(TurnoRepository, 'buscarPorNombre').mockResolvedValue(null);
    vi.spyOn(TurnoRepository, 'crear').mockResolvedValue({
      id: 1, nombre: 'Mañana', horaInicio: '06:00:00', horaFin: '14:00:00',
    } as never);
    const turno = await servicio.crear({ nombre: 'Mañana', horaInicio: '06:00', horaFin: '14:00' });
    expect(turno).toEqual({ id: 1, nombre: 'Mañana', horaInicio: '06:00', horaFin: '14:00', duracionMinutos: 480 });
  });

  it('al editar valida el horario con las horas que ya tenía', async () => {
    vi.spyOn(TurnoRepository, 'buscarPorId').mockResolvedValue({
      id: 1, nombre: 'Mañana', horaInicio: '06:00:00', horaFin: '14:00:00', update: vi.fn(),
    } as never);
    // Solo cambia el inicio, pero queda después del fin que ya existía.
    await expect(servicio.actualizar(1, { horaInicio: '15:00' })).rejects.toThrow(
      new BadRequestException(MensajesError.HORARIO_INVALIDO),
    );
  });
});
