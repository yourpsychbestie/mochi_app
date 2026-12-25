// "La feria de los tests": un puesto por test. Se entra desde el Jardín; los mismos tests siguen siendo paradas del Camino.
// Muestra aprobada el 25 dic 2026: prototipos/tests/muestra-feria.png
import React, { useEffect, useState } from "react";
import { PandaVestido, TITULO, LINEA, CREMA, VERDE, ROSA } from "./components/PandasPiezas";
import { CSS_FERIA, PUESTOS, Toldo, Volver } from "./components/FeriaPiezas";
import { estadoFeria } from "./logic/feria";
import Pandas16 from "./Pandas16";
import Mitos from "./Mitos";

const CSS = `
.fer-noche{background:linear-gradient(#5b3fb4,#7d56cc 45%,#b56cc4 78%,#ef8bb4);padding-bottom:28px}
.fer .fer-puesto{display:block;width:100%;padding:0;border:0;background:none;color:inherit;font:inherit;text-align:center;cursor:pointer;margin-bottom:16px}
.fer-puesto:active .fer-jugar{transform:translateY(3px);box-shadow:0 1px 0 #a33a60}
.fer-cuerpo{display:flex;align-items:flex-end;margin:-24px 3% 0;border:2.8px solid ${LINEA};border-bottom:0;padding:34px 4px 0;min-height:172px;box-sizing:border-box}
.fer-info{flex:1;min-width:0;align-self:center;padding:0 2px 10px}
.fer-jugar{display:inline-block;min-width:116px;box-sizing:border-box;padding:0 14px;border-radius:15px;background:#d94f7e;box-shadow:0 4px 0 #a33a60;color:#fff;font:800 1.18rem/40px 'Baloo 2',sans-serif}
.fer-tabla{height:22px;border-radius:9px;background:#e0a062;border:2.8px solid ${LINEA};box-shadow:inset 0 4px 0 #f3c48e}
.fer-gira{transform-origin:100px 100px;animation:ferGira 60s linear infinite}
.fer-gira g{transform-box:fill-box;transform-origin:center;animation:ferGira 60s linear infinite reverse}
@keyframes ferGira{to{transform:rotate(360deg)}}
@media(max-width:359px){.fer-sobra{display:none}}
`;

const Rueda = () => (
  <svg viewBox="-14 -14 228 240" aria-hidden="true" style={{ position: "absolute", right: 4, top: "calc(var(--margen-arriba, 0px) + 8px)", width: 136 }}>
    <path d="M100 100L66 218M100 100L134 218" stroke="#a58ae6" strokeWidth="9" strokeLinecap="round" />
    <g className="fer-gira">
      <circle cx="100" cy="100" r="88" fill="none" stroke="#a58ae6" strokeWidth="8" /><circle cx="100" cy="100" r="60" fill="none" stroke="#a58ae6" strokeWidth="4" />
      {[...Array(8)].map((_, i) => {
        const a = (i * Math.PI) / 4, x = 100 + 88 * Math.cos(a), y = 100 + 88 * Math.sin(a);
        return (
          <React.Fragment key={i}>
            <path d={`M100 100L${x} ${y}`} stroke="#a58ae6" strokeWidth="4" />
            <g><circle cx={x} cy={y} r="13" fill={["#ff8fb3", "#8fd3f0", "#a5dc8f", "#ffd166"][i % 4]} stroke={LINEA} strokeWidth="3" /><path d={`M${x - 13} ${y}a13 13 0 0 1 26 0z`} fill={CREMA} stroke={LINEA} strokeWidth="3" strokeLinejoin="round" /></g>
          </React.Fragment>
        );
      })}
    </g>
    <circle cx="100" cy="100" r="10" fill="#ffd166" stroke={LINEA} strokeWidth="3" />
  </svg>
);

const Luces = () => (
  <svg viewBox="0 0 390 40" aria-hidden="true" style={{ display: "block", width: "100%", position: "relative" }}>
    <path d="M-4 4Q65 24 130 6Q195 24 260 6Q325 24 394 4" fill="none" stroke={LINEA} strokeWidth="2.6" />
    {[[20, 17], [62, 23], [104, 19], [152, 18], [195, 23], [238, 18], [284, 18], [328, 23], [370, 17]].map(([x, y], i) => (
      <g key={x}><circle cx={x} cy={y} r="13" fill="#fff" opacity=".28" /><rect x={x - 3} y={y - 10} width="6" height="5" fill={LINEA} /><circle cx={x} cy={y} r="6.5" fill={["#ffd84a", "#ff7fab", "#fff"][i % 3]} stroke={LINEA} strokeWidth="2" /></g>
    ))}
  </svg>
);

const Cartel = ({ color, giro, children }) => <span style={{ ...TITULO, fontSize: "0.92rem", background: color, border: `2.6px solid ${LINEA}`, borderRadius: 11, padding: "5px 7px", transform: `rotate(${giro}deg)`, marginBottom: 58 }}>{children}</span>;
const Corazon = () => <svg width="42" height="42" viewBox="0 0 42 42" aria-hidden="true" style={{ position: "absolute", left: "50%", top: -26, marginLeft: -21, zIndex: 2 }}><path d="M12 30L9 41L22 33" fill={CREMA} stroke={LINEA} strokeWidth="2.6" strokeLinejoin="round" /><circle cx="21" cy="18" r="16" fill={CREMA} stroke={LINEA} strokeWidth="2.6" /><path d="M13 29L22 32" stroke={CREMA} strokeWidth="5" /><path d="M21 27C5 17 14 7 21 14C28 7 37 17 21 27Z" fill="#e8608c" /></svg>;
const traje = (ropa, lado, alto, extra) => <PandaVestido ropa={ropa} lado={lado} alto={alto} style={{ margin: "0 -5px -3px", ...extra }} />;

