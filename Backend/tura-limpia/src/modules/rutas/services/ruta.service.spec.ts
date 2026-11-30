import { BadRequestException } from '@nestjs/common';
import { describe, expect, it } from 'vitest';
import { MensajesError } from '../../../core/constants/mensajes-error.js';
import { validarRecorrido } from './ruta.service.js';

describe('Recorrido de la ruta (RF-12)', () => {
  const muelle = { latitud: 3.8871, longitud: -77.059 };
  const parque = { latitud: 3.8833, longitud: -77.0667 };

  it('acepta un recorrido con inicio y final en Buenaventura', () => {
    expect(() => validarRecorrido([parque, muelle])).not.toThrow();
  });

  it('exige al menos dos puntos', () => {
    expect(() => validarRecorrido([parque])).toThrow(
      new BadRequestException(MensajesError.RECORRIDO_MINIMO),
    );
  });

  it('rechaza puntos fuera de Buenaventura (por ejemplo, Bogotá)', () => {
    expect(() => validarRecorrido([parque, { latitud: 4.711, longitud: -74.072 }])).toThrow(
      new BadRequestException(MensajesError.PUNTO_FUERA_DE_BUENAVENTURA),
    );
  });
});
