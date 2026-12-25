// Cada quien viste a su panda. El clóset (`accessories`) es de los dos; `vestuario` dice qué trae cada quien.
// true = puesto, "owned" = guardado.
import { ponerPrenda } from "../components/TiendaArt";

export const LADO_DE = { owner: "a", partner: "b" };

// Quien todavía no se ha cambiado sigue con la ropa de antes, que era una sola para los dos
export const ropaDe = (accessories, vestuario, rol) => vestuario?.[rol] || accessories || {};

// Lo que se quita queda como "owned" y no se borra: la nube junta los cambios y lo borrado regresaría
export const cambiarPrenda = (ropa, id) => (ropa?.[id] === true ? { ...ropa, [id]: "owned" } : ponerPrenda(ropa, id));

export const guardarEnCloset = (accessories, id) => ({ ...accessories, [id]: "owned" });
