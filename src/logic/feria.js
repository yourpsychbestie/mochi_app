// En qué va cada puesto de la feria: "nuevo", "medio" (dejó frases a la mitad) o "listo".
// "¿Qué tanto me conoces?" necesita primero mi propio panda: "falta".
import { PANDAS16_CAT, ADIVINA_CAT } from "../content/pandas16";
import { MITOS_CAT } from "../content/mitos";
import { leer as leerPanda } from "./pandas16";
import { leer as leerMitos } from "./mitos";

const algo = (b) => Object.keys(b || {}).length > 0;

export function estadoFeria({ conoce, rol, borradores = {}, destapado = false }) {
  const otro = rol === "owner" ? "partner" : "owner";
  const pandas = conoce?.[`${PANDAS16_CAT}-0`];
  const tengoPanda = !!leerPanda(pandas?.[rol]);
  const adivine = !!leerPanda(conoce?.[`${ADIVINA_CAT}-0`]?.[rol]);
  const estado = (listo, borrador) => (listo ? "listo" : algo(borrador) ? "medio" : "nuevo");
  return {
    pandas: estado(tengoPanda, borradores.pandas),
    conoces: !tengoPanda ? "falta" : estado(adivine || (destapado && !!leerPanda(pandas?.[otro])), borradores.conoces),
    mito: estado(!!leerMitos(conoce?.[`${MITOS_CAT}-0`]?.[rol]), borradores.mito),
  };
}
