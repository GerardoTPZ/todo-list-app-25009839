import { useState, useEffect } from 'react';
import {
  IonApp, IonHeader, IonToolbar, IonTitle, IonContent, IonButtons, IonButton, IonIcon,
  IonInput, IonTextarea, IonSelect, IonSelectOption, IonItem, IonLabel, IonCheckbox,
} from '@ionic/react';
import {
  arrowBackOutline, addCircleOutline, listOutline, trashOutline, checkmarkCircle,
  ellipseOutline, briefcaseOutline, homeOutline, cashOutline, chevronForwardOutline, documentTextOutline,
} from 'ionicons/icons';
import { Tarea, TipoTarea, TIPOS, leerTareas, guardarTareas, nuevoId } from './store';

type Vista =
  | { name: 'inicio' }
  | { name: 'agregar' }
  | { name: 'lista' }
  | { name: 'detalle'; id: string };

const NOMBRE = 'Gerardo Pérez';
const CARNET = '25009839';

const ICONO_TIPO: Record<TipoTarea, string> = {
  Trabajo: briefcaseOutline, Casa: homeOutline, Negocios: cashOutline,
};

export default function App() {
  const [tareas, setTareas] = useState<Tarea[]>([]);
  const [vista, setVista] = useState<Vista>({ name: 'inicio' });

  useEffect(() => { setTareas(leerTareas()); }, []);
  useEffect(() => { guardarTareas(tareas); }, [tareas]);

  const agregar = (t: Omit<Tarea, 'id' | 'completada'>) =>
    setTareas((xs) => [{ ...t, id: nuevoId(), completada: false }, ...xs]);
  const alternar = (id: string) =>
    setTareas((xs) => xs.map((t) => (t.id === id ? { ...t, completada: !t.completada } : t)));
  const eliminar = (id: string) => setTareas((xs) => xs.filter((t) => t.id !== id));

  return (
    <IonApp>
      {vista.name === 'inicio' && (
        <Inicio tareas={tareas} ir={setVista} />
      )}
      {vista.name === 'agregar' && (
        <Agregar onGuardar={(t) => { agregar(t); setVista({ name: 'lista' }); }}
                 onVolver={() => setVista({ name: 'inicio' })} />
      )}
      {vista.name === 'lista' && (
        <Lista tareas={tareas} onAlternar={alternar} onEliminar={eliminar}
               onAbrir={(id) => setVista({ name: 'detalle', id })}
               onVolver={() => setVista({ name: 'inicio' })}
               onAgregar={() => setVista({ name: 'agregar' })} />
      )}
      {vista.name === 'detalle' && (
        <Detalle tarea={tareas.find((t) => t.id === vista.id)}
                 onAlternar={alternar} onEliminar={(id) => { eliminar(id); setVista({ name: 'lista' }); }}
                 onVolver={() => setVista({ name: 'lista' })} />
      )}
    </IonApp>
  );
}

function Barra({ titulo, volver, children }: { titulo: string; volver?: () => void; children?: any }) {
  return (
    <IonHeader>
      <IonToolbar className="barra">
        {volver && (
          <IonButtons slot="start">
            <IonButton onClick={volver}><IonIcon icon={arrowBackOutline} slot="icon-only" /></IonButton>
          </IonButtons>
        )}
        <IonTitle>{titulo}</IonTitle>
        {children}
      </IonToolbar>
    </IonHeader>
  );
}

// -------------------------------------------------------------- Pantalla Inicio
function Inicio({ tareas, ir }: { tareas: Tarea[]; ir: (v: Vista) => void }) {
  const pendientes = tareas.filter((t) => !t.completada).length;
  const completadas = tareas.filter((t) => t.completada).length;
  return (
    <>
      <Barra titulo="TareasApp" />
      <IonContent className="fondo ion-padding">
        <div className="inicio-cab">
          <h1>Mis tareas</h1>
          <p>{NOMBRE} · Carné {CARNET}</p>
        </div>
        <div className="resumen">
          <div className="tarjeta-num pend">
            <div className="num">{pendientes}</div>
            <div className="etq">Pendientes</div>
          </div>
          <div className="tarjeta-num comp">
            <div className="num">{completadas}</div>
            <div className="etq">Completadas</div>
          </div>
        </div>
        <IonButton expand="block" className="btn-primario" onClick={() => ir({ name: 'agregar' })}>
          <IonIcon icon={addCircleOutline} slot="start" /> Agregar tarea
        </IonButton>
        <IonButton expand="block" fill="outline" className="btn-sec" onClick={() => ir({ name: 'lista' })}>
          <IonIcon icon={listOutline} slot="start" /> Ver lista de tareas
        </IonButton>
      </IonContent>
    </>
  );
}

