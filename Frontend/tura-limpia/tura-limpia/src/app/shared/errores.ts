import { HttpErrorResponse } from '@angular/common/http';
import { AuthService } from '../core/services/auth.service';

export interface ErrorPantalla {
  /** Mensajes para mostrar en una lista (por ejemplo, las validaciones de un formulario). */
  mensajes: string[];
  estado: number;
}

/**
 * Convierte cualquier error del backend en algo fácil de mostrar.
 * - 400 de validación: lista de mensajes ("La placa debe tener…", "La marca es obligatoria.").
 * - 404 / 409: el mensaje del backend ("Ya existe un vehículo con esa placa.").
 */
export function leerError(error: unknown): ErrorPantalla {
  if (error instanceof HttpErrorResponse && error.status > 0) {
    const cuerpo = error.error as { message?: string | string[] } | null;
    const mensaje = cuerpo?.message;
    const mensajes = Array.isArray(mensaje)
      ? mensaje
      : [typeof mensaje === 'string' && mensaje ? mensaje : AuthService.mensajeDeError(error)];
    return { mensajes, estado: error.status };
  }
  return { mensajes: [AuthService.mensajeDeError(error)], estado: 0 };
}
