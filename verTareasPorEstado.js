import { tareas } from './tareas.js';
import { mostrarLista } from './mostrar.js';
import { mostrarDificultad } from './utilidades.js';

function preguntar(readline, prompt) {
  return new Promise(resolve => readline.question(prompt, ans => resolve(ans)));
}

export async function verTareasPorEstado(readline) {
  while (true) {
    console.log(`
                    ===================================
                    ¿Qué tareas deseas ver?
                    [1] Todas.
                    [2] Pendientes.
                    [3] En curso.
                    [4] Terminadas.
                    [0] Volver al menú principal.
                    ===================================
                `);

    const opcion = (await preguntar(readline, 'Elige una opción: ')).trim();
    let filtradas = [];

    if (opcion === '1') {
      for (let i = 0; i < tareas.length; i++) filtradas.push(tareas[i]);
    } else if (opcion === '2') {
      for (let i = 0; i < tareas.length; i++) if (tareas[i].estado === 'P') filtradas.push(tareas[i]);
    } else if (opcion === '3') {
      for (let i = 0; i < tareas.length; i++) if (tareas[i].estado === 'E') filtradas.push(tareas[i]);
    } else if (opcion === '4') {
      for (let i = 0; i < tareas.length; i++) if (tareas[i].estado === 'T') filtradas.push(tareas[i]);
    } else if (opcion === '0') {
      return; 
    } else {
      console.log('Opción inválida.');
      continue;
    }

    mostrarLista(filtradas);

    console.log('\nSi desea ver una tarea en particular, ingrese su número. O ingrese 0 para volver.\n');
    const idIngresadoStr = await preguntar(readline, 'Número: ');
    const idIngresado = parseInt(idIngresadoStr, 10);
    if (isNaN(idIngresado) || idIngresado === 0) continue;

    let tareaElegida = filtradas[idIngresado - 1];
    if (!tareaElegida) {
      console.log('Tarea no encontrada.');
      continue;
    }

    console.log('\n--- TAREA SELECCIONADA ---');
    console.log('Título: ', tareaElegida.titulo);
    console.log('Descripción: ', tareaElegida.descripcion || '(Sin descripción)');
    console.log('Estado: ', tareaElegida.estado);
    console.log('Dificultad: ', mostrarDificultad(tareaElegida.dificultad));
    console.log('Creación: ', tareaElegida.fechaCreacion);
    console.log('Vencimiento: ', tareaElegida.fechaVencimiento || '(Sin fecha de vencimiento)');
    console.log('---------------------------\n');

    const opcionEdicionStr = await preguntar(readline, 'Si deseas editarla presiona 1, o presiona 0 para volver: ');
    const opcionEdicion = parseInt(opcionEdicionStr, 10);
    if (opcionEdicion === 1) {
      await modificarTarea(readline, tareaElegida);
    }
  }
}

async function modificarTarea(readline, tareaEditada) {
  while (true) {
    console.log('\nEstas editando la tarea: ', tareaEditada.titulo);
    console.log(`
            ===================================
            ¿Qué deseas modificar?
            [1] Descripción
            [2] Estado
            [3] Dificultad
            [4] Vencimiento
            [0] Salir
            ===================================
        `);

    const opStr = await preguntar(readline, 'Ingrese una opción: ');
    const op = parseInt(opStr, 10);
    if (isNaN(op) || op < 0 || op > 4) { 
      console.log('ERROR. Opción incorrecta.'); 
      continue; 
    }
    if (op === 0) break;

    if (op === 1) {
      const nuevaDesc = await preguntar(readline, 'Ingrese la descripción: ');
      tareaEditada.descripcion = nuevaDesc;
      console.log('¡✅ Datos guardados!');
    } else if (op === 2) {
      let est = (await preguntar(readline, 'Ingrese el nuevo estado (P)endiente, (E)n curso, (T)erminada, (C)ancelada: ')).toUpperCase();
      const validos = ['P','E','T','C'];
      let valido = false;
      for (let i = 0; i < validos.length; i++) {
        if (validos[i] === est) { valido = true; break; }
      }
      while (!valido) {
        console.log('Estado inválido. Intente nuevamente.');
        est = (await preguntar(readline, 'Ingrese el nuevo estado (P,E,T,C): ')).toUpperCase();
        for (let i = 0; i < validos.length; i++) {
          if (validos[i] === est) { valido = true; break; }
        }
      }
      tareaEditada.estado = est;
      console.log('¡✅ Datos guardados!');
    } else if (op === 3) {
      let dif = parseInt(await preguntar(readline, 'Ingrese la dificultad (1-Fácil, 2-Medio, 3-Difícil): '), 10);
      while (isNaN(dif) || dif < 1 || dif > 3) {
        console.log('Dificultad inválida. Intente nuevamente.');
        dif = parseInt(await preguntar(readline, 'Ingrese la dificultad (1-Fácil,2-Medio,3-Difícil): '), 10);
      }
      tareaEditada.dificultad = dif;
      console.log('¡✅ Datos guardados!');
    } else if (op === 4) {
      const venc = await preguntar(readline, 'Ingrese el vencimiento DD/MM/AAAA: ');
      tareaEditada.fechaVencimiento = venc;
      console.log('¡✅ Datos guardados!');
    }
  }
}
