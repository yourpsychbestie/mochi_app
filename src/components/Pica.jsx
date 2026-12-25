import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import { TEMAS_PICA } from "../content/pica";
import { crearPica, empezar, verSecreto, cambiarTema, darPista, moverChile, destapar, seguir, banda, cercania, RONDAS_PICA, MAX_PISTA } from "../logic/pica";

// ═══════════════════════════════════════════════
// ¿QUÉ TANTO PICA? — un puesto de tacos, un totopo secreto y un chile para encontrarlo
// Las pistas viven solo mientras juegan: no se guardan ni se mandan a ningún lado.
// La escena se dibuja a 390 de ancho y se escala completa; el toldo se asoma si sobra altura.
// ═══════════════════════════════════════════════

const FONT = "'Baloo 2',sans-serif";
const TINTA = "#3f2f5a";
const LINEA = "#3e3c3e";
const ROSA = "#e8608c";
const PAPEL = "#fffaf0";
const ARRIBA = 178, ALTO = 510; // parte de la escena que siempre se ve
const CX = 195, CY = 640, R = 160;
const TONOS = ["#a9d596", "#dbe48c", "#fbdc7c", "#f9ae6b", "#ee7566"];
const SEMILLAS = ["#79b06c", "#b5c25f", "#e8b94a", "#dd8543", "#c94f48"];
const CORAZON = "M7 13C2 9 0 6.5 0 4C0 1.5 1.8 0 3.7 0C5.2 0 6.3 .8 7 2C7.7 .8 8.8 0 10.3 0C12.2 0 14 1.5 14 4C14 6.5 12 9 7 13Z";

const CSS = `
@keyframes picaSale { from { transform: scale(0); } 70% { transform: scale(1.18); } to { transform: scale(1); } }
.pica button, .pica input { font-family: ${FONT}; -webkit-tap-highlight-color: transparent; }
.pica button:focus-visible, .pica-plato:focus-visible { outline: 3px solid #8b6fc9; outline-offset: 2px; }
.pica-sale { animation: picaSale .45s ease-out; transform-box: fill-box; transform-origin: center; }
.pica input::placeholder { color: #a99bc0; opacity: 1; }
@media (prefers-reduced-motion: reduce) { .pica-sale { animation: none; } }
`;

const punto = (r, g) => {
  const a = g * Math.PI / 180;
  return [CX + r * Math.cos(a), CY - r * Math.sin(a)];
};
const P = (r, g) => punto(r, g).map(n => n.toFixed(1)).join(" ");
const grados = (posicion) => 180 - posicion * 1.8;

function Totopo({ x = 0, y = 0, k = 1.15, quieto }) {
  return (
    <g transform={`translate(${x} ${y})`}><g className={quieto ? undefined : "pica-sale"}><g transform={`rotate(8) scale(${k})`}>
      <path d="M-2 -17Q0 -20 3 -17L18 11Q19 15 15 15Q0 18 -15 15Q-19 14 -17 10Z" fill="#fbd27a" stroke={LINEA} strokeWidth="2.6" strokeLinejoin="round"/>
      <circle cx="-5" cy="7" r="2" fill="#d99a45"/><circle cx="6" cy="8" r="2" fill="#d99a45"/><circle cx="1" cy="-4" r="2" fill="#d99a45"/>
    </g></g></g>
  );
}

