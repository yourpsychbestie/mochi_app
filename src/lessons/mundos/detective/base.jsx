// Piezas que comparten las pantallas del detective: tablero, alfileres, hilo, nubecitas, campos y escala.
import React, { useEffect, useRef } from "react";
import { T, LockIcon } from "../../ui";
import { conNombre } from "../../componentes/base";
import { nombreO } from "../../../logic/jacaranda";
import { C as BASE, Palomita } from "../jacaranda/dibujos";
import { Encabezado as Titulo, Ficha } from "../jacaranda/base";

export const C = { ...BASE, menta: "#A5E0D6", marco: "#D99A5E", corcho: "#FBDCA8", amarillo: "#FFD97A", durazno: "#F7A58F", rosaClaro: "#FFE0EA", hilo: "#E2477C", gris: "#908A9B" };
export const NIVEL = ["#D6EDC8", "#B5D6A4", "#FFD97A", "#F7A58F", "#E8608C"];
export const PANDA = n => `/lessons/detective/${n}.webp`;
export const letra = { fontFamily: T.fontTitle, fontWeight: 800, color: C.tinta };
export const conPareja = (t, nombre) => conNombre(t, nombreO(nombre));

// Un texto puede venir en renglones: ["Dura unos 8 minutos.", "Lo que escribas…"]
export const Renglones = ({ children }) => (Array.isArray(children) ? children.map(x => <span key={x} style={{ display: "block" }}>{x}</span>) : children);
export const Encabezado = ({ titulo, children }) => <Titulo titulo={titulo}><Renglones>{children}</Renglones></Titulo>;

export const Alfiler = ({ color = C.fuerte, style }) => (
  <span aria-hidden="true" style={{ position: "absolute", left: "50%", top: -8, width: 14, height: 14, marginLeft: -7, boxSizing: "border-box", borderRadius: "50%", border: `2.2px solid ${C.linea}`, background: color, zIndex: 2, ...style }} />
);
export const Tablero = ({ children, style }) => (
  <div style={{ width: "calc(100% - 24px)", maxWidth: 440, boxSizing: "border-box", margin: "0 auto", padding: 10, borderRadius: 24, border: `2.6px solid ${C.linea}`, background: C.marco }}>
    <div style={{ boxSizing: "border-box", padding: "16px 9px 12px", borderRadius: 15, border: `2.2px solid ${C.linea}`, background: C.corcho, ...style }}>{children}</div>
  </div>
);
export const Papel = ({ color = "#fff", children, style, ...x }) => (
  <div {...x} style={{ position: "relative", minWidth: 0, boxSizing: "border-box", borderRadius: 15, border: `2.2px solid ${C.linea}`, background: color, ...style }}>{children}</div>
);

const CARAS = {
  enojo: { fondo: C.gris, cejas: "M19 15L27 19M45 15L37 19", boca: "M28 30Q32 25.5 36 30" },
  triste: { fondo: "#A9D3EE", boca: "M28 30Q32 25.5 36 30" },
  duda: { fondo: "#C9B3EC", boca: "M28 28.5H36" },
  calma: { fondo: "#F9B6CC", boca: "M26 25.5Q32 33 38 25.5" },
};
export const Nubecita = ({ animo = "enojo", ancho = 46, style }) => {
  const c = CARAS[animo] || CARAS.duda;
  return (
    <svg viewBox="-1.5 -1.5 67 45" width={ancho} aria-hidden="true" style={{ display: "block", flexShrink: 0, ...style }}>
      <g stroke={C.linea} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14 41C-3 41 -4 17 14 17C15 -5 49 -5 50 17C68 17 67 41 50 41Z" fill={c.fondo} />
        {c.cejas && <path d={c.cejas} fill="none" />}<path d={c.boca} fill="none" />
      </g>
      <circle cx="23" cy="23" r="3" fill={C.linea} /><circle cx="41" cy="23" r="3" fill={C.linea} />
    </svg>
  );
};
export const Lentes = ({ color = "#fff", ancho = 50 }) => (
  <svg viewBox="0 0 50 22" width={ancho} aria-hidden="true" style={{ display: "block", flexShrink: 0 }}><g fill={color} stroke={C.linea} strokeWidth="2.4"><path d="M20 11H30" /><circle cx="11" cy="11" r="9" /><circle cx="39" cy="11" r="9" /></g></svg>
);

