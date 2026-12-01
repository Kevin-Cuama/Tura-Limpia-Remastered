import { Component, inject } from '@angular/core';
import { AvisosService } from './avisos.service';

@Component({
  selector: 'app-avisos',
  template: `
    <div class="avisos" role="status" aria-live="polite">
      @for (aviso of servicio.avisos(); track aviso.id) {
        <div class="avisos__item" [class.avisos__item--error]="aviso.tipo === 'error'">
          <span>{{ aviso.texto }}</span>
          <button type="button" (click)="servicio.cerrar(aviso.id)" aria-label="Cerrar aviso">×</button>
        </div>
      }
    </div>
  `,
  styles: `
    .avisos {
      position: fixed;
      right: 1.25rem;
      bottom: 1.25rem;
      z-index: 1000;
      display: grid;
      gap: 0.5rem;
      max-width: min(380px, calc(100vw - 2.5rem));
    }
    .avisos__item {
      display: flex;
      align-items: center;
      gap: 0.75rem;
      padding: 0.75rem 0.75rem 0.75rem 1rem;
      border-radius: var(--radio-control);
      background: var(--mangle-900);
      color: #fff;
      box-shadow: 0 8px 24px rgb(11 47 44 / 0.25);
      font-weight: 500;
      animation: entrar 160ms ease-out;
    }
    .avisos__item--error {
      background: var(--texto-error);
    }
    span {
      flex: 1;
    }
    button {
      width: 28px;
      height: 28px;
      border: 0;
      border-radius: 6px;
      background: rgb(255 255 255 / 0.12);
      color: inherit;
      font-size: 1.1rem;
      cursor: pointer;
    }
    @keyframes entrar {
      from { opacity: 0; translate: 0 8px; }
    }
  `,
})
export class Avisos {
  readonly servicio = inject(AvisosService);
}