function Plato({ chile, secreto }) {
  const [tx, ty] = secreto === null ? [0, 0] : punto(114, grados(secreto));
  return (
    <g>
      <path d={`M${P(R + 4, 180)}A${R + 4} ${R + 4} 0 0 1 ${P(R + 4, 0)}V${CY + 10}Q${CX + R + 4} ${CY + 20} ${CX + R - 8} ${CY + 20}H${CX - R + 8}Q${CX - R - 4} ${CY + 20} ${CX - R - 4} ${CY + 10}Z`} fill={PAPEL} stroke={LINEA} strokeWidth="2.8"/>
      {TONOS.map((tono, i) => {
        const a = 180 - 36 * i;
        return (
          <g key={tono}>
            <path d={`M${CX} ${CY}L${P(R - 16, a)}A${R - 16} ${R - 16} 0 0 1 ${P(R - 16, a - 36)}Z`} fill={tono} stroke={LINEA} strokeWidth="2.5" strokeLinejoin="round"/>
            {[[72, 18], [96, 8], [99, 27], [122, 15], [128, 29]].map(([r, d]) => {
              const [x, y] = punto(r, a - d);
              return <ellipse key={r} cx={x} cy={y} rx="4" ry="2.4" fill={SEMILLAS[i]} transform={`rotate(${(r * 7 + d * 11) % 180} ${x} ${y})`}/>;
            })}
          </g>
        );
      })}
      {chile !== null && (
        <g transform={`translate(${CX} ${CY - 4}) rotate(${90 - grados(chile)})`}>
          <path d="M-13 -30C-17 -62 -13 -98 5 -128C8 -133 13 -130 12 -125C8 -103 15 -62 13 -30C12 -20 -12 -20 -13 -30Z" fill="#4fa565" stroke={LINEA} strokeWidth="2.8" strokeLinejoin="round"/>
          <path d="M-6 -40C-8 -62 -5 -80 0 -94" fill="none" stroke="#9bd6a3" strokeWidth="4" strokeLinecap="round"/>
        </g>
      )}
      {secreto !== null && <Totopo x={tx} y={ty}/>}
      <circle cx={CX} cy={CY - 4} r="25" fill={ROSA} stroke={LINEA} strokeWidth="2.8"/>
      <path transform={`translate(${CX - 11} ${CY - 13}) scale(1.57)`} d={CORAZON} fill="#fff"/>
    </g>
  );
}

function Botella({ x, tono }) {
  return (
    <g stroke={LINEA} strokeLinejoin="round">
      <path d={`M${x - 4} 352L${x - 2} 338H${x + 2}L${x + 4} 352Z`} fill={PAPEL} strokeWidth="2.4"/>
      <rect x={x - 12} y="352" width="24" height="46" rx="7" fill={tono} strokeWidth="2.6"/>
      <rect x={x - 12} y="367" width="24" height="15" fill={PAPEL} strokeWidth="2.2"/>
    </g>
  );
}

const FOCOS = [[40, 184, "#fbdc7c"], [98, 189, "#f9b3c3"], [154, 185.5, "#a9d3ee"], [236, 175.5, "#b5d6a4"], [292, 171, "#fbdc7c"], [350, 172.5, "#c9b3ec"]];
const TELAS = Array.from({ length: 16 }, (_, i) => i - 4);
const AZULEJOS = Array.from({ length: 6 }, (_, f) => Array.from({ length: 18 }, (_, c) => [(c - 4) * 44 + 17 + (f % 2) * 22, 432 + f * 44])).flat();

// Se dibuja más ancho que la pantalla para que en celulares bajitos no queden orillas vacías
function Puesto({ foquitos }) {
  return (
    <g>
      {foquitos && <g transform="translate(0 -9)">
        <path d="M-200 180Q-98 150 0 176Q98 200 195 180T390 176Q490 200 590 180" fill="none" stroke={LINEA} strokeWidth="2.2"/>
        {FOCOS.map(([x, y, c]) => (
          <g key={x}><rect x={x - 3} y={y - 1} width="6" height="6" fill={LINEA}/><ellipse cx={x} cy={y + 12} rx="6.5" ry="8" fill={c} stroke={LINEA} strokeWidth="2.2"/></g>
        ))}
      </g>}
      {TELAS.map(i => <path key={i} d={`M${i * 48.75} -300H${(i + 1) * 48.75}V148A24.375 17 0 0 1 ${i * 48.75} 148Z`} fill={i % 2 === 0 ? "#f48ca5" : PAPEL} stroke={LINEA} strokeWidth="2.6" strokeLinejoin="round"/>)}
    </g>
  );
}

