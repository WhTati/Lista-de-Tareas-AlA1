import readline from 'readline';
import { tareas, agregarTarea, buscarTareas } from './tareas.js';
import { mostrarLista } from './mostrar.js';
import { verTareasPorEstado } from './verTareasPorEstado.js';

const rl = readline.createInterface({ input: process.stdin, output: process.stdout });

function preguntar(prompt) {
  return new Promise(resolve => rl.question(prompt, ans => resolve(ans)));
}

async function menu() {
  while (true) {
    console.log('\n===== MENU PRINCIPAL =====');
    console.log('1. Ver tareas');
    console.log('2. Buscar tareas');
    console.log('3. Agregar tarea');
    console.log('4. Salir');

    const opcion = (await preguntar('Elige una opción: ')).trim();

    if (opcion === '1') {
      await verTareasPorEstado(rl);
    } else if (opcion === '2') {
      const palabra = await preguntar('Palabra clave a buscar: ');
      const resultado = buscarTareas(palabra);
      console.log('\n--- RESULTADO DE BÚSQUEDA ---');
      if (resultado.length === 0) {
        console.log('No hay coincidencias.');
      } else {
        mostrarLista(resultado);

      
        console.log('\nSi desea ver/editar una tarea en particular, ingrese su número. O ingrese 0 para volver.\n');
        const idIngresadoStr = await preguntar('Número: ');
        const idIngresado = parseInt(idIngresadoStr, 10);

        if (!isNaN(idIngresado) && idIngresado > 0 && idIngresado <= resultado.length) {
          let tareaElegida = resultado[idIngresado - 1];

          console.log('\n--- TAREA SELECCIONADA ---');
          console.log('Título: ', tareaElegida.titulo);
          console.log('Descripción: ', tareaElegida.descripcion || '(Sin descripción)');
          console.log('Estado: ', tareaElegida.estado);
          console.log('Dificultad: ', tareaElegida.dificultad);
          console.log('Creación: ', tareaElegida.fechaCreacion);
          console.log('Vencimiento: ', tareaElegida.fechaVencimiento || '(Sin fecha de vencimiento)');
          console.log('---------------------------\n');

          const opcionEdicionStr = await preguntar('Si deseas editarla presiona 1, o presiona 0 para volver: ');
          const opcionEdicion = parseInt(opcionEdicionStr, 10);
          if (opcionEdicion === 1) {
            await modificarTarea(rl, tareaElegida);
          }
        }
      }
    } else if (opcion === '3') {
      const titulo = await preguntar('\nTítulo de la tarea: ');
      const difStr = await preguntar('Dificultad (1)Fácil, (2)Medio, (3)Difícil: ');
      const dificultad = parseInt(difStr, 10);
      const descripcion = await preguntar('Descripción (opcional): ');
      const fechaVenc = await preguntar('Fecha de vencimiento (opcional): ');

      const { ok, mensaje } = agregarTarea(titulo, dificultad, descripcion, fechaVenc);
      console.log(mensaje);
    } else if (opcion === '4') {
      console.log('Saliendo...');
      rl.close();
      break;
    } else {
      console.log('Opción inválida.');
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

    const opStr = await preguntar('Ingrese una opción: ');
    const op = parseInt(opStr, 10);
    if (isNaN(op) || op < 0 || op > 4) { console.log('ERROR. Opción incorrecta.'); continue; }
    if (op === 0) break;

    if (op === 1) {
      const nuevaDesc = await preguntar('Ingrese la descripción: ');
      tareaEditada.descripcion = nuevaDesc;
      console.log('¡✅ Datos guardados!');
    } else if (op === 2) {
      let est = (await preguntar('Ingrese el nuevo estado (P)endiente, (E)n curso, (T)erminada, (C)ancelada: ')).toUpperCase();
      const validos = ['P','E','T','C'];
      let valido = false;
      for (let i = 0; i < validos.length; i++) {
        if (validos[i] === est) { valido = true; break; }
      }
      while (!valido) {
        console.log('Estado inválido. Intente nuevamente.');
        est = (await preguntar('Ingrese el nuevo estado (P,E,T,C): ')).toUpperCase();
        for (let i = 0; i < validos.length; i++) {
          if (validos[i] === est) { valido = true; break; }
        }
      }
      tareaEditada.estado = est;
      console.log('¡✅ Datos guardados!');
    } else if (op === 3) {
      let dif = parseInt(await preguntar('Ingrese la dificultad (1-Fácil, 2-Medio, 3-Difícil): '), 10);
      while (isNaN(dif) || dif < 1 || dif > 3) {
        console.log('Dificultad inválida. Intente nuevamente.');
        dif = parseInt(await preguntar('Ingrese la dificultad (1-Fácil,2-Medio,3-Difícil): '), 10);
      }
      tareaEditada.dificultad = dif;
      console.log('¡✅ Datos guardados!');
    } else if (op === 4) {
      const venc = await preguntar('Ingrese el vencimiento DD/MM/AAAA: ');
      tareaEditada.fechaVencimiento = venc;
      console.log('¡✅ Datos guardados!');
    }
  }
}

menu();
