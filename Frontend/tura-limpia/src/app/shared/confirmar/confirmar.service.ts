import { Injectable, signal } from '@angular/core';

export interface PreguntaConfirmacion {
  titulo: string;
  mensaje: string;
  aceptar: string;
  peligro?: boolean;
}

/**
 * Ventana de confirmación propia (en lugar de window.confirm) para acciones
 * como desactivar, suspender o cancelar.
 *   if (await this.confirmar.preguntar({...})) { ... }
 */
@Injectable({ providedIn: 'root' })
export class ConfirmarService {
  readonly pregunta = signal<PreguntaConfirmacion | null>(null);
  private resolver: ((respuesta: boolean) => void) | null = null;

  preguntar(pregunta: PreguntaConfirmacion): Promise<boolean> {
    this.resolver?.(false);
    this.pregunta.set(pregunta);
    return new Promise((resolve) => (this.resolver = resolve));
  }

  responder(respuesta: boolean) {
    this.resolver?.(respuesta);
    this.resolver = null;
    this.pregunta.set(null);
  }
}