function Mostrador({ letrero }) {
  const letra = Math.min(19, 150 / Math.max(letrero?.length ?? 1, 1));
  return (
    <g>
      <rect x="-300" y="410" width="990" height="300" fill="#7fcfbd"/>
      {AZULEJOS.map(([x, y]) => <path key={`${x}-${y}`} d={`M${x} ${y}l9 9l-9 9l-9 -9z`} fill="#9adccb"/>)}
      <rect x="-300" y="396" width="990" height="24" fill="#e5b878" stroke={LINEA} strokeWidth="2.6"/>
      <Botella x={20} tono="#ee7566"/><Botella x={370} tono="#8cc474"/>
      <path d="M176 392l-5 11M214 392l5 11" stroke={LINEA} strokeWidth="9" strokeLinecap="round"/>
      <path d="M163 367H227C227 388 214 398 195 398S163 388 163 367Z" fill="#8f8a99" stroke={LINEA} strokeWidth="2.6"/>
      <ellipse cx="195" cy="367" rx="32" ry="8" fill="#ee7566" stroke={LINEA} strokeWidth="2.6"/>
      <path d="M211 364L221 341" stroke={LINEA} strokeWidth="12" strokeLinecap="round"/><path d="M211 364L221 341" stroke="#aaa5b4" strokeWidth="7" strokeLinecap="round"/>
      {letrero && (
        <g textAnchor="middle" fontFamily={FONT} fontWeight="800">
          <path d="M262 392L254 404M318 392L326 404" stroke={LINEA} strokeWidth="6" strokeLinecap="round"/>
          <rect x="238" y="296" width="104" height="100" rx="14" fill="#c9985a" stroke={LINEA} strokeWidth="2.6"/>
          <rect x="246" y="304" width="88" height="84" rx="9" fill="#4d4170" stroke={LINEA} strokeWidth="2.2"/>
          <text x="290" y="340" fontSize={letra} fill="#fff">{letrero},</text>
          <text x="290" y="362" fontSize="19" fill="#fbdc7c">no mires</text>
        </g>
      )}
    </g>
  );
}

function Colas({ lados }) {
  return lados.map(l => {
    const [a, b, c] = l === "izq" ? [112, 106, 130] : [278, 284, 260];
    return (
      <g key={l}>
        <path d={`M${a} 254V256L${b} 270L${c} 256V254Z`} fill="#fff"/>
        <path d={`M${a} 255.7L${b} 270L${c} 255.7`} fill="none" stroke={LINEA} strokeWidth="2.6" strokeLinejoin="round" strokeLinecap="round"/>
      </g>
    );
  });
}

const PASOS = [
  [<svg width="44" height="44" viewBox="-22 -22 44 44"><Totopo y={1} k={1.05} quieto/></svg>, "Una persona ve dónde está el totopo escondido"],
  [<svg width="44" height="44" viewBox="0 0 44 44"><path d="M12 5H32Q40 5 40 13V22Q40 30 32 30H22L13 39V30H12Q4 30 4 22V13Q4 5 12 5Z" fill="#c9b3ec" stroke={LINEA} strokeWidth="2.6" strokeLinejoin="round"/><path transform="translate(14 10) scale(1.15)" d={CORAZON} fill="#fff"/></svg>, "Da una pista que vaya con ese lugar del plato"],
  [<img src="/juegos/chile.svg" alt="" width="44" height="44"/>, "La otra mueve el chile para encontrarlo"],
];

