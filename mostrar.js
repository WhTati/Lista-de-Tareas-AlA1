
export function mostrarLista(tareas) {
  console.log('\n--- LISTA DE TAREAS ---');
  if (!tareas || tareas.length === 0) {
    console.log('No hay tareas para mostrar.');
    return;
  }

  for (let i = 0; i < tareas.length; i++) {
    const t = tareas[i];
    console.log(`[${i + 1}] ${t.titulo}`); 
  }
}

