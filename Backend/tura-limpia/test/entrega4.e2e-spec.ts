/** Entrega 4: turnos, programación del servicio y servicios del día. */
import { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { App } from 'supertest/types.js';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { diaDeLaSemana } from '../src/core/utils/fechas.util.js';
import { crearApp, enDias, obtenerToken, placaUnica, sufijo } from './utilidades-e2e.js';

describe('Entrega 4: turnos y programación (e2e)', () => {
  let app: INestApplication<App>;
  let token: string;
  const api = () => request(app.getHttpServer());
  const auth = () => ({ Authorization: `Bearer ${token}` });
  const s = sufijo();
  const ids = {} as Record<'ruta' | 'vehiculo' | 'vehiculo2' | 'conductor' | 'turno' | 'turno2' | 'prog', number>;
  const fecha = enDias(3);
  const dia = diaDeLaSemana(fecha);

  beforeAll(async () => {
    app = await crearApp();
    token = await obtenerToken(app);

    const crear = async (ruta: string, body: object) =>
      (await api().post(ruta).set(auth()).send(body).expect(201)).body.id as number;

    ids.vehiculo = await crear('/api/v1/vehiculos', { placa: placaUnica(), marca: 'Isuzu', modelo: 'FVR', capacidad: 12 });
    ids.vehiculo2 = await crear('/api/v1/vehiculos', { placa: placaUnica(), marca: 'Isuzu', modelo: 'FVR', capacidad: 12 });
    ids.conductor = await crear('/api/v1/conductores', {
      nombres: 'Prueba', apellidos: `E2E ${s}`, numeroDocumento: `7${s}`, numeroLicencia: `P${s}`,
      categoriaLicencia: 'C2', vencimientoLicencia: '2035-01-01',
    });
    ids.ruta = await crear('/api/v1/rutas', {
      nombre: `Ruta Prog ${s}`, tipoServicio: 'Barrido',
      puntos: [{ latitud: 3.88, longitud: -77.03 }, { latitud: 3.885, longitud: -77.025 }],
    });
  });
  afterAll(() => app.close());

  it('RF-14: crea turnos y rechaza un horario invertido', async () => {
    const t = await api()
      .post('/api/v1/turnos')
      .set(auth())
      .send({ nombre: `T1 ${s}`, horaInicio: '06:00', horaFin: '10:00' })
      .expect(201);
    ids.turno = t.body.id;
    const t2 = await api()
      .post('/api/v1/turnos')
      .set(auth())
      .send({ nombre: `T2 ${s}`, horaInicio: '09:00', horaFin: '12:00' })
      .expect(201);
    ids.turno2 = t2.body.id;

    const malo = await api()
      .post('/api/v1/turnos')
      .set(auth())
      .send({ nombre: `Noche ${s}`, horaInicio: '22:00', horaFin: '06:00' })
      .expect(400);
    expect(malo.body.message).toBe('La hora de finalización debe ser posterior a la hora de inicio.');
  });

  it('RF-15: programa una ruta con vehículo, conductor, turno, fecha y días', async () => {
    const r = await api()
      .post('/api/v1/programaciones')
      .set(auth())
      .send({ idRuta: ids.ruta, idVehiculo: ids.vehiculo, idConductor: ids.conductor, idTurno: ids.turno, fecha, dias: [dia] })
      .expect(201);
    expect(r.body).toMatchObject({ estado: 'ACTIVA', fecha, dias: [dia] });
    ids.prog = r.body.id;
  });

  it('RF-18: advierte el cruce de vehículo y conductor en el mismo horario', async () => {
    const r = await api()
      .post('/api/v1/programaciones')
      .set(auth())
      .send({ idRuta: ids.ruta, idVehiculo: ids.vehiculo, idConductor: ids.conductor, idTurno: ids.turno2, fecha, dias: [dia] })
      .expect(409);
    expect(r.body.conflictos.map((c: { tipo: string }) => c.tipo).sort()).toEqual(['CONDUCTOR', 'VEHICULO']);
  });

  it('RF-17: no programa un vehículo en mantenimiento', async () => {
    await api()
      .patch(`/api/v1/vehiculos/${ids.vehiculo2}/estado`)
      .set(auth())
      .send({ estadoOperativo: 'MANTENIMIENTO' })
      .expect(200);
    const r = await api()
      .post('/api/v1/programaciones')
      .set(auth())
      .send({ idRuta: ids.ruta, idVehiculo: ids.vehiculo2, idConductor: ids.conductor, idTurno: ids.turno, fecha, dias: ['DOMINGO'] })
      .expect(400);
    expect(r.body.message[0]).toContain('mantenimiento');
  });

  it('RF-17: no programa rutas suspendidas', async () => {
    await api().patch(`/api/v1/rutas/${ids.ruta}/suspender`).set(auth()).expect(200);
    await api()
      .post('/api/v1/programaciones')
      .set(auth())
      .send({ idRuta: ids.ruta, idVehiculo: ids.vehiculo, idConductor: ids.conductor, idTurno: ids.turno, fecha, dias: ['DOMINGO'] })
      .expect(400);
    await api().patch(`/api/v1/rutas/${ids.ruta}/activar`).set(auth()).expect(200);
  });

  it('RF-20: aparece en los servicios del día y se puede filtrar', async () => {
    const r = await api()
      .get(`/api/v1/dashboard/servicios-del-dia?fecha=${fecha}&idConductor=${ids.conductor}`)
      .set(auth())
      .expect(200);
    expect(r.body).toMatchObject({ fecha, diaSemana: dia, total: 1 });
    expect(r.body.servicios[0]).toMatchObject({
      idProgramacion: ids.prog,
      estado: 'PROGRAMADO',
      turno: { horaInicio: '06:00', horaFin: '10:00' },
    });

    const otroDia = await api()
      .get(`/api/v1/dashboard/servicios-del-dia?fecha=${enDias(4)}&idConductor=${ids.conductor}`)
      .set(auth())
      .expect(200);
    expect(otroDia.body.total).toBe(0);
  });

  it('RF-16: edita (revalidando), desactiva, reactiva y cancela', async () => {
    await api()
      .patch(`/api/v1/programaciones/${ids.prog}`)
      .set(auth())
      .send({ idTurno: ids.turno2 })
      .expect(200);
    const off = await api().patch(`/api/v1/programaciones/${ids.prog}/desactivar`).set(auth()).expect(200);
    expect(off.body.estado).toBe('DESACTIVADA');
    await api().patch(`/api/v1/programaciones/${ids.prog}/activar`).set(auth()).expect(200);
    const fin = await api().patch(`/api/v1/programaciones/${ids.prog}/cancelar`).set(auth()).expect(200);
    expect(fin.body.estado).toBe('CANCELADA');
    await api().patch(`/api/v1/programaciones/${ids.prog}/activar`).set(auth()).expect(409);
  });

  it('el dashboard final trae programaciones y rutas programadas', async () => {
    const r = await api().get('/api/v1/dashboard/indicadores').set(auth()).expect(200);
    expect(r.body.programaciones).toEqual({
      activas: expect.any(Number),
      serviciosHoy: expect.any(Number),
    });
    expect(r.body.rutas.programadas).toBeLessThanOrEqual(r.body.rutas.activas + r.body.rutas.suspendidas);
  });
});
