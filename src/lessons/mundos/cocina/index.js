// La cocina de la Semilla no.13: "El cafecito para platicar".
import Escenario from "./Escenario";
import Portada from "./Portada";
import LecturaCocina from "./LecturaCocina";
import JuegoCocina from "./JuegoCocina";
import Tazas from "./Tazas";
import Frascos from "./Frascos";
import EscribirHojita from "./EscribirHojita";
import MensajeListo from "./MensajeListo";
import Ollitas from "./Ollitas";
import Refri from "./Refri";
import Sembrada from "./Sembrada";
import Completada from "./Completada";
import { Hojita } from "./piezas";

export const COCINA = {
  Escenario, Hojita, Completada, puntos: true, // su marco ya lleva los puntitos de avance
  piezas: { portada: Portada, lectura: LecturaCocina, juego: JuegoCocina, tazas: Tazas, frascos: Frascos, escribir: EscribirHojita, mensaje: MensajeListo, ollitas: Ollitas, refri: Refri, sembrada: Sembrada },
};
