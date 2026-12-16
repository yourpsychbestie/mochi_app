// Piezas pequeñas que comparten los pasos de las semillas (Semilla no.7 en adelante).
import React from "react";
import { T, titleStyle, LockIcon } from "../ui";

export const Titulo = ({ children, size = 26, style, id }) => <h1 id={id} style={{ ...titleStyle, fontSize: size, ...style }}>{children}</h1>;

export const conNombre = (t, pareja) => String(t || "").replace("{pareja}", pareja);

// Candado + "Esto solo lo verás tú"
export const NotaPrivada = ({ children }) => (
  <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 6, marginTop: 12, color: T.text2, fontSize: 13, fontWeight: 700, textAlign: "center" }}>
    <LockIcon /> {children}
  </div>
);

// Botón de solo texto ("Saltar")
export const BotonTexto = ({ children, onClick }) => (
  <button type="button" onClick={onClick}
    style={{ display: "block", width: "100%", minHeight: 44, marginTop: 6, border: "none", background: "transparent", color: T.text2, fontSize: 15, fontWeight: 800, cursor: "pointer" }}>
    {children}
  </button>
);
