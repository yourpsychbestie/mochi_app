import { describe, it, expect } from "vitest";
import { OBJETOS, PANDAS, CASITA, FLORES, MAPA } from "../components/jardinMapa.config";
import { CUARTOS } from "../content/casa";

// Con todo comprado nada debe encimarse. Se comparan los recuadros; se permite un roce mínimo
// porque los dibujos son redondeados y no llenan su recuadro.
const caja = (id, o) => ({ id, x0: o.x - o.w / 2, x1: o.x + o.w / 2, y0: o.y - o.h, y1: o.y, area: o.w * o.h });
const choque = (a, b) => {
  const w = Math.min(a.x1, b.x1) - Math.max(a.x0, b.x0), h = Math.min(a.y1, b.y1) - Math.max(a.y0, b.y0);
  return w > 0 && h > 0 ? (w * h) / Math.min(a.area, b.area) : 0;
};
const encimados = (cajas, permitido = () => false) => cajas.flatMap((a, i) => cajas.slice(i + 1)
  .filter(b => !permitido(a.id, b.id) && choque(a, b) > 0.04).map(b => `${a.id} + ${b.id} (${Math.round(choque(a, b) * 100)}%)`));
const pandas = ({ x, y }, h) => caja("pandas", { x, y, w: h * 1.139, h });

describe("acomodo con todo puesto", () => {
  const objetos = Object.entries(OBJETOS).filter(([id, o]) => !o.aparte && id !== "tina").map(([id, o]) => caja(id, o));

  it("jardín: nada se encima", () => {
    const lago = ["pond", "lotus_pad", "koi1", "koi2", "lotus1", "lotus2", "bridge"];
    const permitido = (a, b) => (lago.includes(a) && lago.includes(b) && [a, b].some(x => x === "pond")) // van dentro o cruzan el lago
      || [a, b].sort().join() === "heart_gate,pandas"; // los pandas van bajo el arco
    expect(encimados([...objetos, pandas(PANDAS, PANDAS.h), caja("casita", CASITA)], permitido)).toEqual([]);
  });
  it("jardín: las flores que salen al florecer caen en pasto libre", () => {
    const todo = [...objetos, pandas(PANDAS, PANDAS.h), caja("casita", CASITA)];
    FLORES.forEach(([x, y]) => {
      const f = caja(`flores ${x},${y}`, { x, y, w: 92, h: 64 });
      expect(todo.filter(o => o.id !== "heart_gate" && choque(f, o) > 0.04).map(o => `${f.id} + ${o.id}`)).toEqual([]);
      expect(f.x0 >= 0 && f.x1 <= MAPA.w && f.y1 <= MAPA.h).toBe(true);
    });
  });
  it("casita: en cada cuarto nada se encima", () => {
    CUARTOS.forEach(c => {
      // los tapetes (capa 1) van debajo de todo
      const cajas = c.muebles.filter(m => m.capa !== 1).flatMap(m => m.en.map(([x, y]) => caja(m.id, { x, y, w: m.w, h: m.h })));
      expect(encimados([...cajas, pandas(c.pandas, 182)]), c.nombre).toEqual([]);
    });
  });
});
