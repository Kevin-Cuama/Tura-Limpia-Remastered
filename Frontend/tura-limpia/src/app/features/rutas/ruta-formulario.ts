import { Component, OnInit, computed, inject, input, signal } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { Barrio, Punto, Ruta, TIPOS_SERVICIO } from '../../core/models/api.models';
import { BarriosApi, RutasApi } from '../../core/services/api.service';
import { AvisosService } from '../../shared/avisos/avisos.service';
import { leerError } from '../../shared/errores';
import { ESTADO_RUTA } from '../../shared/etiquetas';
import { MapaRecorrido } from '../../shared/mapa/mapa-recorrido';

/**
 * RF-10, RF-12 y RF-13: crear o editar una ruta, elegir sus barrios y trazar
 * su recorrido. Todo se guarda junto con un solo clic.
 */
@Component({
  selector: 'app-ruta-formulario',
  imports: [ReactiveFormsModule, RouterLink, MapaRecorrido],
  templateUrl: './ruta-formulario.html',
  styleUrl: './ruta-formulario.scss',
})
export class RutaFormulario implements OnInit {
  readonly id = input<string>();

  private readonly api = inject(RutasApi);
  private readonly barriosApi = inject(BarriosApi);
  private readonly router = inject(Router);
  private readonly avisos = inject(AvisosService);

  readonly tipos = TIPOS_SERVICIO;
  readonly etiqueta = ESTADO_RUTA;
  readonly esNueva = computed(() => !this.id());
  readonly ruta = signal<Ruta | null>(null);
  readonly barrios = signal<Barrio[]>([]);
  readonly seleccionados = signal<Set<number>>(new Set());
  readonly filtroBarrios = signal('');
  readonly puntos = signal<Punto[]>([]);
  readonly listo = signal(false);
  readonly guardando = signal(false);
  readonly errores = signal<string[]>([]);

  readonly barriosVisibles = computed(() => {
    const texto = this.filtroBarrios().trim().toLowerCase();
    return texto ? this.barrios().filter((b) => b.nombre.toLowerCase().includes(texto)) : this.barrios();
  });

  readonly formulario = inject(NonNullableFormBuilder).group({
    nombre: ['', [Validators.required, Validators.maxLength(100)]],
    descripcion: ['', Validators.maxLength(1000)],
    tipoServicio: [TIPOS_SERVICIO[0] as string, Validators.required],
  });

  ngOnInit() {
    this.barriosApi.todos().subscribe((r) => this.barrios.set(r.datos));
    const id = Number(this.id());
    if (!id) {
      this.listo.set(true);
      return;
    }
    // RF-13: al editar, el recorrido guardado se reconstruye en el mapa.
    this.api.obtener(id).subscribe({
      next: (r) => {
        this.ruta.set(r);
        this.formulario.patchValue({ ...r, descripcion: r.descripcion ?? '' });
        this.seleccionados.set(new Set(r.barrios.map((b) => b.id)));
        this.puntos.set(r.puntos ?? []);
        this.listo.set(true);
      },
      error: (e) => this.errores.set(leerError(e).mensajes),
    });
  }

  alternarBarrio(id: number) {
    this.seleccionados.update((s) => {
      const nuevo = new Set(s);
      if (nuevo.has(id)) nuevo.delete(id);
      else nuevo.add(id);
      return nuevo;
    });
  }

  invalido(campo: 'nombre' | 'tipoServicio' | 'descripcion') {
    const c = this.formulario.controls[campo];
    return c.invalid && (c.touched || c.dirty);
  }

  guardar() {
    if (this.formulario.invalid) {
      this.formulario.markAllAsTouched();
      return;
    }
    const puntos = this.puntos();
    if (puntos.length === 1) {
      this.errores.set(['El recorrido necesita al menos 2 puntos: el inicio y el final. Marca otro punto o bórralo.']);
      return;
    }
    this.guardando.set(true);
    this.errores.set([]);
    const datos = {
      ...this.formulario.getRawValue(),
      descripcion: this.formulario.controls.descripcion.value || null,
      barrios: [...this.seleccionados()],
      puntos: puntos.map(({ latitud, longitud, referencia }) => ({ latitud, longitud, referencia })),
    };
    const peticion = this.esNueva() ? this.api.crear(datos) : this.api.actualizar(Number(this.id()), datos);
    peticion.subscribe({
      next: (r) => {
        this.avisos.exito(this.esNueva() ? `${r.nombre} creada.` : `Cambios de ${r.nombre} guardados.`);
        this.router.navigate(['/rutas']);
      },
      error: (e) => {
        this.errores.set(leerError(e).mensajes);
        this.guardando.set(false);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      },
    });
  }
}
