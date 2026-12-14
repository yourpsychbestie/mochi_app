import { useEffect, useState } from "react";

// Alto realmente visible (sin el teclado). Las pantallas completas se ajustan a él
// para que el teclado del iPhone no empuje el botón de regresar fuera de la vista.
export function usePantallaVisible() {
  const [caja, setCaja] = useState({ top: 0, bottom: 0 });
  useEffect(() => {
    const vv = window.visualViewport;
    if (!vv) return undefined;
    const medir = () => {
      if (vv.scale > 1.01) return; // zoom con los dedos: no es el teclado
      setCaja({ top: vv.offsetTop, height: vv.height });
    };
    medir();
    vv.addEventListener("resize", medir);
    vv.addEventListener("scroll", medir);
    return () => { vv.removeEventListener("resize", medir); vv.removeEventListener("scroll", medir); };
  }, []);
  return caja;
}
