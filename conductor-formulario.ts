import { Component, OnInit, computed, inject, input, signal } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { CATEGORIAS_LICENCIA, CategoriaLicencia, Conductor, EstadoConductor } from '../../core/models/api.models';
import { ConductoresApi } from '../../core/services/api.service';
import { AvisosService } from '../../shared/avisos/avisos.service';
import { leerError } from '../../shared/errores';
import { ConCambiosSinGuardar } from '../../core/guards/cambios-sin-guardar.guard';
import { ESTADO_CONDUCTOR } from '../../shared/etiquetas';

/** RF-07 y RF-08: registrar, consultar y editar un conductor. */
@Component({
  selector: 'app-conductor-formulario',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './conductor-formulario.html',
})
export class ConductorFormulario implements OnInit, ConCambiosSinGuardar {
  readonly id = input<string>();

  private readonly api = inject(ConductoresApi);
  private readonly router = inject(Router);
  private readonly avisos = inject(AvisosService);

  readonly categorias = CATEGORIAS_LICENCIA;
  readonly etiqueta = ESTADO_CONDUCTOR;
  readonly esNuevo = computed(() => !this.id());
  readonly conductor = signal<Conductor | null>(null);
  readonly guardando = signal(false);
  readonly errores = signal<string[]>([]);

  readonly formulario = inject(NonNullableFormBuilder).group({
    nombres: ['', [Validators.required, Validators.maxLength(100)]],
    apellidos: ['', [Validators.required, Validators.maxLength(100)]],
    numeroDocumento: ['', [Validators.required, Validators.pattern(/^\d{5,15}$/)]],
    numeroLicencia: ['', [Validators.required, Validators.pattern(/^[A-Za-z0-9]{5,20}$/)]],
    categoriaLicencia: ['C2' as CategoriaLicencia, Validators.required],
    vencimientoLicencia: ['', Validators.required],
    estado: ['ACTIVO' as EstadoConductor],
  });

  ngOnInit() {
    const id = Number(this.id());
    if (!id) return;
    this.api.obtener(id).subscribe({
      next: (c) => {
        this.conductor.set(c);
        this.formulario.patchValue(c);
      },
      error: (e) => this.errores.set(leerError(e).mensajes),
    });
  }

  /** Para el aviso al salir: hay cambios si se tocó el formulario y no se está guardando. */
  tieneCambiosSinGuardar(): boolean {
    return this.formulario.dirty && !this.guardando();
  }

  invalido(campo: keyof typeof this.formulario.controls) {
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
    const peticion = this.esNuevo() ? this.api.crear(datos) : this.api.actualizar(Number(this.id()), datos);
    peticion.subscribe({
      next: (c) => {
        this.avisos.exito(this.esNuevo() ? `${c.nombreCompleto} registrado.` : `Cambios de ${c.nombreCompleto} guardados.`);
        this.router.navigate(['/conductores']);
      },
      error: (e) => {
        this.errores.set(leerError(e).mensajes);
        this.guardando.set(false);
      },
    });
  }
}
