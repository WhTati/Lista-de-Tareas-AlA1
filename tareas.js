
import { pertenece, formatearFechaLocal } from './utilidades.js';

export let tareas = [];

function parseFechaLocal(fechaStr) {
  if (!fechaStr || fechaStr.trim() === '') return null;

  const fechaDirecta = new Date(fechaStr);
  if (!isNaN(fechaDirecta.getTime())) return fechaDirecta;

  const partes = fechaStr.split('/');
  if (partes.length === 3) {
    const dia = parseInt(partes[0], 10);
    const mes = parseInt(partes[1], 10);
    const anio = parseInt(partes[2], 10);
    if (!isNaN(dia) && !isNaN(mes) && !isNaN(anio)) {
      return new Date(anio, mes - 1, dia);
    }
  }
  return null;
}

export function buscarIndiceTarea(titulo) {
  if (!titulo) return -1;
  const busc = titulo.trim().toLowerCase();
  for (let i = 0; i < tareas.length; i++) {
    if (tareas[i].titulo && tareas[i].titulo.toLowerCase() === busc) return i;
  }
  return -1;
}

export function agregarTarea(titulo, dificultad, descripcion, fechaVencimiento) {
  if (!titulo || titulo.trim() === '') {
    return { ok: false, mensaje: 'Error: el título es obligatorio.' };
  }

  const dificultadFinal = (typeof dificultad === 'number' && !isNaN(dificultad)) ? dificultad : 1;
  if (dificultadFinal < 1 || dificultadFinal > 3) {
    return { ok: false, mensaje: 'Dificultad inválida. Usa 1, 2 o 3.' };
  }

  const fechaCreacion = formatearFechaLocal(new Date());

  let fechaVenc = null;
  const fechaTemp = parseFechaLocal(fechaVencimiento);
  if (fechaTemp !== null) {
    fechaVenc = formatearFechaLocal(fechaTemp);
  }

  const nueva = {
    titulo: titulo.trim(),
    estado: 'P',
    dificultad: dificultadFinal,
    descripcion: descripcion ? descripcion.trim() : '',
    fechaCreacion,
    fechaVencimiento: fechaVenc
  };

  tareas.push(nueva);
  return { ok: true, mensaje: '✅ Tarea agregada correctamente.' };
}

export function editarEstadoTarea(titulo, nuevoEstado) {
  const estadosValidos = ['P', 'E', 'T', 'C'];
  if (!nuevoEstado) return { ok: false, mensaje: 'Estado inválido.' };
  nuevoEstado = nuevoEstado.toUpperCase();
  if (!pertenece(nuevoEstado, estadosValidos)) return { ok: false, mensaje: 'Estado inválido. Usa P, E, T o C.' };

  const idx = buscarIndiceTarea(titulo);
  if (idx === -1) return { ok: false, mensaje: 'Tarea no encontrada.' };

  tareas[idx].estado = nuevoEstado;
  return { ok: true, mensaje: '✅ Estado actualizado.' };
}

export function buscarTareas(palabraClave) {
  const resultado = [];
  if (!palabraClave || palabraClave.trim() === '') return resultado;
  const busc = palabraClave.trim().toLowerCase();

  for (let i = 0; i < tareas.length; i++) {
    const t = tareas[i];
    if (!t || !t.titulo) continue;
    if (t.titulo.toLowerCase().indexOf(busc) !== -1) resultado.push(t);
  }

  return resultado;
}
