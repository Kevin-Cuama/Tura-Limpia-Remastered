/**
 * Entrega 2: vehículos, conductores y dashboard con datos reales.
 *   npm run migrate && npm run seed && npm run test:e2e
 */
import { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { App } from 'supertest/types.js';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { crearApp, obtenerToken, placaUnica, sufijo } from './utilidades-e2e.js';

describe('Entrega 2: vehículos, conductores y dashboard (e2e)', () => {
  let app: INestApplication<App>;
  let token: string;
  const api = () => request(app.getHttpServer());
  const auth = () => ({ Authorization: `Bearer ${token}` });

  beforeAll(async () => {
    app = await crearApp();
    token = await obtenerToken(app);
  });
  afterAll(() => app.close());

  it('RF-03: los módulos nuevos también exigen token', async () => {
    for (const ruta of ['/api/v1/vehiculos', '/api/v1/conductores', '/api/v1/dashboard/indicadores']) {
      await api().get(ruta).expect(401);
    }
  });

  describe('Vehículos (RF-05, RF-06)', () => {
    const placa = placaUnica();
    let id: number;

    it('registra un vehículo (la placa se normaliza a mayúsculas)', async () => {
      const r = await api()
        .post('/api/v1/vehiculos')
        .set(auth())
        .send({ placa: placa.toLowerCase(), marca: 'Chevrolet', modelo: 'NPR', capacidad: 8 })
        .expect(201);
      expect(r.body).toMatchObject({ placa, estadoOperativo: 'DISPONIBLE', activo: true });
      id = r.body.id;
    });

    it('rechaza la placa repetida con 409', async () => {
      const r = await api()
        .post('/api/v1/vehiculos')
        .set(auth())
        .send({ placa, marca: 'Ford', modelo: 'F', capacidad: 5 })
        .expect(409);
      expect(r.body.message).toBe('Ya existe un vehículo con esa placa.');
    });

    it('muestra errores de validación comprensibles', async () => {
      const r = await api().post('/api/v1/vehiculos').set(auth()).send({ placa: '12' }).expect(400);
      expect(r.body.message).toEqual(
        expect.arrayContaining([
          'La placa debe tener 3 letras y 3 números, por ejemplo ABC123.',
          'La marca es obligatoria.',
        ]),
      );
    });

    it('lista con paginación y búsqueda, y consulta uno', async () => {
      const lista = await api()
        .get(`/api/v1/vehiculos?paginaActual=1&paginasRegistro=5&buscar=${placa}`)
        .set(auth())
        .expect(200);
      expect(lista.body).toMatchObject({ total: 1, paginaActual: 1, paginasRegistro: 5 });
      await api().get(`/api/v1/vehiculos/${id}`).set(auth()).expect(200);
      await api().get('/api/v1/vehiculos/999999').set(auth()).expect(404);
    });

    it('edita y cambia el estado operativo', async () => {
      await api().patch(`/api/v1/vehiculos/${id}`).set(auth()).send({ capacidad: 10 }).expect(200);
      const r = await api()
        .patch(`/api/v1/vehiculos/${id}/estado`)
        .set(auth())
        .send({ estadoOperativo: 'MANTENIMIENTO' })
        .expect(200);
      expect(r.body).toMatchObject({ capacidad: 10, estadoOperativo: 'MANTENIMIENTO' });
      await api()
        .patch(`/api/v1/vehiculos/${id}/estado`)
        .set(auth())
        .send({ estadoOperativo: 'VOLANDO' })
        .expect(400);
    });

    it('desactiva y activa', async () => {
      const off = await api().patch(`/api/v1/vehiculos/${id}/desactivar`).set(auth()).expect(200);
      expect(off.body).toMatchObject({ activo: false, estadoOperativo: 'FUERA_DE_SERVICIO' });
      const on = await api().patch(`/api/v1/vehiculos/${id}/activar`).set(auth()).expect(200);
      expect(on.body).toMatchObject({ activo: true, estadoOperativo: 'DISPONIBLE' });
    });
  });

  describe('Conductores (RF-07, RF-08)', () => {
    const doc = `9${sufijo()}`;
    let id: number;

    it('registra con categoría y vencimiento de la licencia', async () => {
      const r = await api()
        .post('/api/v1/conductores')
        .set(auth())
        .send({
          nombres: 'Pedro Pablo',
          apellidos: 'Sinisterra',
          numeroDocumento: doc,
          numeroLicencia: `L${doc}`,
          categoriaLicencia: 'C2',
          vencimientoLicencia: '2030-05-01',
        })
        .expect(201);
      expect(r.body).toMatchObject({ estado: 'ACTIVO', categoriaLicencia: 'C2', licenciaVigente: true });
      id = r.body.id;
    });

    it('no repite documento ni licencia', async () => {
      const base = {
        nombres: 'Otro', apellidos: 'Conductor', categoriaLicencia: 'C1', vencimientoLicencia: '2030-01-01',
      };
      const r1 = await api()
        .post('/api/v1/conductores')
        .set(auth())
        .send({ ...base, numeroDocumento: doc, numeroLicencia: `X${doc}` })
        .expect(409);
      expect(r1.body.message).toBe('Ya existe un conductor con ese número de documento.');
      const r2 = await api()
        .post('/api/v1/conductores')
        .set(auth())
        .send({ ...base, numeroDocumento: `8${doc.slice(1)}`, numeroLicencia: `L${doc}` })
        .expect(409);
      expect(r2.body.message).toBe('Ya existe un conductor con ese número de licencia.');
    });

    it('edita, desactiva y activa', async () => {
      await api()
        .patch(`/api/v1/conductores/${id}`)
        .set(auth())
        .send({ vencimientoLicencia: '2031-12-31' })
        .expect(200);
      const off = await api().patch(`/api/v1/conductores/${id}/desactivar`).set(auth()).expect(200);
      expect(off.body.estado).toBe('INACTIVO');
      await api().patch(`/api/v1/conductores/${id}/activar`).set(auth()).expect(200);
    });
  });

  describe('Dashboard (RF-19)', () => {
    it('los indicadores cambian al actualizar los datos', async () => {
      const antes = await api().get('/api/v1/dashboard/indicadores').set(auth()).expect(200);
      await api()
        .post('/api/v1/vehiculos')
        .set(auth())
        .send({ placa: placaUnica(), marca: 'Hino', modelo: '300', capacidad: 6, estadoOperativo: 'MANTENIMIENTO' })
        .expect(201);
      const despues = await api().get('/api/v1/dashboard/indicadores').set(auth()).expect(200);

      expect(despues.body.vehiculos.total).toBe(antes.body.vehiculos.total + 1);
      expect(despues.body.vehiculos.mantenimiento).toBe(antes.body.vehiculos.mantenimiento + 1);
      const v = despues.body.vehiculos;
      expect(v.disponibles + v.enServicio + v.mantenimiento + v.fueraDeServicio).toBe(v.total);
      const c = despues.body.conductores;
      expect(c.activos + c.inactivos).toBe(c.total);
    });
  });
});
