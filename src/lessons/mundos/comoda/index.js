// El mundo de la Semilla no.3: "La cómoda de los detalles".
import Escenario from "./Escenario";
import Portada from "./Portada";
import Cajones from "./Cajones";
import Juego from "./Juego";
import Envuelve from "./Envuelve";
import Frenos from "./Frenos";
import Cuando from "./Cuando";
import Final from "./Final";

export const COMODA = {
  Escenario,
  piezas: { portada: Portada, cajones: Cajones, juego: Juego, envuelve: Envuelve, frenos: Frenos, cuando: Cuando, final: Final },
};
