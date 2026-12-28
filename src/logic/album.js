// Reglas del álbum de estampas: qué ganó la pareja y qué falta pegar. Sin React ni Firebase.
// album = { pegadas: { id: 1 | 2 }, premios: { pagina: true } }   (2 = dorada)
import { PAGINAS, BAMBU_SI_YA_LO_TIENEN } from "../content/album";

const largo = v => (Array.isArray(v) ? v.length : 0);

// Todo lo que cuenta es de los dos; nunca se separa por persona
export const contarAlbum = ({ messages, burbuja, conoce, gratitud, momentos, dias, rachaMasLarga } = {}) => ({
  mensajes: largo(messages),
  acuerdos: Object.values(burbuja || {}).filter(a => a?.status === "approved").length,
  preguntas: Object.values(conoce || {}).filter(r => r?.owner || r?.partner).length,
  gracias: largo(gratitud),
  momentos: largo(momentos),
  // Días en total, sin importar huecos. La marca de antes cuenta, para que nadie pierda lo que ya llevaba
  dias: Math.max(new Set((dias || []).filter(d => d?.completed && d.date).map(d => d.date)).size, rachaMasLarga || 0),
});

// 0 = falta, 1 = ganada, 2 = dorada
export function nivelGanado({ gana }, { cuentas = {}, lessonsDone } = {}) {
  if (gana.leccion) {
    const l = lessonsDone?.[gana.leccion];
    return (l?.owner === true ? 1 : 0) + (l?.partner === true ? 1 : 0);
  }
  const n = cuentas[gana.cuenta] || 0;
  return n >= gana.oro ? 2 : n >= gana.n ? 1 : 0;
}

export const nivelPegado = (album, id) => album?.pegadas?.[id] || 0;
export const pegadasDe = (pagina, album) => pagina.estampas.filter(e => nivelPegado(album, e.id)).length;
export const totalPegadas = album => PAGINAS.reduce((n, p) => n + pegadasDe(p, album), 0);
export const TOTAL_ESTAMPAS = PAGINAS.reduce((n, p) => n + p.estampas.length, 0);

// Sobres por abrir, en el orden del álbum; primero las estampas nuevas y luego las doradas
export function sobresPendientes(album, datos) {
  if (!album) return []; // todavía no llega lo guardado: no enseñar sobres que ya abrieron
  const todos = PAGINAS.flatMap((p, pagina) => p.estampas.map(estampa => ({ pagina, estampa, nivel: nivelGanado(estampa, datos), antes: nivelPegado(album, estampa.id) })))
    .filter(s => s.nivel > s.antes);
  return [...todos.filter(s => !s.antes), ...todos.filter(s => s.antes)];
}

export const pegar = (album, id, nivel) => ({ ...album, pegadas: { ...(album?.pegadas || {}), [id]: Math.max(nivel, nivelPegado(album, id)) } });

export const paginaLlena = (pagina, album) => pegadasDe(pagina, album) === pagina.estampas.length;
export const premioPorRecoger = (pagina, album) => paginaLlena(pagina, album) && !album?.premios?.[pagina.id];

// Qué cambia al recoger el premio. null = ya se entregó. Si ya tienen el objeto (puesto o guardado), va en bambú.
export function entregarPremio({ album, garden }, paginaId) {
  const p = PAGINAS.find(x => x.id === paginaId);
  if (!p || album?.premios?.[paginaId]) return null;
  return garden?.[p.premio.item] ? { bambu: BAMBU_SI_YA_LO_TIENEN, item: null } : { bambu: 0, item: p.premio.item };
}

// Pegadas (o vueltas doradas) por la pareja que esta persona aún no ve
export const sinVer = (pagina, album, vistas) => pagina.estampas.filter(e => nivelPegado(album, e.id) > (vistas?.[e.id] || 0)).map(e => e.id);
