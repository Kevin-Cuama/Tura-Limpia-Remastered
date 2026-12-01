import { distanciaKm } from './mapa-recorrido';

describe('Mapa del recorrido', () => {
  it('calcula la distancia aproximada entre dos puntos', () => {
    // ~1,1 km por cada 0,01° de latitud
    const d = distanciaKm({ latitud: 3.88, longitud: -77.03 }, { latitud: 3.89, longitud: -77.03 });
    expect(d).toBeGreaterThan(1.05);
    expect(d).toBeLessThan(1.16);
  });
});
