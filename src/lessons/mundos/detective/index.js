// El mundo de la Semilla no.10: "Detectives de ideas" (un tablero de corcho con hilo rojo).
import Escenario from "./Escenario";
import Portada from "./Portada";
import Visto from "./Visto";
import Trucos from "./Trucos";
import Atrapa from "./Atrapa";
import Ejemplo from "./Ejemplo";
import Caso from "./Caso";
import Pistas from "./Pistas";
import Sobres from "./Sobres";
import Cierre from "./Cierre";
import Rutina from "./Rutina";
import Final from "./Final";
import Casos from "./Casos";

export const DETECTIVE = {
  Escenario,
  Casos, // al volver a abrirla ya terminada
  piezas: { portada: Portada, visto: Visto, trucos: Trucos, atrapa: Atrapa, ejemplo: Ejemplo, caso: Caso, pistas: Pistas, sobres: Sobres, cierre: Cierre, rutina: Rutina, final: Final },
};
