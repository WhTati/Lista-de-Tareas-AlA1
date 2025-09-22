export function pertenece(valor, array) {
  if (!array) return false;
  for (let i = 0; i < array.length; i++) {
    if (array[i] === valor) return true;
  }
  return false;
}

export function mostrarDificultad(nivel) {
  let resultado = '';
  for (let i = 0; i < nivel; i++) resultado += '⭐';
  return resultado;
}

export function formatearFechaLocal(fecha) {
  if (!fecha) return '';
  if (!(fecha instanceof Date)) fecha = new Date(fecha);
  return `${fecha.getDate()}/${fecha.getMonth() + 1}/${fecha.getFullYear()}`;
}
