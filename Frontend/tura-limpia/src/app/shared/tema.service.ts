import { Injectable, signal } from '@angular/core';

export type Tema = 'claro' | 'oscuro';

const CLAVE = 'tura-limpia.tema';

/**
 * Tema de colores del panel (claro u oscuro).
 * - Si el usuario nunca lo ha cambiado, se sigue el tema del sistema.
 * - Si lo cambia con el botón, se guarda en el navegador y se recuerda al volver.
 * El tema se aplica con el atributo data-tema de <html>; los colores están en styles.scss.
 */
@Injectable({ providedIn: 'root' })
export class TemaService {
  /** Tema que se ve en pantalla en este momento. */
  readonly actual = signal<Tema>('claro');

  constructor() {
    const guardado = leerGuardado();
    if (guardado) {
      this.aplicar(guardado);
    } else {
      this.actual.set(sistemaEnOscuro() ? 'oscuro' : 'claro');
    }
  }

  /** Pasa de claro a oscuro o al revés, y lo recuerda. */
  alternar(): void {
    const nuevo: Tema = this.actual() === 'oscuro' ? 'claro' : 'oscuro';
    this.aplicar(nuevo);
    try {
      localStorage.setItem(CLAVE, nuevo);
    } catch {
      // Navegación privada o almacenamiento bloqueado: el cambio vale solo para esta visita
    }
  }

  private aplicar(tema: Tema): void {
    this.actual.set(tema);
    document.documentElement.dataset['tema'] = tema;
  }
}

function leerGuardado(): Tema | null {
  try {
    const valor = localStorage.getItem(CLAVE);
    return valor === 'claro' || valor === 'oscuro' ? valor : null;
  } catch {
    return null;
  }
}

function sistemaEnOscuro(): boolean {
  return typeof matchMedia === 'function' && matchMedia('(prefers-color-scheme: dark)').matches;
}
