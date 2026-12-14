import { CanDeactivateFn } from '@angular/router';
import { inject } from '@angular/core';
import { ConfirmarService } from '../../shared/confirmar/confirmar.service';

/** Lo cumple cualquier formulario que quiera avisar antes de salir con cambios sin guardar. */
export interface ConCambiosSinGuardar {
  tieneCambiosSinGuardar(): boolean;
}

/**
 * Antes de salir de un formulario (menú, botón Cancelar, flecha "atrás"),
 * si hay cambios sin guardar pregunta si de verdad quiere salir.
 * Si guardó o no cambió nada, deja salir sin preguntar.
 */
export const cambiosSinGuardarGuard: CanDeactivateFn<ConCambiosSinGuardar> = (componente) => {
  if (!componente.tieneCambiosSinGuardar()) return true;
  return inject(ConfirmarService).preguntar({
    titulo: '¿Salir sin guardar?',
    mensaje: 'Hiciste cambios en este formulario que todavía no se han guardado. Si sales ahora, se pierden.',
    aceptar: 'Salir sin guardar',
    peligro: true,
  });
};
