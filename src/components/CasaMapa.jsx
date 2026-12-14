import React, { useEffect, useMemo, useRef, useState } from "react";
import { CASA_MAPA, CUARTOS } from "../content/casa";
import { avanceCuarto, claveMueble, mueblesPuestos, textoAbre, textoLleva } from "../logic/casa";
import { CSS_MAPA, suave, useDeslizar, Sombra, Luz, PandasPareja } from "./mapaBase";

// La casita: cuartos en fila que se recorren con el dedo. `cuarto` es el que se está viendo;
// cambia al deslizar (onCuarto) o desde los botones, y los pandas se van a ese cuarto si está abierto.
const MADERA = "rgba(112,74,56,.2)";
const PUERTA = { x: CUARTOS.find(c => c.id === "sala").x + 665, y: 400, w: 236, h: 320 }; // la de la sala, sale al jardín
const ALTO_PANDAS = 182;

const CSS = `${CSS_MAPA}
.cm-cuartos{position:absolute;z-index:2;left:0;right:0;top:0;display:flex;gap:6px;padding:10px}
.cm-cuartos button{flex:1 1 auto;min-height:44px;padding:0 4px;border:2.5px solid #3e3c3e;border-radius:14px;background:#fffdf8;color:#3e3c3e;font:800 .82rem 'Nunito',sans-serif;cursor:pointer;display:flex;align-items:center;justify-content:center;gap:5px}
.cm-cuartos button[aria-current=true]{background:#d9cdee}
.cm-cuartos button:focus-visible{outline:3px solid #3e3c3e;outline-offset:2px}
.cm-mueble{transform-origin:50% 100%;animation:cmPon .35s cubic-bezier(.3,1.5,.5,1)}
@keyframes cmPon{from{opacity:0;transform:scale(.7)}}
.cm-muro{position:absolute;top:0;bottom:0;width:26px;z-index:3000;background:#c9a583;border:solid #55494a;border-width:0 2.5px}
.cm-velo{position:absolute;top:0;bottom:0;z-index:2500;background:rgba(58,46,96,.74)}
.cm-aviso{position:absolute;z-index:1;left:50%;top:54%;transform:translate(-50%,-50%);width:min(280px,86%);padding:16px 16px 18px;border:2.5px solid #3e3c3e;border-radius:24px;background:#fffdf8;color:#3e3c3e;text-align:center;font:800 .95rem/1.35 'Nunito',sans-serif}
.cm-barra{height:12px;margin-top:12px;border:2px solid #3e3c3e;border-radius:99px;background:#f1ebfa;overflow:hidden}
.cm-barra div{height:100%;background:#a9cf86}
@media(prefers-reduced-motion:reduce){.cm-mueble{animation:none}}
`;

const Candado = ({ alto = 15, relleno = "#3e3c3e" }) => (
  <svg viewBox="0 0 40 46" height={alto} aria-hidden="true">
    <path d="M10 21v-8a10 10 0 0 1 20 0v8" fill="none" stroke="#3e3c3e" strokeWidth="5" />
    <rect x="4" y="19" width="32" height="24" rx="8" fill={relleno} stroke="#3e3c3e" strokeWidth="3" />
    {relleno !== "#3e3c3e" && <circle cx="20" cy="31" r="4" fill="#3e3c3e" />}
  </svg>
);

const cuartoDe = id => CUARTOS.find(c => c.id === id) || CUARTOS[0];

