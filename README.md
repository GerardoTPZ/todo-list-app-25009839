# To-do List App (TareasApp 25009839)

Aplicación móvil web (React + Ionic) para gestionar tareas pendientes.
Proyecto final del curso Introducción al desarrollo de aplicaciones móviles.

## Pantallas
1. **Inicio**: resumen de tareas pendientes y completadas.
2. **Agregar tarea**: nombre, descripción y tipo (Trabajo, Casa, Negocios).
3. **Lista de tareas**: pendientes y completadas; marcar como completada y eliminar.
4. **Detalle**: título, descripción, tipo y estado de la tarea.

Las tareas se guardan en el navegador (localStorage), así que persisten al recargar.

## Cómo probar
```
npm install
npm run dev
```
Abrir la dirección que muestra la consola (por lo general http://localhost:5173).

Alternativa sin instalar nada: abrir el archivo `tareasapp.html` (versión en un
solo archivo) directamente en el navegador.

## Estructura
- `src/App.tsx`  : las cuatro pantallas y la navegación.
- `src/store.ts` : modelo de tarea y persistencia en localStorage.
- `src/theme.css`: estilos.
