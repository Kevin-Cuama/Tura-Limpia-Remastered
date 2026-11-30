import { Injectable, signal } from '@angular/core';

export interface Aviso {
  id: number;
  texto: string;
  tipo: 'exito' | 'error';
}

/** Mensajes cortos que aparecen abajo a la derecha: "Vehículo guardado". */
@Injectable({ providedIn: 'root' })
export class AvisosService {
  private siguiente = 1;
  readonly avisos = signal<Aviso[]>([]);

  exito(texto: string) {
    this.mostrar(texto, 'exito');
  }

  error(texto: string) {
    this.mostrar(texto, 'error');
  }

  cerrar(id: number) {
    this.avisos.update((lista) => lista.filter((a) => a.id !== id));
  }

  private mostrar(texto: string, tipo: Aviso['tipo']) {
    const id = this.siguiente++;
    this.avisos.update((lista) => [...lista, { id, texto, tipo }]);
    setTimeout(() => this.cerrar(id), tipo === 'error' ? 7000 : 4000);
  }
}
