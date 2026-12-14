import { Observable, firstValueFrom } from 'rxjs';
import { ResultadoPaginado } from '../core/models/api.models';

/** Una columna del archivo: su título y cómo se saca el valor de cada fila. */
export interface ColumnaCsv<T> {
  titulo: string;
  valor: (fila: T) => string | number | null | undefined;
}

/** Máximo de registros por página que acepta la API. */
const POR_PAGINA = 100;

/**
 * Trae todos los registros de un listado paginado, página por página,
 * respetando los filtros que ya tenga la petición.
 */
export async function traerTodos<T>(
  pedir: (pagina: number, porPagina: number) => Observable<ResultadoPaginado<T>>,
): Promise<T[]> {
  const todos: T[] = [];
  let pagina = 1;
  let totalPaginas = 1;
  do {
    const r = await firstValueFrom(pedir(pagina, POR_PAGINA));
    todos.push(...r.datos);
    totalPaginas = r.totalPaginas;
    pagina++;
  } while (pagina <= totalPaginas);
  return todos;
}

/**
 * Arma el texto CSV. Usa punto y coma como separador, que es lo que espera
 * Excel en español, y encierra entre comillas los valores que lo necesitan.
 */
export function armarCsv<T>(columnas: ColumnaCsv<T>[], filas: T[]): string {
  const linea = (valores: (string | number | null | undefined)[]) => valores.map(celda).join(';');
  return [linea(columnas.map((c) => c.titulo)), ...filas.map((f) => linea(columnas.map((c) => c.valor(f))))].join(
    '\r\n',
  );
}

/** Descarga el CSV en el navegador. El BOM inicial hace que Excel lea bien las tildes y la ñ. */
export function descargarCsv<T>(nombreArchivo: string, columnas: ColumnaCsv<T>[], filas: T[]): void {
  const archivo = new Blob(['﻿' + armarCsv(columnas, filas)], { type: 'text/csv;charset=utf-8' });
  const url = URL.createObjectURL(archivo);
  const enlace = document.createElement('a');
  enlace.href = url;
  enlace.download = nombreArchivo;
  enlace.click();
  URL.revokeObjectURL(url);
}

/** Fecha de hoy para el nombre del archivo, por ejemplo 2026-12-13. */
export function fechaParaArchivo(fecha = new Date()): string {
  const dos = (n: number) => String(n).padStart(2, '0');
  return `${fecha.getFullYear()}-${dos(fecha.getMonth() + 1)}-${dos(fecha.getDate())}`;
}

function celda(valor: string | number | null | undefined): string {
  const texto = valor === null || valor === undefined ? '' : String(valor);
  return /[";\r\n]/.test(texto) ? `"${texto.replace(/"/g, '""')}"` : texto;
}
