// Mundos de las semillas: cada semilla puede pasar en su propio lugar (config.mundo).
// Un mundo = { Escenario, piezas }. Una pantalla con `pieza` se dibuja con esa pieza dentro del Escenario;
// sin `pieza` (o sin mundo) se dibuja como siempre. La lógica, lo que se guarda y los botones no cambian.
import { COCINA } from "./cocina";

// La cocina: aprobada por Johana el 23 dic 2026.
const MUNDOS = { cocina: COCINA };

export const mundoDe = config => MUNDOS[config?.mundo] || null;
export const piezaDe = (config, p) => mundoDe(config)?.piezas[p?.pieza] || null;