function PuestoFeria({ tono, titulo, sub, boton, dibujo, derecha, onClick }) {
  const info = (
    <div className="fer-info">
      <h2 style={{ ...TITULO, fontSize: "1.28rem", lineHeight: 1.08, margin: 0, textWrap: "balance" }}>{titulo}</h2>
      <p style={{ fontSize: "0.86rem", fontWeight: 800, lineHeight: 1.25, textWrap: "balance", margin: "5px 0 9px" }}>{sub}</p>
      <span className="fer-jugar">{boton}</span>
    </div>
  );
  return (
    <button type="button" className="fer-puesto" onClick={onClick}>
      <div style={{ position: "relative", zIndex: 1 }}><Toldo color={tono.toldo} ancho={376} recto={20} curva={20} /></div>
      <div className="fer-cuerpo" style={{ background: `repeating-linear-gradient(90deg, transparent 0 12px, ${tono.claro} 12px 20px, transparent 20px 32px), ${tono.pared}` }}>
        {derecha && info}<div className="fer-pandas" style={{ position: "relative" }} aria-hidden="true">{dibujo}</div>{!derecha && info}
      </div>
      <div className="fer-tabla" />
    </button>
  );
}

const BOTON = { nuevo: "Jugar", medio: "Seguir", listo: "Ver", falta: "Empezar" };
const lee = (k) => { try { return JSON.parse(localStorage.getItem(k)) || {}; } catch { return {}; } };
const visto = (k) => { try { return localStorage.getItem(k) === "1"; } catch { return false; } };

export default function Feria({ conoce, onSave, user, miNombre, nombrePareja, onCerrar }) {
  const [puesto, setPuesto] = useState(null);
  useEffect(() => { window.scrollTo(0, 0); }, [puesto]);
  const regresar = () => setPuesto(null);
  const comun = { conoce, onSave, user, nombrePareja, desde: "Feria", onCerrar: regresar };

  if (puesto === "mito") return <Mitos {...comun} />;
  if (puesto) return <Pandas16 key={puesto} {...comun} miNombre={miNombre} conoces={puesto === "conoces"} />;

  const uid = user?.uid || "invitado";
  const llave = `mochi_pandas16_${uid}`;
  const e = estadoFeria({
    conoce, rol: user?.isOwner !== false ? "owner" : "partner", destapado: visto(`${llave}_visto`),
    borradores: { pandas: lee(llave), conoces: lee(`${llave}_adivina`), mito: lee(`mochi_mitos_${uid}`) },
  });
  return (
    <main className="fer fer-noche">
      <style>{CSS_FERIA + CSS}</style>
      <header style={{ position: "relative", textAlign: "left", padding: "calc(var(--margen-arriba, 0px) + 26px) 140px 14px 70px" }}>
        <Rueda />
        <button type="button" className="fer-volver" aria-label="Volver al Jardín" onClick={onCerrar} style={{ top: "calc(var(--margen-arriba, 0px) + 32px)", bottom: "auto" }}>
          <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path d="M12 2.5L5.5 9l6.5 6.5" stroke="#3f2f5a" strokeWidth="3.6" fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </button>
        <h1 style={{ ...TITULO, position: "relative", color: CREMA, fontSize: "1.75rem", lineHeight: 1.02, margin: 0 }}>La feria de los tests</h1>
        <p style={{ position: "relative", color: "#f5efff", fontWeight: 800, fontSize: "0.92rem", lineHeight: 1.25, margin: "6px 0 0" }}>Cada puesto es un juego</p>
      </header>
      <Luces />
      <div style={{ padding: "4px 8px 0" }}>
        <PuestoFeria tono={PUESTOS.pandas} titulo="¿Qué panda eres?" sub="40 frases sobre ti" boton={BOTON[e.pandas]} onClick={() => setPuesto("pandas")}
          dibujo={<><span className="fer-sobra">{traje(["traje_astronauta"], "b", 114, { margin: "0 -7px -3px" })}</span>{traje(["traje_pirata"], "a", 114, { margin: "0 -7px -3px" })}{traje(["traje_abeja"], "a", 114, { margin: "0 -7px -3px" })}</>} />
        <PuestoFeria derecha tono={PUESTOS.conoces} titulo="¿Qué tanto me conoces?" sub={e.conoces === "falta" ? "Primero descubre qué panda eres" : "16 frases sobre tu pareja"} boton={BOTON[e.conoces]} onClick={() => setPuesto("conoces")}
          dibujo={<><Corazon />{traje(["lentes"], "a", 122)}{traje(["bufanda"], "b", 122)}</>} />
        <PuestoFeria tono={PUESTOS.mito} titulo="¿Mito o realidad?" sub="12 frases sobre el amor" boton={BOTON[e.mito]} onClick={() => setPuesto("mito")}
          dibujo={<><Cartel color={ROSA} giro={-6}>Mito</Cartel>{traje(["lentes", "boina"], "b", 130, { margin: "0 -8px -3px", zIndex: 1 })}<Cartel color={VERDE} giro={5}>Realidad</Cartel></>} />
      </div>
    </main>
  );
}
