// Modelo de una tarea
export type TipoTarea = 'Trabajo' | 'Casa' | 'Negocios';

export interface Tarea {
  id: string;
  titulo: string;
  descripcion: string;
  tipo: TipoTarea;
  completada: boolean;
}

export const TIPOS: TipoTarea[] = ['Trabajo', 'Casa', 'Negocios'];

const CLAVE = 'tareas_25009839';

// Tareas de ejemplo para la primera vez que se abre la app.
const EJEMPLO: Tarea[] = [
  { id: 't1', titulo: 'Entregar proyecto final', descripcion: 'Subir la app y el PDF a la plataforma del curso.', tipo: 'Trabajo', completada: false },
  { id: 't2', titulo: 'Comprar víveres', descripcion: 'Leche, huevos, frutas y pan para la semana.', tipo: 'Casa', completada: false },
  { id: 't3', titulo: 'Enviar cotización a cliente', descripcion: 'Preparar y enviar la cotización del nuevo servicio.', tipo: 'Negocios', completada: false },
  { id: 't4', titulo: 'Estudiar para el examen', descripcion: 'Repasar los temas de desarrollo móvil.', tipo: 'Trabajo', completada: true },
];

// Lee las tareas guardadas (o las de ejemplo la primera vez).
export function leerTareas(): Tarea[] {
  try {
    const raw = localStorage.getItem(CLAVE);
    if (raw) return JSON.parse(raw) as Tarea[];
  } catch { /* almacenamiento no disponible */ }
  return EJEMPLO;
}

// Guarda las tareas.
export function guardarTareas(tareas: Tarea[]): void {
  try {
    localStorage.setItem(CLAVE, JSON.stringify(tareas));
  } catch { /* almacenamiento no disponible */ }
}

export function nuevoId(): string {
  return 't' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
}