export default function CasaMapa({ garden, accessories, night, feliz, burbuja, onPet, onSalir, cuarto, onCuarto, avance }) {
  const { vista, gestos, siFueToque } = useDeslizar();
  const [grande, setGrande] = useState(false);
  const [zoom, setZoom] = useState(1); // en pantalla grande la casa llena el alto
  const destino = useRef(null); // a dónde va el deslizamiento pedido con un botón
  const visto = useRef(cuarto);
  const actual = cuartoDe(cuarto);
  const estados = useMemo(() => Object.fromEntries(CUARTOS.map(c => [c.id, avanceCuarto(c, avance)])), [avance]);
  const abierto = estados[actual.id].abierto;

  // Los pandas se quedan en el último cuarto abierto que visitaron
  const [casaDe, setCasaDe] = useState(abierto ? actual.id : "sala");
  useEffect(() => { if (abierto) setCasaDe(actual.id); }, [abierto, actual.id]);

  const ir = (x, y, animado) => {
    const v = vista.current;
    v?.scrollTo({ left: x * zoom - v.clientWidth / 2, top: y * zoom - v.clientHeight / 2, behavior: animado ? suave() : "auto" });
  };
  const irACuarto = (c, animado) => ir(c.pandas.x, c.pandas.y - 150, animado);

  useEffect(() => {
    const medir = () => setZoom(Math.max(1, (vista.current?.clientHeight || 0) / CASA_MAPA.h));
    medir();
    addEventListener("resize", medir);
    return () => removeEventListener("resize", medir);
  }, [grande]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { irACuarto(cuartoDe(visto.current), false); }, [grande, zoom]); // eslint-disable-line react-hooks/exhaustive-deps

  const elegir = c => {
    destino.current = c.id;
    visto.current = c.id;
    onCuarto(c.id);
    irACuarto(c, true);
  };
  const alDeslizar = () => {
    const v = vista.current, x = (v.scrollLeft + v.clientWidth / 2) / zoom;
    const c = CUARTOS.find(q => x < q.x + q.w) || CUARTOS[CUARTOS.length - 1];
    if (destino.current) { // los cuartos de en medio no cuentan
      if (c.id === destino.current) destino.current = null;
      return;
    }
    if (c.id !== visto.current) { visto.current = c.id; onCuarto(c.id); }
  };
  const soltarDestino = () => { destino.current = null; };

  // Al poner un mueble, la casa lleva a verlo (no al abrir, cuando llega todo lo guardado)
  const puestos = useMemo(() => mueblesPuestos(garden), [garden]);
  const antes = useRef(null);
  const desde = useRef(Date.now());
  useEffect(() => {
    const nuevos = antes.current ? puestos.filter(m => !antes.current.includes(m.id)) : [];
    antes.current = puestos.map(m => m.id);
    if (nuevos.length !== 1 || Date.now() - desde.current < 1000) return;
    const [x, y] = nuevos[0].en[0];
    ir(x, y - nuevos[0].h / 2, true);
  }, [puestos]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (!grande) return;
    const salir = e => { if (e.key === "Escape") setGrande(false); };
    addEventListener("keydown", salir);
    return () => removeEventListener("keydown", salir);
  }, [grande]);

  const pandas = cuartoDe(casaDe).pandas;
  return (
    <div style={grande
      ? { position: "fixed", inset: 0, zIndex: 1002, background: "#e4c79a" }
      : { position: "relative", height: "clamp(380px, 58vh, 560px)", overflow: "hidden", background: "#e4c79a" }}>
      <style>{CSS}</style>
      <div ref={vista} className="jm-vista" tabIndex={0} aria-label="Casita: desliza para recorrerla" onScroll={alDeslizar}
        {...gestos} onPointerDown={e => { soltarDestino(); gestos.onPointerDown(e); }} onWheel={soltarDestino}>
        <div style={{ width: CASA_MAPA.w * zoom, height: CASA_MAPA.h * zoom, overflow: "hidden" }}>
          <div className="jm-mapa" style={{ width: CASA_MAPA.w, height: CASA_MAPA.h, transform: zoom === 1 ? undefined : `scale(${zoom})`, transformOrigin: "0 0" }}>
            {CUARTOS.map(c => (
              <React.Fragment key={c.id}>
                <img src={`/casa/${c.id}.webp`} alt="" draggable={false} style={{ left: c.x, top: 0, width: c.w, height: CASA_MAPA.h }} />
                {c.x > 0 && <div className="cm-muro" style={{ left: c.x - 13 }} />}
                {!estados[c.id].abierto && <div className="cm-velo" style={{ left: c.x, width: c.w }} />}
              </React.Fragment>
            ))}

            {puestos.flatMap(m => m.en.map(([x, y], i) => {
              const z = m.capa ?? y;
              return (
                <React.Fragment key={`${claveMueble(m.id)}-${i}`}>
                  {z > 1 && <Sombra x={x} y={y - 4} r={m.w * 0.47} z={z} color={MADERA} />}
                  <div className="cm-mueble" style={{ position: "absolute", left: x - m.w / 2, top: y - m.h, width: m.w, height: m.h, zIndex: z + 1, pointerEvents: "none" }}>
                    <img src={`/casa/obj/${m.id}.webp`} alt="" draggable={false} style={{ inset: 0, width: "100%", height: "100%", transform: i % 2 ? "scaleX(-1)" : undefined }} />
                  </div>
                  {night && m.luz && <Luz x={x + m.luz[0]} y={y + m.luz[1]} r={m.luz[2]} />}
                </React.Fragment>
              );
            }))}

            <button type="button" className="jm-puerta" onClick={siFueToque(onSalir)} aria-label="Salir al jardín"
              style={{ left: PUERTA.x - PUERTA.w / 2, top: PUERTA.y - PUERTA.h, width: PUERTA.w, height: PUERTA.h, zIndex: 2 }}>
              <span className="jm-letrero" style={{ left: "50%", top: 258 }}>Al jardín</span>
            </button>

            <PandasPareja key={casaDe} x={pandas.x} y={pandas.y} h={ALTO_PANDAS} sombra={MADERA} accessories={accessories} feliz={feliz} night={night} burbuja={burbuja} onPet={siFueToque(onPet)} />
            <div className="jm-noche" style={{ opacity: night ? 0.36 : 0 }} />
          </div>
        </div>
      </div>

      <div className="cm-cuartos" style={grande ? { paddingTop: "calc(env(safe-area-inset-top, 0px) + 10px)" } : undefined}>
        {CUARTOS.map(c => (
          <button key={c.id} type="button" aria-current={c.id === actual.id} aria-label={estados[c.id].abierto ? c.nombre : `${c.nombre}, cerrado`} onClick={() => elegir(c)}>
            {!estados[c.id].abierto && <Candado />}{c.nombre}
          </button>
        ))}
      </div>
      {!abierto && (
        <div className="cm-aviso" role="status">
          <Candado alto={42} relleno="#f8d35e" />
          <div style={{ fontFamily: "'Baloo 2',sans-serif", fontSize: "1.35rem", lineHeight: 1.15, margin: "4px 0" }}>{actual.nombre}</div>
          {textoAbre(actual.abre)} para abrir este cuarto.
          <div className="cm-barra"><div style={{ width: `${(estados[actual.id].lleva / estados[actual.id].meta) * 100}%` }} /></div>
          <div style={{ marginTop: 6, fontSize: "0.82rem", color: "#5a4a7d" }}>{textoLleva(actual.abre, estados[actual.id])}</div>
        </div>
      )}
      <button type="button" className="jm-boton" onClick={() => setGrande(g => !g)} style={{ right: 12, bottom: grande ? "calc(env(safe-area-inset-bottom, 0px) + 16px)" : 12 }}>{grande ? "Cerrar" : "Ver en grande"}</button>
    </div>
  );
}