// -------------------------------------------------------------- Pantalla Agregar
function Agregar({ onGuardar, onVolver }: {
  onGuardar: (t: { titulo: string; descripcion: string; tipo: TipoTarea }) => void;
  onVolver: () => void;
}) {
  const [titulo, setTitulo] = useState('');
  const [descripcion, setDescripcion] = useState('');
  const [tipo, setTipo] = useState<TipoTarea>('Trabajo');
  const [error, setError] = useState('');

  const guardar = () => {
    if (!titulo.trim()) { setError('El nombre de la tarea es obligatorio.'); return; }
    onGuardar({ titulo: titulo.trim(), descripcion: descripcion.trim(), tipo });
  };

  return (
    <>
      <Barra titulo="Agregar tarea" volver={onVolver} />
      <IonContent className="fondo ion-padding">
        <div className="form">
          <IonItem lines="full">
            <IonLabel position="stacked">Nombre de la tarea</IonLabel>
            <IonInput value={titulo} placeholder="Ej. Entregar proyecto"
              onIonInput={(e) => setTitulo(e.detail.value ?? '')} />
          </IonItem>
          <IonItem lines="full">
            <IonLabel position="stacked">Descripción</IonLabel>
            <IonTextarea value={descripcion} autoGrow placeholder="Detalle de la tarea"
              onIonInput={(e) => setDescripcion(e.detail.value ?? '')} />
          </IonItem>
          <IonItem lines="full">
            <IonLabel position="stacked">Tipo</IonLabel>
            <IonSelect value={tipo} interface="popover"
              onIonChange={(e) => setTipo(e.detail.value)}>
              {TIPOS.map((t) => <IonSelectOption key={t} value={t}>{t}</IonSelectOption>)}
            </IonSelect>
          </IonItem>
          {error && <p className="error">{error}</p>}
          <IonButton expand="block" className="btn-primario" onClick={guardar}>Guardar tarea</IonButton>
        </div>
      </IonContent>
    </>
  );
}

// -------------------------------------------------------------- Pantalla Lista
function Lista({ tareas, onAlternar, onEliminar, onAbrir, onVolver, onAgregar }: {
  tareas: Tarea[]; onAlternar: (id: string) => void; onEliminar: (id: string) => void;
  onAbrir: (id: string) => void; onVolver: () => void; onAgregar: () => void;
}) {
  const pendientes = tareas.filter((t) => !t.completada);
  const completadas = tareas.filter((t) => t.completada);

  const fila = (t: Tarea) => (
    <div key={t.id} className={'fila' + (t.completada ? ' hecha' : '')}>
      <button className="check" onClick={() => onAlternar(t.id)} aria-label="Completar">
        <IonIcon icon={t.completada ? checkmarkCircle : ellipseOutline} />
      </button>
      <div className="fila-centro" onClick={() => onAbrir(t.id)}>
        <div className="fila-titulo">{t.titulo}</div>
        <div className="fila-tipo"><IonIcon icon={ICONO_TIPO[t.tipo]} /> {t.tipo}</div>
      </div>
      <button className="borrar" onClick={() => onEliminar(t.id)} aria-label="Eliminar">
        <IonIcon icon={trashOutline} />
      </button>
      <IonIcon className="fila-flecha" icon={chevronForwardOutline} onClick={() => onAbrir(t.id)} />
    </div>
  );

  return (
    <>
      <Barra titulo="Lista de tareas" volver={onVolver}>
        <IonButtons slot="end">
          <IonButton onClick={onAgregar}><IonIcon icon={addCircleOutline} slot="icon-only" /></IonButton>
        </IonButtons>
      </Barra>
      <IonContent className="fondo">
        <div className="lista-wrap">
          <h3 className="seccion">Pendientes ({pendientes.length})</h3>
          {pendientes.length === 0 && <p className="vacio">No hay tareas pendientes.</p>}
          {pendientes.map(fila)}
          {completadas.length > 0 && <h3 className="seccion">Completadas ({completadas.length})</h3>}
          {completadas.map(fila)}
        </div>
      </IonContent>
    </>
  );
}

// -------------------------------------------------------------- Pantalla Detalle
function Detalle({ tarea, onAlternar, onEliminar, onVolver }: {
  tarea?: Tarea; onAlternar: (id: string) => void; onEliminar: (id: string) => void; onVolver: () => void;
}) {
  if (!tarea) { return (<><Barra titulo="Detalle" volver={onVolver} /><IonContent className="fondo ion-padding"><p>Tarea no encontrada.</p></IonContent></>); }
  return (
    <>
      <Barra titulo="Detalle de la tarea" volver={onVolver} />
      <IonContent className="fondo ion-padding">
        <div className="detalle">
          <div className={'estado ' + (tarea.completada ? 'ok' : 'pend')}>
            <IonIcon icon={tarea.completada ? checkmarkCircle : ellipseOutline} />
            {tarea.completada ? 'Completada' : 'Pendiente'}
          </div>
          <h1 className="det-titulo">{tarea.titulo}</h1>
          <div className="det-campo"><IonIcon icon={ICONO_TIPO[tarea.tipo]} /> <b>Tipo:</b> {tarea.tipo}</div>
          <div className="det-campo det-desc"><IonIcon icon={documentTextOutline} /> <b>Descripción:</b></div>
          <p className="det-texto">{tarea.descripcion || 'Sin descripción.'}</p>

          <IonButton expand="block" className="btn-primario" onClick={() => onAlternar(tarea.id)}>
            {tarea.completada ? 'Marcar como pendiente' : 'Marcar como completada'}
          </IonButton>
          <IonButton expand="block" fill="outline" color="danger" onClick={() => onEliminar(tarea.id)}>
            <IonIcon icon={trashOutline} slot="start" /> Eliminar tarea
          </IonButton>
        </div>
      </IonContent>
    </>
  );
}
