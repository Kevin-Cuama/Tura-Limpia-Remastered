import { HttpInterceptorFn } from '@angular/common/http';
import { computed, signal } from '@angular/core';
import { finalize } from 'rxjs';

/** Cuántas peticiones al servidor están en curso en este momento. */
const enCurso = signal(0);

/** true mientras haya al menos una petición sin responder. La barra superior lo usa para la línea de carga. */
export const cargando = computed(() => enCurso() > 0);

/**
 * Cuenta las peticiones al servidor: suma una al salir y resta una al terminar
 * (con respuesta, con error o cancelada). Así el panel sabe cuándo mostrar
 * el indicador de carga, útil cuando el servidor de Render está despertando.
 */
export const cargaInterceptor: HttpInterceptorFn = (req, next) => {
  enCurso.update((n) => n + 1);
  return next(req).pipe(finalize(() => enCurso.update((n) => Math.max(0, n - 1))));
};
