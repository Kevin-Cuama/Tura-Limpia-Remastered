import { ArgumentsHost, NotFoundException } from '@nestjs/common';
import { describe, expect, it, vi } from 'vitest';
import { RutaNoEncontradaFilter } from './ruta-no-encontrada.filter.js';

/** Simula la petición y la respuesta de Express que recibe el filtro. */
function simularHttp(method: string, originalUrl: string) {
  const respuesta = { status: vi.fn(), json: vi.fn() };
  respuesta.status.mockReturnValue(respuesta);
  const host = {
    switchToHttp: () => ({
      getRequest: () => ({ method, originalUrl }),
      getResponse: () => respuesta,
    }),
  } as unknown as ArgumentsHost;
  return { host, respuesta };
}

describe('RutaNoEncontradaFilter', () => {
  const filtro = new RutaNoEncontradaFilter();

  it('explica en español que la dirección pedida no existe', () => {
    const { host, respuesta } = simularHttp('GET', '/api/v1/no-existe');
    filtro.catch(new NotFoundException('Cannot GET /api/v1/no-existe'), host);
    expect(respuesta.status).toHaveBeenCalledWith(404);
    expect(respuesta.json).toHaveBeenCalledWith({
      statusCode: 404,
      error: 'Not Found',
      message:
        'La dirección GET /api/v1/no-existe no existe en la API. Las direcciones válidas están en /api/docs.',
    });
  });

  it('deja igual los 404 que ya vienen en español desde los servicios', () => {
    const { host, respuesta } = simularHttp('GET', '/api/v1/vehiculos/999');
    filtro.catch(new NotFoundException('El vehículo no existe.'), host);
    expect(respuesta.status).toHaveBeenCalledWith(404);
    expect(respuesta.json).toHaveBeenCalledWith({
      statusCode: 404,
      error: 'Not Found',
      message: 'El vehículo no existe.',
    });
  });
});
