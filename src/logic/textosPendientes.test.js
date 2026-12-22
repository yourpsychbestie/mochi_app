// Ningún TODO_TEXTO puede llegar a la pantalla. Solo se permite en los campos que la app oculta cuando faltan.
import { describe, it, expect } from "vitest";
import { TODO_TEXTO } from "../lessons/textos";

const OCULTOS = new Set(["razones", "equivocada", "extremos", "investigacionesTitulo", "borrar", "ver"]);
const configs = import.meta.glob("../lessons/*.config.js", { eager: true });

const buscar = (v, ruta, out, vistos) => {
  if (v === TODO_TEXTO) out.push(ruta);
  else if (v && typeof v === "object" && !vistos.has(v)) {
    vistos.add(v);
    Object.entries(v).forEach(([k, x]) => { if (!OCULTOS.has(k)) buscar(x, `${ruta}.${k}`, out, vistos); });
  }
  return out;
};

describe("textos pendientes", () => {
  it("encuentra las semillas", () => expect(Object.keys(configs).length).toBeGreaterThan(10));
  Object.entries(configs).forEach(([archivo, mod]) => {
    it(`${archivo} no muestra TODO_TEXTO`, () => {
      const out = Object.entries(mod).filter(([k]) => k !== "TODO_TEXTO")
        .flatMap(([k, v]) => buscar(v, k, [], new Set()));
      expect(out).toEqual([]);
    });
  });
});
