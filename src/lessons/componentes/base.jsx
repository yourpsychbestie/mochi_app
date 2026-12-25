// Piezas pequeñas que comparten los pasos de las semillas (Semilla no.7 en adelante).
import React from "react";
import { T, titleStyle, LockIcon } from "../ui";

export const Titulo = ({ children, size = 26, style, id }) => <h1 id={id} style={{ ...titleStyle, fontSize: size, ...style }}>{children}</h1>;

export const conNombre = (t, pareja) => String(t || "").replace("{pareja}", pareja);

// Una línea debajo del título: qué significa la pregunta y qué hay que hacer (p.ayuda, opcional)
export const Ayuda = ({ children, style }) => (children
  ? <p style={{ textAlign: "center", color: T.text, fontSize: 15.5, fontWeight: 600, lineHeight: 1.45, margin: "8px 0 0", ...style }}>{children}</p> : null);

// Candado + "Esto solo lo verás tú"
export const NotaPrivada = ({ children }) => (
  <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 6, marginTop: 12, color: T.text2, fontSize: 13, fontWeight: 700, textAlign: "center" }}>
    <LockIcon /> {children}
  </div>
);

// Tarjeta pequeña con una respuesta anterior arriba de la pantalla (Semilla no.10: el pensamiento que investiga)
export const TarjetaCita = ({ children }) => (
  <div style={{ background: T.selBg, border: `1.5px solid ${T.purple}`, borderRadius: 16, padding: "10px 14px", marginBottom: 14,
    color: T.text, fontSize: 15, fontWeight: 800, lineHeight: 1.35, textAlign: "center", whiteSpace: "pre-line", overflowWrap: "anywhere" }}>
    {children}
  </div>
);

// Botón de solo texto ("Saltar")
export const BotonTexto = ({ children, onClick }) => (
  <button type="button" onClick={onClick} className="ml-saltar"
    style={{ display: "block", width: "100%", minHeight: 44, marginTop: 6, border: "none", background: "transparent", color: T.text2, fontSize: 15, fontWeight: 800, cursor: "pointer" }}>
    {children}
  </button>
);
