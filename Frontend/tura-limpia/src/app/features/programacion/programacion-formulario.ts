import { Component, OnInit, computed, inject, input, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { Conflicto, DIAS_SEMANA, DiaSemana, Programacion } from '../../core/models/api.models';
import { ProgramacionesApi } from '../../core/services/api.service';
import { AvisosService } from '../../shared/avisos/avisos.service';
import { leerError } from '../../shared/errores';
import { DIA_LARGO, ESTADO_PROGRAMACION, hoyEnColombia } from '../../shared/etiquetas';
import {
  OpcionesProgramacion,
  motivoConductor,
  motivoRuta,
  motivoVehiculo,
} from './opciones-programacion';

/**
 * RF-15 y RF-16: programar una ruta o editar una programación.
 * El backend vuelve a validar todo (RF-17 y RF-18) y aquí se muestran sus respuestas.
 */
@Component({
  selector: 'app-programacion-formulario',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './programacion-formulario.html',
})
export class ProgramacionFormulario implements OnInit {
  readonly id = input<string>();

  private readonly api = inject(ProgramacionesApi);
  private readonly router = inject(Router);
  private readonly avisos = inject(AvisosService);
  readonly opciones = inject(OpcionesProgramacion);

  readonly dias = DIAS_SEMANA;
  readonly diaLargo = DIA_LARGO;
  readonly etiqueta = ESTADO_PROGRAMACION;
  readonly motivoRuta = motivoRuta;
  readonly motivoVehiculo = motivoVehiculo;
  readonly motivoConductor = motivoConductor;
  readonly hoy = hoyEnColombia();

  readonly esNueva = computed(() => !this.id());
  readonly programacion = signal<Programacion | null>(null);
  readonly guardando = signal(false);
  readonly errores = signal<string[]>([]);
  readonly conflictos = signal<Conflicto[]>([]);

  readonly formulario = inject(NonNullableFormBuilder).group({
    idRuta: [0, Validators.min(1)],
    idVehiculo: [0, Validators.min(1)],
    idConductor: [0, Validators.min(1)],
    idTurno: [0, Validators.min(1)],
    fecha: [hoyEnColombia(), Validators.required],
    dias: [[] as DiaSemana[], Validators.required],
  });

  private readonly valores = toSignal(this.formulario.valueChanges, {
    initialValue: this.formulario.getRawValue(),
  });

  /** Resumen en palabras de lo que se va a programar. */
  readonly resumen = computed(() => {
    const v = this.valores();
    const ruta = this.opciones.rutas().find((r) => r.id === Number(v.idRuta));
    const turno = this.opciones.turnos().find((t) => t.id === Number(v.idTurno));
    const dias = DIAS_SEMANA.filter((d) => v.dias?.includes(d)).map((d) => DIA_LARGO[d].toLowerCase());
    if (!ruta || !turno || dias.length === 0) return null;
    const lista = dias.length > 1 ? `${dias.slice(0, -1).join(', ')} y ${dias[dias.length - 1]}` : dias[0];
    return `${ruta.nombre}: los ${lista} de ${turno.horaInicio} a ${turno.horaFin}, desde el ${v.fecha}.`;
  });

  ngOnInit() {
    this.opciones.cargar();
    const id = Number(this.id());
    if (!id) return;
    this.api.obtener(id).subscribe({
      next: (p) => {
        this.programacion.set(p);
        this.formulario.setValue({
          idRuta: p.ruta.id,
          idVehiculo: p.vehiculo.id,
          idConductor: p.conductor.id,
          idTurno: p.turno.id,
          fecha: p.fecha,
          dias: p.dias,
        });
      },
      error: (e) => this.errores.set(leerError(e).mensajes),
    });
  }

  tieneDia(dia: DiaSemana) {
    return this.valores().dias?.includes(dia) ?? false;
  }

  alternarDia(dia: DiaSemana) {
    const actuales = this.formulario.controls.dias.value;
    this.formulario.controls.dias.setValue(
      actuales.includes(dia) ? actuales.filter((d) => d !== dia) : [...actuales, dia],
    );
    this.formulario.controls.dias.markAsTouched();
  }

  invalido(campo: keyof typeof this.formulario.controls) {
    const c = this.formulario.controls[campo];
    return c.invalid && c.touched;
  }

  guardar() {
    if (this.formulario.invalid) {
      this.formulario.markAllAsTouched();
      return;
    }
    this.guardando.set(true);
    this.errores.set([]);
    this.conflictos.set([]);
    const v = this.formulario.getRawValue();
    const datos = {
      ...v,
      idRuta: Number(v.idRuta),
      idVehiculo: Number(v.idVehiculo),
      idConductor: Number(v.idConductor),
      idTurno: Number(v.idTurno),
      dias: DIAS_SEMANA.filter((d) => v.dias.includes(d)),
    };
    const peticion = this.esNueva() ? this.api.crear(datos) : this.api.actualizar(Number(this.id()), datos);
    peticion.subscribe({
      next: (p) => {
        this.avisos.exito(this.esNueva() ? `${p.ruta.nombre} programada.` : 'Programación actualizada.');
        this.router.navigate(['/programacion']);
      },
      error: (e) => {
        const err = leerError(e);
        // RF-18: con conflictos, el mensaje general va arriba y el detalle en la lista.
        this.errores.set(err.mensajes);
        this.conflictos.set(err.conflictos);
        this.guardando.set(false);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      },
    });
  }
}
