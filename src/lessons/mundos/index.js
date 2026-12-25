// Mundos de las semillas: cada semilla puede pasar en su propio lugar (config.mundo).
// Un mundo = { Escenario, piezas }. Una pantalla con `pieza` se dibuja con esa pieza dentro del Escenario;
// sin `pieza` (o sin mundo) se dibuja como siempre. La lógica, lo que se guarda y los botones no cambian.
import { COCINA } from "./cocina";
import { COMODA } from "./comoda";
import { JACARANDA } from "./jacaranda";
import { FUERTE } from "./fuerte";
import { CASITA } from "./casita";
import { COBIJA } from "./cobija";
import { DETECTIVE } from "./detective";
import { GOLONDRINAS } from "./golondrinas";
import { COCHINITO } from "./cochinito";
import { PUENTE } from "./puente";
import { CIELO } from "./cielo";
import { PARAGUAS } from "./paraguas";
import { ESTANQUE } from "./estanque";
import { CLIMA } from "./clima";
import { CALLE } from "./calle";

// La cocina (Semilla no.13) y la jacaranda (Semilla no.1): aprobadas por Johana el 23 dic 2026. También el fuerte (Semilla no.2).
// La casita (Semilla no.4) y la cobija (Semilla no.5): aprobadas el 24 dic 2026.
// La cómoda (Semilla no.3) y el cielo (Semilla no.9): aprobados el 24 dic 2026.
// El puente (Semilla no.6): aprobado el 24 dic 2026.
// El cochinito (Semilla no.8): aprobado el 24 dic 2026.
// Las golondrinas (Semilla no.7): aprobadas el 24 dic 2026.
// Los detectives (Semilla no.10): aprobados el 24 dic 2026.
// El paraguas (Semilla no.15): aprobado el 24 dic 2026.
// El estanque (Semilla no.11) y el clima (Semilla no.12): aprobados el 24 dic 2026.
// La calle (Semilla no.14): aprobada el 24 dic 2026.
const MUNDOS = { calle: CALLE, clima: CLIMA, estanque: ESTANQUE, detective: DETECTIVE, comoda: COMODA, cocina: COCINA, jacaranda: JACARANDA, fuerte: FUERTE, casita: CASITA, cobija: COBIJA, puente: PUENTE, cielo: CIELO, cochinito: COCHINITO, golondrinas: GOLONDRINAS, paraguas: PARAGUAS };

export const mundoDe = config => MUNDOS[config?.mundo] || null;
export const piezaDe = (config, p) => mundoDe(config)?.piezas[p?.pieza] || null;
