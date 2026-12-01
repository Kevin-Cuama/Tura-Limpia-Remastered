import { Component, computed, input, output } from '@angular/core';

/** Controles de "Anterior / Siguiente" debajo de cada tabla. */
@Component({
  selector: 'app-paginador',
  template: `
    @if (total() > 0) {
      <nav class="paginador" aria-label="Paginación">
        <span>{{ desde() }}–{{ hasta() }} de {{ total() }}</span>
        <div>
          <button type="button" class="boton boton--secundario boton--chico"
            [disabled]="pagina() <= 1" (click)="cambiar.emit(pagina() - 1)">Anterior</button>
          <span>Página {{ pagina() }} de {{ totalPaginas() }}</span>
          <button type="button" class="boton boton--secundario boton--chico"
            [disabled]="pagina() >= totalPaginas()" (click)="cambiar.emit(pagina() + 1)">Siguiente</button>
        </div>
      </nav>
    }
  `,
  styles: `
    .paginador {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 1rem;
      flex-wrap: wrap;
      font-size: var(--t-sm);
      color: var(--tinta-2);
    }
    div {
      display: flex;
      align-items: center;
      gap: 0.75rem;
    }
  `,
})
export class Paginador {
  readonly pagina = input.required<number>();
  readonly porPagina = input.required<number>();
  readonly total = input.required<number>();
  readonly totalPaginas = input.required<number>();
  readonly cambiar = output<number>();

  readonly desde = computed(() => (this.pagina() - 1) * this.porPagina() + 1);
  readonly hasta = computed(() => Math.min(this.pagina() * this.porPagina(), this.total()));
}
