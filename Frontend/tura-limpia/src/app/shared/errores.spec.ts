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

  it('separa los conflictos de horario (409, RF-18)', () => {
    const conflicto = {
      tipo: 'VEHICULO', idProgramacion: 1, ruta: 'Ruta Centro', dias: ['LUNES'], horario: '06:00 – 14:00',
      descripcion: 'El vehículo TLA101 ya está asignado a Ruta Centro los lunes de 06:00 – 14:00.',
    };
    const e = new HttpErrorResponse({
      status: 409,
      error: { message: 'El conductor o el vehículo ya tienen otra programación…', conflictos: [conflicto] },
    });
    const r = leerError(e);
    expect(r.estado).toBe(409);
    expect(r.conflictos[0].descripcion).toContain('TLA101');
  });

  it('explica cuando el servidor no responde', () => {
    expect(leerError(new HttpErrorResponse({ status: 0 })).mensajes[0]).toContain('No se pudo conectar');
  });
});
