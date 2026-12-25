// El mundo de la Semilla no.11: el estanque.
import Escenario from "./Escenario";
import Portada from "./Portada";
import Lectura from "./Lectura";
import Pelota from "./Pelota";
import Emocion from "./Emocion";
import Escribe from "./Escribe";
import Hojas from "./Hojas";
import MetaValor from "./MetaValor";
import MiBrujula from "./MiBrujula";
import Mision from "./Mision";
import Final from "./Final";
import Completada from "./Completada";

export const ESTANQUE = {
  Escenario,
  Completada,
  piezas: { portada: Portada, lectura: Lectura, pelota: Pelota, emocion: Emocion, escribe: Escribe, hojas: Hojas, metaValor: MetaValor, brujula: MiBrujula, mision: Mision, final: Final },
};
