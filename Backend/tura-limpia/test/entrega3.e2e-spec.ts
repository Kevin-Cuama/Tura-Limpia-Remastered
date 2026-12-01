/** Entrega 3: barrios, rutas y recorrido en el mapa. */
import { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { App } from 'supertest/types.js';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { crearApp, obtenerToken, sufijo } from './utilidades-e2e.js';

describe('Entrega 3: barrios, rutas y mapa (e2e)', () => {
  let app: INestApplication<App>;
  let token: string;
  const api = () => request(app.getHttpServer());
  const auth = () => ({ Authorization: `Bearer ${token}` });
  const s = sufijo();
  let idBarrio: number;
  let idRuta: number;

  const recorrido = [
    { latitud: 3.8801, longitud: -77.0312, referencia: 'Inicio' },
    { latitud: 3.8815, longitud: -77.029 },
    { latitud: 3.883, longitud: -77.027, referencia: 'Fin' },
  ];

  beforeAll(async () => {
    app = await crearApp();
    token = await obtenerToken(app);
  });
  afterAll(() => app.close());

  it('salud: el backend responde sin token y confirma la base de datos', async () => {
    const r = await api().get('/api/v1/salud').expect(200);
    expect(r.body.baseDeDatos).toBe('conectada');
  });

  it('RF-09: registra, lista y edita barrios; el nombre no se repite', async () => {
    const r = await api()
      .post('/api/v1/barrios')
      .set(auth())
      .send({ nombre: `Barrio E2E ${s}`, descripcion: 'Sector de prueba' })
      .expect(201);
    idBarrio = r.body.id;

    await api().post('/api/v1/barrios').set(auth()).send({ nombre: `barrio e2e ${s}` }).expect(409);
    await api().patch(`/api/v1/barrios/${idBarrio}`).set(auth()).send({ descripcion: 'Editado' }).expect(200);
    const lista = await api().get(`/api/v1/barrios?buscar=${s}`).set(auth()).expect(200);
    expect(lista.body.datos[0]).toMatchObject({ nombre: `Barrio E2E ${s}`, descripcion: 'Editado' });
  });

  it('RF-10, RF-12: crea una ruta con barrios y recorrido', async () => {
    const r = await api()
      .post('/api/v1/rutas')
      .set(auth())
      .send({
        nombre: `Ruta E2E ${s}`,
        descripcion: 'Creada en pruebas',
        tipoServicio: 'Recolección domiciliaria',
        barrios: [idBarrio],
        puntos: recorrido,
      })
      .expect(201);
    expect(r.body).toMatchObject({ estado: 'ACTIVA', tieneRecorrido: true, cantidadPuntos: 3 });
    expect(r.body.barrios).toEqual([{ id: idBarrio, nombre: `Barrio E2E ${s}` }]);
    idRuta = r.body.id;
  });

  it('RF-13: el recorrido se guarda y se reconstruye en el mismo orden', async () => {
    const r = await api().get(`/api/v1/rutas/${idRuta}`).set(auth()).expect(200);
    expect(r.body.puntos.map((p: { latitud: number }) => p.latitud)).toEqual([3.8801, 3.8815, 3.883]);
    expect(r.body.puntos[0]).toMatchObject({ orden: 1, referencia: 'Inicio' });

    const invertido = [...recorrido].reverse();
    await api().put(`/api/v1/rutas/${idRuta}/recorrido`).set(auth()).send({ puntos: invertido }).expect(200);
    const nuevo = await api().get(`/api/v1/rutas/${idRuta}/recorrido`).set(auth()).expect(200);
    expect(nuevo.body.puntos[0].referencia).toBe('Fin');
  });

  it('valida el recorrido: mínimo 2 puntos y dentro de Buenaventura', async () => {
    await api()
      .put(`/api/v1/rutas/${idRuta}/recorrido`)
      .set(auth())
      .send({ puntos: [recorrido[0]] })
      .expect(400);
    const fuera = await api()
      .put(`/api/v1/rutas/${idRuta}/recorrido`)
      .set(auth())
      .send({ puntos: [recorrido[0], { latitud: 4.711, longitud: -74.072 }] })
      .expect(400);
    expect(fuera.body.message).toBe('Todos los puntos del recorrido deben estar en Buenaventura.');
  });

  it('RF-11: suspende y reactiva conservando el recorrido', async () => {
    const off = await api().patch(`/api/v1/rutas/${idRuta}/suspender`).set(auth()).expect(200);
    expect(off.body).toMatchObject({ estado: 'SUSPENDIDA', cantidadPuntos: 3 });
    const on = await api().patch(`/api/v1/rutas/${idRuta}/activar`).set(auth()).expect(200);
    expect(on.body.estado).toBe('ACTIVA');
  });

  it('no repite el nombre de la ruta y valida el tipo de servicio', async () => {
    await api()
      .post('/api/v1/rutas')
      .set(auth())
      .send({ nombre: `ruta e2e ${s}`, tipoServicio: 'Barrido' })
      .expect(409);
    await api()
      .post('/api/v1/rutas')
      .set(auth())
      .send({ nombre: `Otra ${s}`, tipoServicio: 'Otro' })
      .expect(400);
  });

  it('el dashboard cuenta rutas activas y suspendidas con datos reales', async () => {
    const r = await api().get('/api/v1/dashboard/indicadores').set(auth()).expect(200);
    expect(r.body.rutas.activas + r.body.rutas.suspendidas).toBe(r.body.rutas.total);
  });
});
