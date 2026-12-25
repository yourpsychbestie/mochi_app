// La calle de las ventanitas (Semilla no.14): cada quien se asoma a la suya, y se va abriendo poco a poco.
import Escenario from "./Escenario";
import Completada from "./Completada";
import Portada from "./Portada";
import Lectura from "./Lectura";
import Facilidad from "./Facilidad";
import { Frenos, Necesito } from "./Elegir";
import Responder from "./Responder";
import Ciclo from "./Ciclo";
import Ventanita from "./Ventanita";
import Mision from "./Mision";
import Final from "./Final";

export const CALLE = { Escenario, Completada, piezas: { portada: Portada, lectura: Lectura, facilidad: Facilidad, frenos: Frenos, responder: Responder, ciclo: Ciclo, ventanita: Ventanita, necesito: Necesito, mision: Mision, final: Final } };