const pildora = { position: "absolute", top: 442, background: PAPEL, border: `2.5px solid ${LINEA}`, borderRadius: 16, padding: "1px 12px", fontWeight: 800, fontSize: 17, lineHeight: "27px", whiteSpace: "nowrap" };
const tarjeta = { position: "absolute", boxSizing: "border-box", background: PAPEL, border: `2.6px solid ${LINEA}` };
const corta = { overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" };

export default function Pica({ onBack, nombres, onTerminar }) {
  const [juego, setJuego] = useState(() => crearPica(TEMAS_PICA));
  const [texto, setTexto] = useState("");
  const { fase, turno, tema, secreto, chile, pista, notas } = juego;
  const da = nombres[turno], adivina = nombres[1 - turno];
  const conNombre = (t, quien = da) => t.replaceAll("{da}", quien);

  // La escena completa se escala al hueco que deja el panel
  const hueco = useRef(null);
  const [{ escala, foquitos }, setMedida] = useState({ escala: 1, foquitos: true });
  useLayoutEffect(() => {
    const medir = () => {
      const { clientWidth: w, clientHeight: h } = hueco.current;
      if (!w || !h) return;
      const escala = Math.min(w / 390, h / ALTO);
      setMedida({ escala, foquitos: h / escala > ALTO + 30 }); // cortados a la mitad se ven raros
    };
    medir();
    const ro = new ResizeObserver(medir);
    ro.observe(hueco.current);
    return () => ro.disconnect();
  }, []);

  // Quien usa lector de pantalla o teclado empieza cada momento desde el título
  const titulo = useRef(null);
  const primera = useRef(true);
  useEffect(() => {
    if (primera.current) { primera.current = false; return; }
    titulo.current?.focus({ preventScroll: true });
  }, [fase]);

  const enviar = () => {
    if (!texto.trim()) return;
    document.activeElement?.blur?.();
    setJuego(darPista(juego, texto));
    setTexto("");
  };
  const continuar = () => {
    if (notas.length === RONDAS_PICA) onTerminar?.();
    setJuego(seguir(juego));
  };
  const salir = () => {
    if (fase === "resultado" && notas.length === RONDAS_PICA) onTerminar?.();
    onBack();
  };

  const arrastrando = useRef(false);
  const apuntar = (ev) => {
    const caja = ev.currentTarget.getBoundingClientRect();
    const x = (ev.clientX - caja.left) / caja.width * 2 * (R + 4) - (R + 4);
    const y = (R + 4) - (ev.clientY - caja.top) / escala;
    if (Math.hypot(x, y) < 22) return; // muy cerca del centro el ángulo brinca
    const g = Math.atan2(Math.max(y, 0), x) * 180 / Math.PI;
    setJuego(j => moverChile(j, (180 - g) / 1.8));
  };
  const teclas = (ev) => {
    const paso = { ArrowLeft: -5, ArrowDown: -5, ArrowRight: 5, ArrowUp: 5, Home: -100, End: 100 }[ev.key];
    if (!paso) return;
    ev.preventDefault();
    setJuego(j => moverChile(j, j.chile + paso));
  };

  const vista = {
    portada: { titulo: "¿Qué tanto pica?", grande: "¡Pásenle, pásenle!", panel: "Adivinen cómo ve las cosas su pareja", sub: "Unos 10 minutos, por turnos", boton: "¡Empezar!", accion: () => setJuego(empezar(juego)) },
    pasar: { titulo: "El totopo secreto", chico: `Pista ${notas.length + 1} de ${RONDAS_PICA}`, grande: "¡Me toca!", panel: `Pásale el celular a ${da}`, sub: `${adivina}, aquí no se vale espiar`, boton: "Ver el totopo", accion: () => setJuego(verSecreto(juego)) },
    secreto: { titulo: "El totopo secreto", panel: `${da}, ${tema.pide}`, sub: "Que vaya donde está el totopo", boton: "Dar mi pista", accion: enviar, apagado: !texto.trim(), liga: "Mejor otro tema", ligaAccion: () => setJuego(cambiarTema(juego)) },
    adivinar: { titulo: "¿Qué tanto pica?", chico: `La pista de ${da}`, grande: pista, panel: `${adivina}, ${conNombre(tema.adivina)}`, sub: "Mueve el chile a donde crees que va", boton: "¡Ahí pica!", accion: () => setJuego(destapar(juego)) },
    resultado: { titulo: cercania(juego), chico: `La pista de ${da}`, grande: pista, panel: `${da}, ${tema.platica}`, sub: "Platíquenlo un ratito, o sáltenla", boton: notas.length === RONDAS_PICA ? "Ver lo que descubrieron" : "Siguiente pista", accion: continuar },
    fin: { titulo: "¡Buen provecho!", grande: "¡Gracias por venir!", panel: "¿Cuál les sorprendió más?", sub: "Platíquenlo mientras cierran el puesto", boton: "Otra ronda", accion: () => setJuego(empezar(crearPica(TEMAS_PICA, { empieza: 1 - juego.empieza }))), liga: "Volver a los juegos", ligaAccion: onBack },
  }[fase];

  const conPlato = fase !== "portada" && fase !== "fin";
  const escondido = fase === "pasar" || fase === "secreto"; // quien adivina no está en el puesto
  const totopo = fase === "secreto" || fase === "resultado" ? secreto : null;
  const donde = `${["en la salsa verde", "en la verde clarita", "en la amarilla", "en la naranja", "en la roja"][banda(chile)]}, entre “${tema.izq}” y “${tema.der}”`;
  const subEstilo = { fontFamily: "'Nunito',sans-serif", fontWeight: 800, fontSize: 14, color: "#6b5a87", lineHeight: "19px" };
  const largo = (t) => t.length > 22 ? 15.5 : 20;

  return (
    <div className="pica" style={{ position: "fixed", inset: 0, zIndex: 1002, background: "#cdbcf0", color: TINTA, fontFamily: FONT }}>
      <style>{CSS}</style>
      <div style={{ height: "100%", maxWidth: 480, margin: "0 auto", display: "flex", flexDirection: "column", boxSizing: "border-box", paddingTop: "calc(var(--margen-arriba, 0px) + 8px)" }}>
        <div style={{ flex: "none", display: "flex", alignItems: "center", padding: "0 16px 10px" }}>
          <button type="button" onClick={salir} aria-label="Volver" style={{ width: 44, height: 44, flex: "none", borderRadius: "50%", border: "none", background: "#fff", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", padding: 0 }}>
            <svg width="12" height="20" viewBox="0 0 12 20" fill="none" aria-hidden="true"><path d="M10 2L2 10L10 18" stroke={TINTA} strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round"/></svg>
          </button>
          <h1 ref={titulo} tabIndex={-1} style={{ flex: 1, margin: "0 44px 0 0", textAlign: "center", fontFamily: FONT, fontWeight: 800, fontSize: "clamp(22px, 7vw, 28px)", lineHeight: 1.2, outline: "none" }}>{vista.titulo}</h1>
        </div>

        <div ref={hueco} style={{ flex: 1, minHeight: 0, position: "relative", overflow: "hidden", background: "#ffefc4", borderTop: `2.6px solid ${LINEA}` }}>
          <div style={{ position: "absolute", left: "50%", bottom: 0, width: 390, height: ALTO, marginLeft: -195, transform: `scale(${escala})`, transformOrigin: "bottom center" }}>
            <div style={{ position: "absolute", left: 0, top: -ARRIBA, width: 390, height: ARRIBA + ALTO }}>
              <svg width="390" height="688" aria-hidden="true" style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}><Puesto foquitos={foquitos}/></svg>
              <img src={`/lessons/jacaranda/panda-${turno ? "b" : "a"}.webp`} alt="" style={{ position: "absolute", width: 118, top: 270, left: 42 }}/>
              {!escondido && <img src={`/lessons/jacaranda/panda-${turno ? "a" : "b"}.webp`} alt="" style={{ position: "absolute", width: 118, top: 270, left: 230 }}/>}

              <div style={{ ...tarjeta, left: 50, top: 205, width: 290, height: 52, background: "#fff", borderRadius: 18, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "0 12px", lineHeight: 1.1 }}>
                {fase === "secreto" ? (
                  <input value={texto} onChange={ev => setTexto(ev.target.value)} onKeyDown={ev => ev.key === "Enter" && enviar()} maxLength={MAX_PISTA} aria-label="Tu pista" placeholder="Escribe tu pista"
                    autoComplete="off" enterKeyHint="done"
                    style={{ width: "100%", height: 34, border: "none", borderBottom: "2.5px dashed #c9b3ec", borderRadius: 0, background: "none", outline: "none", padding: 0, textAlign: "center", color: TINTA, fontWeight: 800, fontSize: texto.length > 22 ? 16 : 20 }}/>
                ) : <>
                  {vista.chico && <span style={{ ...subEstilo, fontSize: 12.5, lineHeight: "14px", maxWidth: "100%", ...corta }}>{vista.chico}</span>}
                  <span style={{ fontWeight: 800, fontSize: largo(vista.grande), lineHeight: "24px", whiteSpace: "nowrap" }}>{vista.grande}</span>
                </>}
              </div>

              <svg width="390" height="688" aria-hidden="true" style={{ position: "absolute", left: 0, top: 0, overflow: "visible", pointerEvents: "none" }}>
                <Colas lados={conPlato ? ["izq"] : ["izq", "der"]}/>
                <Mostrador letrero={escondido ? adivina : null}/>
                {conPlato && <Plato chile={fase === "adivinar" || fase === "resultado" ? chile : null} secreto={totopo}/>}
              </svg>

              {conPlato && fase !== "pasar" && <>
                <div style={{ ...pildora, left: 14 }}>{tema.izq}</div>
                <div style={{ ...pildora, right: 14 }}>{tema.der}</div>
              </>}
              {totopo !== null && <span role="img" aria-label={`El totopo está al ${secreto}%, de “${tema.izq}” a “${tema.der}”`} style={{ position: "absolute", left: CX - 60, top: 520, width: 120, height: 60 }}/>}
              {fase === "adivinar" && (
                <div role="slider" tabIndex={0} className="pica-plato" aria-label="Chile" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(chile)} aria-valuetext={donde}
                  onKeyDown={teclas}
                  onPointerDown={ev => { arrastrando.current = true; ev.currentTarget.setPointerCapture?.(ev.pointerId); apuntar(ev); }}
                  onPointerMove={ev => arrastrando.current && apuntar(ev)}
                  onPointerUp={() => { arrastrando.current = false; }} onPointerCancel={() => { arrastrando.current = false; }}
                  style={{ position: "absolute", left: CX - R - 4, top: CY - R - 4, width: 2 * (R + 4), height: R + 24, touchAction: "none", cursor: "grab", borderRadius: "164px 164px 12px 12px" }}/>
              )}

              {fase === "portada" && PASOS.map(([icono, t], i) => (
                <div key={t} style={{ ...tarjeta, left: 20, right: 20, top: 437 + i * 80, height: 68, borderRadius: 18, display: "flex", alignItems: "center", gap: 12, padding: "0 14px", fontWeight: 800, fontSize: 18, lineHeight: "21px" }}>
                  <span aria-hidden="true" style={{ flex: "none", display: "flex" }}>{icono}</span><span>{t}</span>
                </div>
              ))}

              {fase === "fin" && (
                <div style={{ ...tarjeta, left: 22, right: 22, top: 428, height: 252, borderRadius: 16, padding: "5px 16px" }}>
                  <h2 style={{ margin: 0, textAlign: "center", fontFamily: FONT, fontWeight: 800, fontSize: 18, lineHeight: "26px" }}>Lo que descubrieron hoy</h2>
                  {notas.map((n, i) => (
                    <div key={i} style={{ display: "flex", alignItems: "center", gap: 10, height: 34, borderTop: "2px dotted #cdbfa6" }}>
                      <span aria-hidden="true" style={{ flex: "none", boxSizing: "border-box", width: 20, height: 20, borderRadius: "50%", border: `2.4px solid ${LINEA}`, background: TONOS[banda(n.secreto)] }}/>
                      <div style={{ minWidth: 0 }}>
                        <div style={{ ...subEstilo, fontSize: 12, lineHeight: "14px", ...corta }}>{conNombre(n.tema.dice[banda(n.secreto)], nombres[n.de])}</div>
                        <div style={{ fontWeight: 800, fontSize: 15, lineHeight: "17px", ...corta }}>{n.pista}</div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        <div style={{ flex: "none", boxSizing: "border-box", height: "calc(178px + env(safe-area-inset-bottom, 0px))", padding: "6px 20px calc(env(safe-area-inset-bottom, 0px) + 4px)", background: PAPEL, borderTop: `2.6px solid ${LINEA}`, display: "flex", flexDirection: "column", textAlign: "center" }}>
          <div aria-live="polite" style={{ flex: 1, minHeight: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
            <div style={{ fontWeight: 800, fontSize: vista.panel.length > 40 ? 17 : "clamp(17px, 5.1vw, 20px)", lineHeight: 1.15, textWrap: "balance" }}>{vista.panel}</div>
            <div style={subEstilo}>{vista.sub}</div>
          </div>
          <button type="button" onClick={vista.accion} disabled={vista.apagado} style={{ flex: "none", height: 50, border: "none", borderRadius: 18, background: vista.apagado ? "#d9cfe6" : ROSA, boxShadow: `0 5px 0 ${vista.apagado ? "#bfb2d1" : "#b8456c"}`, color: vista.apagado ? "#6b5a87" : "#fff", fontWeight: 800, fontSize: 20, cursor: vista.apagado ? "default" : "pointer" }}>{vista.boton}</button>
          <div style={{ flex: "none", height: 44, marginTop: 5 }}>
            {vista.liga && <button type="button" onClick={vista.ligaAccion} style={{ ...subEstilo, fontFamily: "'Nunito',sans-serif", height: 44, background: "none", border: "none", padding: "0 16px", cursor: "pointer" }}>{vista.liga}</button>}
          </div>
        </div>
      </div>
    </div>
  );
}
