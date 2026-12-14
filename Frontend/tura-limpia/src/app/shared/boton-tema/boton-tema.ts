import { Component, inject } from '@angular/core';
import { TemaService } from '../tema.service';

/**
 * Botón para pasar de tema claro a oscuro y al revés.
 * Se usa en la barra superior del panel y en la pantalla de inicio de sesión.
 * Los dos usan el mismo TemaService, así que el tema elegido antes de entrar
 * se mantiene al iniciar sesión (y al cerrarla).
 */
@Component({
  selector: 'app-boton-tema',
  template: `
    <button type="button" (click)="tema.alternar()"
      [attr.aria-label]="tema.actual() === 'oscuro' ? 'Usar tema claro' : 'Usar tema oscuro'"
      [title]="tema.actual() === 'oscuro' ? 'Usar tema claro' : 'Usar tema oscuro'">
      @if (tema.actual() === 'oscuro') {
        <!-- Sol: pasar a claro -->
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"
            stroke-linecap="round" />
        </svg>
      } @else {
        <!-- Luna: pasar a oscuro -->
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
          <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z" stroke-linejoin="round" />
        </svg>
      }
    </button>
  `,
  styles: `
    :host {
      display: inline-flex;
    }

    button {
      width: 44px;
      height: 44px;
      display: grid;
      place-items: center;
      background: none;
      border: 1px solid var(--linea);
      border-radius: var(--radio-control);
      color: var(--tinta);
      cursor: pointer;

      &:hover {
        border-color: var(--tinta-3);
      }
    }

    svg {
      width: 22px;
      height: 22px;
    }
  `,
})
export class BotonTema {
  readonly tema = inject(TemaService);
}
