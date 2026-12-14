import { DatePipe } from '@angular/common';
import { Component, OnInit, computed, inject, input, signal } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { EstadoVehiculo, Vehiculo } from '../../core/models/api.models';
import { VehiculosApi } from '../../core/services/api.service';
import { AvisosService } from '../../shared/avisos/avisos.service';
import { leerError } from '../../shared/errores';
import { ConCambiosSinGuardar } from '../../core/guards/cambios-sin-guardar.guard';
import { ESTADO_VEHICULO } from '../../shared/etiquetas';

/** RF-05: registrar, consultar y editar un vehículo. */
@Component({
  selector: 'app-vehiculo-formulario',
  imports: [ReactiveFormsModule, RouterLink, DatePipe],
  templateUrl: './vehiculo-formulario.html',
})
export class VehiculoFormulario implements OnInit, ConCambiosSinGuardar {
  /** Viene de la URL /vehiculos/:id (no existe en /vehiculos/nuevo). */
  readonly id = input<string>();

  private readonly api = inject(VehiculosApi);
  private readonly router = inject(Router);
  private readonly avisos = inject(AvisosService);

  readonly esNuevo = computed(() => !this.id());
  readonly vehiculo = signal<Vehiculo | null>(null);
  readonly guardando = signal(false);
  readonly errores = signal<string[]>([]);
  readonly estados = Object.entries(ESTADO_VEHICULO) as [EstadoVehiculo, { texto: string }][];
  readonly etiqueta = ESTADO_VEHICULO;

  readonly formulario = inject(NonNullableFormBuilder).group({
    placa: ['', [Validators.required, Validators.pattern(/^[A-Za-z]{3}[\s-]?\d{3}$/)]],
    marca: ['', [Validators.required, Validators.maxLength(50)]],
    modelo: ['', [Validators.required, Validators.maxLength(50)]],
    capacidad: [8, [Validators.required, Validators.min(1), Validators.max(100)]],
    estadoOperativo: ['DISPONIBLE' as EstadoVehiculo],
  });

  ngOnInit() {
    const id = Number(this.id());
    if (!id) return;
    this.api.obtener(id).subscribe({
      next: (v) => {
        this.vehiculo.set(v);
        this.formulario.patchValue(v);
        if (!v.activo) this.formulario.controls.estadoOperativo.disable();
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
    const peticion = this.esNuevo()
      ? this.api.crear(datos)
      : this.api.actualizar(Number(this.id()), this.vehiculo()?.activo ? datos : { ...datos, estadoOperativo: undefined });

    peticion.subscribe({
      next: (v) => {
        this.avisos.exito(this.esNuevo() ? `Vehículo ${v.placa} registrado.` : `Cambios de ${v.placa} guardados.`);
        this.router.navigate(['/vehiculos']);
      },
      error: (e) => {
        this.errores.set(leerError(e).mensajes);
        this.guardando.set(false);
      },
    });
  }
}
