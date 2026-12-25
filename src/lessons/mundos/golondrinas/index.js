// El mundo de la Semilla no.7: "Golondrinas en tu ventana".
import Escenario from "./Escenario";
import Portada from "./Portada";
import Descubrir from "./Descubrir";
import Nido from "./Nido";
import Llamaditos from "./Llamaditos";
import Aviso from "./Aviso";
import Habito from "./Habito";
import Final from "./Final";
import Completada from "./Completada";

export const GOLONDRINAS = {
  Escenario,
  Completada,
  piezas: { portada: Portada, descubrir: Descubrir, nido: Nido, llamaditos: Llamaditos, aviso: Aviso, habito: Habito, final: Final },
};
