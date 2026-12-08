import { HttpErrorResponse } from '@angular/common/http';
import { Conflicto } from '../core/models/api.models';
import { AuthService } from '../core/services/auth.service';

export interface ErrorPantalla {
  /** Mensajes para mostrar en una lista (validaciones, disponibilidad RF-17). */
  mensajes: string[];
  /** Solo cuando el backend responde 409 con cruces de horario (RF-18). */
  conflictos: Conflicto[];
  estado: number;
}

/**
 * Convierte cualquier error del backend en algo fácil de mostrar.
 * - 400 de validación: lista de mensajes.
 * - 400 de disponibilidad (RF-17): lista de motivos.
 * - 409 de conflictos (RF-18): mensaje + lista de conflictos.
 */
export function leerError(error: unknown): ErrorPantalla {
  if (error instanceof HttpErrorResponse && error.status > 0) {
    const cuerpo = error.error as { message?: string | string[]; conflictos?: Conflicto[] } | null;
    const mensaje = cuerpo?.message;
    const mensajes = Array.isArray(mensaje)
      ? mensaje
      : [typeof mensaje === 'string' && mensaje ? mensaje : AuthService.mensajeDeError(error)];
    return { mensajes, conflictos: cuerpo?.conflictos ?? [], estado: error.status };
  }
  return { mensajes: [AuthService.mensajeDeError(error)], conflictos: [], estado: 0 };
}
