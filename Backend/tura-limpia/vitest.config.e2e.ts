import { defineConfig } from 'vitest/config';

export default defineConfig({
  resolve: { tsconfigPaths: true },
  test: {
    globals: true,
    root: './',
    include: ['**/*.e2e-spec.ts'],
    // Los archivos e2e comparten la misma base de datos: si corren en paralelo,
    // uno crea registros mientras otro cuenta los indicadores. Se ejecutan en orden.
    fileParallelism: false,
  },
});
