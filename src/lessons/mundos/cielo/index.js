// El mundo de "Gestos de diario" (semilla9, se ve como no.8), su día de sol a luna.
// `nube` y `juego` no se usan desde el 27 dic 2026.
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
