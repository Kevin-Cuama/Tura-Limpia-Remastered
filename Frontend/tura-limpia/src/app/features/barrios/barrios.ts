import { Component, OnInit, inject, signal } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Barrio, ResultadoPaginado } from '../../core/models/api.models';
import { BarriosApi } from '../../core/services/api.service';
import { AvisosService } from '../../shared/avisos/avisos.service';
import { leerError } from '../../shared/errores';
import { Paginador } from '../../shared/paginador/paginador';

/** RF-09: registrar, listar y editar barrios o sectores (en una sola pantalla). */
@Component({
  selector: 'app-barrios',
  imports: [ReactiveFormsModule, Paginador],
  templateUrl: './barrios.html',
})
export class Barrios implements OnInit {
  private readonly api = inject(BarriosApi);
  private readonly avisos = inject(AvisosService);

  readonly buscar = signal('');
  readonly pagina = signal(1);
  readonly resultado = signal<ResultadoPaginado<Barrio> | null>(null);
  readonly cargando = signal(false);
  readonly editando = signal<Barrio | null>(null);
  readonly guardando = signal(false);
  readonly errores = signal<string[]>([]);
  private espera?: ReturnType<typeof setTimeout>;

  readonly formulario = inject(NonNullableFormBuilder).group({
    nombre: ['', [Validators.required, Validators.maxLength(100)]],
    descripcion: ['', Validators.maxLength(255)],
  });

  ngOnInit() {
    this.cargar();
  }

  cargar() {
    this.cargando.set(true);
    this.api.listar({ paginaActual: this.pagina(), paginasRegistro: 10, buscar: this.buscar() }).subscribe({
      next: (r) => {
        this.resultado.set(r);
        this.cargando.set(false);
      },
      error: (e) => {
        this.avisos.error(leerError(e).mensajes.join(' '));
        this.cargando.set(false);
      },
    });
  }

  escribir(texto: string) {
    this.buscar.set(texto);
    clearTimeout(this.espera);
    this.espera = setTimeout(() => {
      this.pagina.set(1);
      this.cargar();
    }, 300);
  }

  irAPagina(p: number) {
    this.pagina.set(p);
    this.cargar();
  }

  editar(b: Barrio) {
    this.editando.set(b);
    this.errores.set([]);
    this.formulario.setValue({ nombre: b.nombre, descripcion: b.descripcion ?? '' });
    document.getElementById('nombre-barrio')?.focus();
  }

  nuevo() {
    this.editando.set(null);
    this.errores.set([]);
    this.formulario.reset();
  }

  invalido(campo: 'nombre' | 'descripcion') {
    const c = this.formulario.controls[campo];
    return c.invalid && (c.touched || c.dirty);
  }

  guardar() {
    if (this.formulario.invalid) {
      this.formulario.markAllAsTouched();
      return;
    }
    this.guardando.set(true);
    this.errores.set([]);
    const datos = this.formulario.getRawValue();
    const actual = this.editando();
    const peticion = actual ? this.api.actualizar(actual.id, datos) : this.api.crear(datos);
    peticion.subscribe({
      next: (b) => {
        this.avisos.exito(actual ? `Barrio ${b.nombre} actualizado.` : `Barrio ${b.nombre} registrado.`);
        this.guardando.set(false);
        this.nuevo();
        this.cargar();
      },
      error: (e) => {
        this.errores.set(leerError(e).mensajes);
        this.guardando.set(false);
      },
    });
  }
}
