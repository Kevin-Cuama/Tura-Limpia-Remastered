import { HttpErrorResponse } from '@angular/common/http';
import { leerError } from './errores';

describe('leerError', () => {
  it('lista los mensajes de validación del backend (400)', () => {
    const e = new HttpErrorResponse({
      status: 400,
      error: { message: ['La placa debe tener 3 letras y 3 números, por ejemplo ABC123.', 'La marca es obligatoria.'] },
    });
    expect(leerError(e).mensajes).toHaveLength(2);
  });

  it('muestra el mensaje de un dato repetido (409)', () => {
    const e = new HttpErrorResponse({ status: 409, error: { message: 'Ya existe un vehículo con esa placa.' } });
    expect(leerError(e)).toEqual({ mensajes: ['Ya existe un vehículo con esa placa.'], estado: 409 });
  });

  it('explica cuando el servidor no responde', () => {
    expect(leerError(new HttpErrorResponse({ status: 0 })).mensajes[0]).toContain('No se pudo conectar');
  });
});
