import { Component, ElementRef, effect, inject, viewChild } from '@angular/core';
import { ConfirmarService } from './confirmar.service';

@Component({
  selector: 'app-confirmar',
  template: `
    <dialog #dialogo (close)="servicio.responder(false)" aria-labelledby="confirmar-titulo">
      @if (servicio.pregunta(); as p) {
        <h2 id="confirmar-titulo">{{ p.titulo }}</h2>
        <p>{{ p.mensaje }}</p>
        <div class="acciones-form">
          <button type="button" class="boton boton--secundario" (click)="servicio.responder(false)">
            Volver
          </button>
          <button type="button" class="boton" [class.boton--peligro]="p.peligro"
            [class.boton--principal]="!p.peligro" (click)="servicio.responder(true)">
            {{ p.aceptar }}
          </button>
        </div>
      }
    </dialog>
  `,
  styles: `
    dialog {
      width: min(440px, calc(100vw - 2rem));
      border: 0;
      border-radius: var(--radio-panel);
      padding: 1.5rem;
      color: var(--tinta);
      box-shadow: 0 20px 50px rgb(11 47 44 / 0.3);
    }
    dialog::backdrop {
      background: rgb(11 47 44 / 0.45);
    }
    h2 {
      font-size: var(--t-md);
      margin-bottom: 0.5rem;
    }
    p {
      color: var(--tinta-2);
      margin-bottom: 1rem;
    }
  `,
})
export class Confirmar {
  readonly servicio = inject(ConfirmarService);
  private readonly dialogo = viewChild.required<ElementRef<HTMLDialogElement>>('dialogo');

  constructor() {
    effect(() => {
      const d = this.dialogo().nativeElement;
      if (this.servicio.pregunta() && !d.open) d.showModal();
      if (!this.servicio.pregunta() && d.open) d.close();
    });
  }
}
