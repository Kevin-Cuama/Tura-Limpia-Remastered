import { TestBed } from '@angular/core/testing';
import { BotonTema } from './boton-tema';
import { TemaService } from '../tema.service';

describe('BotonTema', () => {
  beforeEach(() => {
    localStorage.removeItem('tura-limpia.tema');
    delete document.documentElement.dataset['tema'];
  });

  function crear() {
    const fixture = TestBed.createComponent(BotonTema);
    fixture.detectChanges();
    const boton = (fixture.nativeElement as HTMLElement).querySelector('button')!;
    return { fixture, boton };
  }

  it('alterna el tema, lo aplica en <html> y lo recuerda', () => {
    const { fixture, boton } = crear();
    const inicial = TestBed.inject(TemaService).actual();
    const esperado = inicial === 'oscuro' ? 'claro' : 'oscuro';

    boton.click();
    fixture.detectChanges();

    expect(document.documentElement.dataset['tema']).toBe(esperado);
    expect(localStorage.getItem('tura-limpia.tema')).toBe(esperado);
    expect(boton.getAttribute('aria-label')).toBe(
      esperado === 'oscuro' ? 'Usar tema claro' : 'Usar tema oscuro',
    );
  });

  it('comparte el tema entre el inicio de sesión y el panel', () => {
    const primero = crear();
    const segundo = crear();

    primero.boton.click();
    segundo.fixture.detectChanges();

    // Los dos botones usan el mismo servicio: el segundo ya muestra el tema elegido en el primero
    expect(segundo.boton.getAttribute('aria-label')).toBe(primero.boton.getAttribute('aria-label'));
  });
});
