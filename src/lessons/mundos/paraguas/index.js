// El mundo de la Semilla no.15: el paraguas. Comparte con el puente (Semilla no.6) la pantalla del hábito y sus piezas de interfaz.
import Escenario from "./Escenario";
import Portada from "./Portada";
import Nubes from "./Nubes";
import Aguacero from "./Aguacero";
import Diferencia from "./Diferencia";
import Ayuda from "./Ayuda";
import Tampoco from "./Tampoco";
import Gesto from "../puente/Gesto";
import Final from "./Final";
import Completada from "./Completada";

export const PARAGUAS = {
  Escenario,
  Completada,
  piezas: { portada: Portada, nubes: Nubes, aguacero: Aguacero, diferencia: Diferencia, ayuda: Ayuda, tampoco: Tampoco, gesto: Gesto, final: Final },
};
