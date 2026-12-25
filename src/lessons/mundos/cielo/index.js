// El mundo de la Semilla no.9: "La regla de oro", su día de sol a luna.
import Escenario from "./Escenario";
import Portada from "./Portada";
import Nube from "./Nube";
import Dia from "./Dia";
import Semana from "./Semana";
import Juego from "./Juego";
import Favorito from "./Favorito";
import Gesto from "./Gesto";
import Final from "./Final";
import Completada from "./Completada";

export const CIELO = {
  Escenario,
  Completada,
  piezas: { portada: Portada, nube: Nube, dia: Dia, semana: Semana, juego: Juego, favorito: Favorito, gesto: Gesto, final: Final },
};
