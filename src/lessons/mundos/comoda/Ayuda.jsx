// Instrucción corta para quien abre la lección sin saber nada.
import React from "react";
import { C } from "./dibujos";

export default function Ayuda({ children, style }) {
  return children ? <p style={{ margin: "-6px 0 11px", textAlign: "center", color: C.tinta2, fontSize: 14.5, fontWeight: 700, lineHeight: 1.3, ...style }}>{children}</p> : null;
}
