import { describe, it, expect } from "vitest";
import { FOTO_MAX_BYTES, INTENTOS_FOTO, medidasFoto, pesoDataUrl, comprimirHastaCaber } from "./fotos";

const url = (bytes) => "data:image/jpeg;base64," + Buffer.alloc(bytes).toString("base64");

describe("fotos de momentos", () => {
  it("reduce al lado mayor sin deformar", () => {
    expect(medidasFoto(4000, 3000, 640)).toEqual({ w: 640, h: 480 });
    expect(medidasFoto(3000, 4000, 640)).toEqual({ w: 480, h: 640 });
  });

  it("no agranda fotos chicas ni deja un lado en cero", () => {
    expect(medidasFoto(200, 100, 640)).toEqual({ w: 200, h: 100 });
    expect(medidasFoto(10000, 2, 640)).toEqual({ w: 640, h: 1 });
  });

  it("calcula el peso real de la imagen", () => {
    for (const n of [1, 2, 3, 1000]) expect(pesoDataUrl(url(n))).toBe(n);
  });

  it("se queda con el primer intento que cabe", () => {
    const pesos = [90000, 60000, 40000, 20000];
    let i = 0;
    const r = comprimirHastaCaber(() => url(pesos[i++]));
    expect(pesoDataUrl(r)).toBe(40000);
    expect(i).toBe(3);
  });

  it("avisa si nunca cabe o si el teléfono no pudo hacer un JPEG", () => {
    let n = 0;
    expect(() => comprimirHastaCaber(() => { n++; return url(FOTO_MAX_BYTES + 1); })).toThrow();
    expect(n).toBe(INTENTOS_FOTO.length);
    expect(() => comprimirHastaCaber(() => "data:,")).toThrow();
  });
});