export const Consejo = ({ children, ...x }) => <div {...x} style={{ marginTop: 12, padding: "11px 14px", borderRadius: 15, background: C.rosaClaro, textAlign: "center", ...letra, fontSize: 15, lineHeight: 1.3 }}><Renglones>{children}</Renglones></div>;
export const SoloTu = ({ children }) => (
  <div style={{ display: "flex", justifyContent: "center", marginTop: 10 }}>
    <span style={{ display: "inline-flex", alignItems: "center", gap: 6, padding: "3px 13px", borderRadius: 14, background: "#fff", color: C.tinta, fontSize: 13.5, fontWeight: 700 }}><LockIcon /> {children}</span>
  </div>
);
export const Instruccion = ({ children, ...x }) => <p {...x} style={{ margin: "-6px 0 11px", textAlign: "center", color: C.tinta2, fontSize: 14.5, fontWeight: 700, lineHeight: 1.3 }}>{children}</p>;

// Opción con palomita en la esquina
export const Opcion = ({ on, children, style, ...x }) => (
  <span style={{ position: "relative", display: "grid", minWidth: 0, ...style }}>
    <Ficha role="radio" aria-checked={on} orilla={on} {...x}>{children}</Ficha>
    {on && <Palomita size={25} style={{ position: "absolute", top: -9, right: -6, pointerEvents: "none" }} />}
  </span>
);
export const Pares = ({ children, ...x }) => <div {...x} style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>{children}</div>;

// Campo que crece con lo que se escribe. Enter no hace renglón: termina
export const Campo = React.forwardRef(function Campo({ valor, onCambio, onListo, etiqueta, placeholder, max, fondo = "#fff", borde = true, centro, autoFocus }, ref) {
  const propio = useRef(null);
  const el = ref || propio;
  useEffect(() => { const t = el.current; if (t) { t.style.height = "auto"; t.style.height = `${t.scrollHeight}px`; } }, [valor]);
  return (
    <div className="md-campo" style={{ boxSizing: "border-box", display: "flex", alignItems: "center", minHeight: 46, borderRadius: 13, border: borde ? `2.2px solid ${C.linea}` : "none", background: fondo }}>
      <textarea ref={el} rows={1} value={valor || ""} maxLength={max} autoFocus={autoFocus} placeholder={placeholder} aria-label={etiqueta} enterKeyHint="done"
        onChange={e => onCambio(e.target.value.replace(/\n/g, " "))} onKeyDown={e => { if (e.key === "Enter") { e.preventDefault(); (onListo || (() => e.currentTarget.blur()))(); } }}
        style={{ flex: 1, width: "100%", minWidth: 0, boxSizing: "border-box", padding: "9px 13px", border: "none", outline: "none", resize: "none", overflow: "hidden", background: "transparent", color: C.tinta, fontFamily: T.font, fontSize: 16, fontWeight: 700, lineHeight: 1.35, textAlign: centro ? "center" : "left" }} />
    </div>
  );
});

export const Escala = ({ p, valor, onElegir, id }) => (
  <>
    <div role="radiogroup" aria-labelledby={id} style={{ display: "flex", justifyContent: "space-between", maxWidth: 310, margin: "0 auto" }}>
      {p.niveles.map((n, i) => {
        const on = valor === n;
        return (
          <button key={n} type="button" role="radio" aria-checked={on} aria-label={`${n}${i === 0 ? `, ${p.extremos[0]}` : i === p.niveles.length - 1 ? `, ${p.extremos[1]}` : ""}`} onClick={() => onElegir(n)} className="ml-press"
            style={{ width: 48, height: 48, padding: 0, boxSizing: "border-box", borderRadius: "50%", border: on ? `4px solid ${C.tinta}` : `2.2px solid ${C.linea}`, background: NIVEL[i], ...letra, fontSize: on ? 21 : 17, transform: on ? "scale(1.06)" : "scale(.9)", transition: "transform .15s", cursor: "pointer" }}>{n}</button>
        );
      })}
    </div>
    <div aria-hidden="true" style={{ display: "flex", justifyContent: "space-between", maxWidth: 326, margin: "3px auto 0", color: C.tinta2, fontSize: 13.5, fontWeight: 700 }}>{p.extremos.map(x => <span key={x}>{x}</span>)}</div>
  </>
);
