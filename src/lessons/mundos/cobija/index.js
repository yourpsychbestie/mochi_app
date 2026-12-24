// El mundo de la Semilla no.5: "Nuestra cobija".
import Escenario from "./Escenario";
import Portada from "./Portada";
import Parches from "./Parches";
import Momentos from "./Momentos";
import Dialogo from "./Dialogo";
import { Chimenea, Consejo, Cierre } from "./Hogar";
import Gesto from "./Gesto";
import Final from "./Final";
import Completada from "./Completada";

export const COBIJA = {
  Escenario,
  Completada,
  piezas: { portada: Portada, parches: Parches, momentos: Momentos, dialogo: Dialogo, chimenea: Chimenea, consejo: Consejo, cierre: Cierre, gesto: Gesto, final: Final },
};
