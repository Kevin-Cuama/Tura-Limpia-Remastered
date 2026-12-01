import { Component, OnInit, inject, signal } from '@angular/core';
import { AbstractControl, NonNullableFormBuilder, ReactiveFormsModule, ValidationErrors, Validators } from '@angular/forms';
import { Turno } from '../../core/models/api.models';
import { TurnosApi } from '../../core/services/api.service';
import { AvisosService } from '../../shared/avisos/avisos.service';
import { leerError } from '../../shared/errores';

/** RF-14: la hora de finalización debe ser posterior a la de inicio (también se valida en el navegador). */
function horarioValido(grupo: AbstractControl): ValidationErrors | null {
  const { horaInicio, horaFin } = grupo.value as { horaInicio: string; horaFin: string };
  return horaInicio && horaFin && horaFin <= horaInicio ? { horario: true } : null;
}

@Component({
  selector: 'app-turnos',
  imports: [ReactiveFormsModule],
  templateUrl: './turnos.html',
})
export class Turnos implements OnInit {
  private readonly api = inject(TurnosApi);
  private readonly avisos = inject(AvisosService);

  readonly turnos = signal<Turno[]>([]);
  readonly cargando = signal(false);
  readonly editando = signal<Turno | null>(null);
  readonly guardando = signal(false);
  readonly errores = signal<string[]>([]);

  readonly formulario = inject(NonNullableFormBuilder).group(
    {
      nombre: ['', [Validators.required, Validators.maxLength(50)]],
      horaInicio: ['06:00', Validators.required],
      horaFin: ['14:00', Validators.required],
    },
    { validators: horarioValido },
  );

  ngOnInit() {
    this.cargar();
  }

  cargar() {
    this.cargando.set(true);
    this.api.listar().subscribe({
      next: (t) => {
        this.turnos.set(t);
        this.cargando.set(false);
      },
      error: (e) => {
        this.avisos.error(leerError(e).mensajes.join(' '));
        this.cargando.set(false);
      },
    });
  }

  duracion(t: Turno) {
    const h = Math.floor(t.duracionMinutos / 60);
    const m = t.duracionMinutos % 60;
    return m ? `${h} h ${m} min` : `${h} h`;
  }

  editar(t: Turno) {
    this.editando.set(t);
    this.errores.set([]);
    this.formulario.setValue({ nombre: t.nombre, horaInicio: t.horaInicio, horaFin: t.horaFin });
  }

  nuevo() {
    this.editando.set(null);
    this.errores.set([]);
    this.formulario.reset();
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
    (actual ? this.api.actualizar(actual.id, datos) : this.api.crear(datos)).subscribe({
      next: (t) => {
        this.avisos.exito(actual ? `Turno ${t.nombre} actualizado.` : `Turno ${t.nombre} creado.`);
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
