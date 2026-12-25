// Página de prueba de Raíces (solo con el servidor de desarrollo; no entra en la app publicada). No usa cuenta ni internet.
// ?intro · ?vacia · ?n=8 (cuántos hábitos) · ?reto · ?vencido
import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import "../../src/fonts";
import Raices from "../../src/components/Raices";
import { RAICES_HABITOS } from "../../src/content/raices";
import { toggleRaiz } from "../../src/logic/raices";

const q = new URLSearchParams(location.search), F = "2026-12-24";
const n = q.has("vacia") ? 0 : Number(q.get("n") || 5);
const inicial = m => {
  const ids = RAICES_HABITOS[m].slice(0, n).map(h => h.id);
  const custom = m === "nosotros" && n ? [{ id: "s1", texto: "Dedicarnos un ratito sin celular", icon: "reloj-corazon", color: "#f8cfe0", detalle: "Antes de dormir · 10 minutos", semilla: { id: "love_languages", etiqueta: "Semilla no.2" }, hasta: q.has("vencido") ? "2026-12-20" : "2027-01-02" }] : [];
  return { seleccion: [...ids, ...custom.map(c => c.id)].slice(q.has("vencido") ? 0 : -8), custom, dias: { [F]: ids.slice(0, 3), "2026-12-20": ids }, premiados: {}, notados: { [F]: ids.slice(0, 1) } };
};
const pareja = { seleccion: ["n_detallito", "n_cancion"], custom: [], dias: { [F]: ["n_detallito", "n_cancion"] } };
function Prueba() {
  const [modo, setModo] = useState(q.has("yo") ? "yo" : "nosotros");
  const [d, setD] = useState({ yo: inicial("yo"), nosotros: inicial("nosotros") });
  const [intro, setIntro] = useState(!q.has("intro"));
  const [notados, setNotados] = useState(["n_cancion"]);
  const [retos, setRetos] = useState(q.has("reto") ? [{ id: "r1", texto: "Decirle algo bonito", detalles: ["Al despertar", "en persona"], idea: "Tu frase: Me encanta cuando me preparas café", titulo: "Semilla no.1", corazon: true, estado: "pendiente" }] : []);
  const p = m => ({ total: d[m].seleccion.length, hechos: (d[m].dias[F] || []).length });
  const pon = (m, x) => setD(a => ({ ...a, [m]: x }));
  return <div style={{ maxWidth: 480, margin: "0 auto" }}><Raices modo={modo} onModo={setModo} progreso={{ yo: p("yo"), nosotros: p("nosotros") }} data={d[modo]} partnerData={{ ...pareja, notados: { [F]: notados } }} partnerName="Dani" bamboo={48} fecha={F}
    introVisto={intro} onIntroVisto={() => setIntro(true)} onGuardarRutina={(seleccion, custom) => pon(modo, { ...d[modo], seleccion, custom })} onToggle={h => pon(modo, toggleRaiz(d[modo], h.id, F).data)}
    onNotar={h => setNotados(x => [...x, h.id])} onToast={t => console.log(t)} retosSemilla={modo === "nosotros" ? retos : []} onRetoSemilla={id => setRetos(r => r.map(x => (x.id === id ? { ...x, estado: "hecho" } : x)))}
    onDecidirSemilla={h => pon(modo, { ...d[modo], seleccion: d[modo].seleccion.filter(x => x !== h.id) })} /></div>;
}
createRoot(document.getElementById("raiz")).render(<Prueba />);
