// El mundo de la Semilla no.6: el puente.
import Escenario from "./Escenario";
import Portada from "./Portada";
import Alarma from "./Alarma";
import Rio from "./Rio";
import Resultado from "./Resultado";
import Juego from "./Juego";
import Calma from "./Calma";
import Gesto from "./Gesto";
import Final from "./Final";
import Completada from "./Completada";

export const PUENTE = {
  Escenario,
  Completada,
  piezas: { portada: Portada, alarma: Alarma, rio: Rio, resultado: Resultado, juego: Juego, calma: Calma, gesto: Gesto, final: Final },
};
