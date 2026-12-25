import React, { useEffect, useMemo, useRef, useState } from "react";
import { nivelAgua, objetosVisibles } from "../logic/jardin";
import { floresJardin, porBrotar } from "../logic/gratitud";
import { MAPA, CENTRO, PANDAS, CASITA, OBJETOS, FLOR, LUGARES_FLOR } from "./jardinMapa.config";
import { CSS_MAPA, suave, useDeslizar, ALTO_RECUADRO, BotonesZoom, PistaGestos, Sombra, Luz, PandasPareja } from "./mapaBase";

// Jardín grande que se recorre con el dedo. El scroll es el nativo del teléfono; con mouse se arrastra.
const RUTA = "/jardin/";
// Con poca agua el jardín descansa: colores más suaves, nunca seco
const TONO = ["saturate(.85)", "saturate(.85)", "none", "none", "saturate(1.08)"];
const ARCHIVO = { swallow2: "swallow1" };

const CSS = `${CSS_MAPA}
.jm-nada{animation:jmNada ease-in-out infinite alternate}
@keyframes jmNada{from{transform:translate(34px,-38px) rotate(4deg)}to{transform:translate(-42px,42px) rotate(-5deg)}}
.jm-pasa{position:absolute;left:0;animation:jmPasa linear infinite;will-change:transform}
@keyframes jmPasa{from{transform:translateX(-320px)}to{transform:translateX(${MAPA.w + 40}px)}}
.jm-vuela{position:absolute;left:0;animation:jmVuela linear infinite;will-change:transform}
@keyframes jmVuela{0%{transform:translate(${MAPA.w + 40}px,0)}25%{transform:translate(1600px,-50px)}50%{transform:translate(1040px,24px)}75%{transform:translate(450px,-46px)}100%{transform:translate(-260px,8px)}}
.jm-mapa .jm-suelo{filter:brightness(0);opacity:.1}
.jm-bicho{position:absolute;z-index:4500;width:40px;height:40px;border-radius:50%;pointer-events:none;background:radial-gradient(circle,#fffbd0 0 9%,#f9f08b 12%,#f3ee8a55 30%,#f3ee8a00 65%);animation:jmBrilla 3s ease-in-out infinite alternate}
@keyframes jmBrilla{from{opacity:.15;transform:none}to{opacity:1;transform:translate(14px,-22px)}}
.jm-brota{transform-origin:50% 100%;animation:jmBrota .7s ease .7s both}
@keyframes jmBrota{0%{transform:scale(0)}65%{transform:scale(1.18)}100%{transform:scale(1)}}
@media(prefers-reduced-motion:reduce){.jm-brota{animation:none}.jm-nada,.jm-bicho{animation:none}.jm-pasa{animation:none;transform:translateX(700px)}.jm-vuela{animation:none;transform:translateX(1480px)}}
`;

// Luciérnagas siempre en el mismo lugar, lejos de las caras de los pandas
const BICHOS = (() => {
  let q = 7;
  const az = () => (q = (q * 16807) % 2147483647) / 2147483647;
  return Array.from({ length: 46 }, () => ({ x: 50 + az() * (MAPA.w - 100), y: 240 + az() * (MAPA.h - 310), d: -az() * 6, t: 2.4 + az() * 2.4 }))
    .filter(b => !(b.x > 1130 && b.x < 1490 && b.y > 540 && b.y < 870));
})();

const CLAVE_INTRO = "mochi-jardin-intro";
const leer = k => { try { return localStorage.getItem(k); } catch { return "1"; } };
const guardar = k => { try { localStorage.setItem(k, "1"); } catch { /* sin guardado */ } };

// Última flor de gracias que ya se vio brotar en este teléfono. La primera vez no brotan todas las de antes.
const CLAVE_FLOR = "mochi-jardin-flor";
const guardarFlor = v => { try { localStorage.setItem(CLAVE_FLOR, JSON.stringify(v)); } catch { /* sin guardado */ } return v; };
const leerFlor = () => {
  try { const v = JSON.parse(localStorage.getItem(CLAVE_FLOR)); if (v?.t) return v; } catch { /* sin guardado */ }
  return guardarFlor({ t: Date.now() - 120000, id: null });
};

const Dibujo = ({ id, x, y, w, h, z, filtro, className, style }) => (
  <img src={`${RUTA}obj/${ARCHIVO[id] || id}.webp`} alt="" draggable={false} className={className}
    style={{ left: x - w / 2, top: y - h, width: w, height: h, zIndex: z, filter: filtro === "none" ? undefined : filtro, ...style }} />
);

// Nube o golondrina que cruza el jardín, con su sombra en el pasto
function Vuelo({ tipo, id, w, h, y, dur, desde, alto, pares = [[0, 0, 1]], opacity }) {
  return (
    <div className={tipo} style={{ top: y, zIndex: 5000, animationDuration: `${dur}s`, animationDelay: `${desde}s`, pointerEvents: "none", opacity }}>
      {[true, false].flatMap(suelo => pares.map(([px, py, k], i) => (
        <img key={`${suelo}${i}`} src={`${RUTA}obj/${ARCHIVO[id] || id}.webp`} alt="" draggable={false} className={suelo ? "jm-suelo" : undefined}
          style={{ left: px, top: py + (suelo ? alto : 0), width: w * k, height: h * k }} />
      )))}
    </div>
  );
}

export default function JardinMapa({ garden, accessories, water, night, feliz, burbuja, gratitud, pausa, onPet, onEntrar, compacto = false, alto, tapa = 0, falta, onGrande }) {
  // `compacto`: el jardín de la pantalla Hoy. Solo se mira; al tocarlo se abre en grande.
  // `tapa` = cuánto le cubre abajo la tarjeta; `falta` = lado del panda que todavía no llega
  const [grande, setGrande] = useState(false);
  const { vista, lienzo, z, tope, acercar, iniciarZoom, fijarZoom, presentar, gestos, siFueToque } = useDeslizar(MAPA, compacto && !grande);
  const fijo = compacto && !grande;
  const [lejos, setLejos] = useState(false);

  const nivel = nivelAgua(water);
  const filtro = TONO[nivel];
  const visibles = useMemo(() => objetosVisibles(garden), [garden]);
  const hay = id => visibles.includes(id);

  const meta = () => {
    const v = vista.current;
    const dentro = (c, largo, ver) => Math.max(0, Math.min(largo * z.current - ver, c * z.current - ver / 2));
    return { left: dentro(CENTRO.x, MAPA.w, v.clientWidth), top: dentro(CENTRO.y, MAPA.h, v.clientHeight) };
  };
  // En la pantalla Hoy caben los pandas y la casita, con los pandas parados arriba de la tarjeta
  const metaFija = () => {
    const v = vista.current, libre = v.clientHeight - tapa;
    return { left: Math.max(0, 1500 * z.current - v.clientWidth / 2), top: Math.max(0, (PANDAS.y + 40) * z.current - libre) };
  };
  const centrar = conAnimacion => vista.current?.scrollTo({ ...(fijo ? metaFija() : meta()), behavior: conAnimacion ? suave() : "auto" });
  useEffect(() => { onGrande?.(grande); }, [grande]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => {
    if (!fijo) return undefined;
    const acomodar = () => { const v = vista.current; fijarZoom(Math.max(0.27, (v.clientHeight - tapa) / 880)); centrar(false); };
    acomodar();
    const ro = new ResizeObserver(acomodar);
    ro.observe(vista.current);
    return () => ro.disconnect();
  }, [fijo, tapa]); // eslint-disable-line react-hooks/exhaustive-deps

  // La primera vez que entran se ve el centro del jardín y luego se desliza a los pandas, para que noten que hay más
  useEffect(() => {
    if (fijo) return undefined;
    const primera = !grande && !leer(CLAVE_INTRO);
    iniciarZoom();
    if (!primera) { centrar(false); return; } // scrollTo devuelve una promesa en navegadores nuevos: no regresarla al efecto
    const v = vista.current;
    v.scrollLeft = (v.scrollWidth - v.clientWidth) / 2;
    const t = setTimeout(() => { guardar(CLAVE_INTRO); presentar(CENTRO); }, 900);
    const quieto = () => { clearTimeout(t); guardar(CLAVE_INTRO); }; // si ya empezaron a moverlo, no se les quita el control
    const eventos = ["pointerdown", "touchstart", "wheel"];
    eventos.forEach(n => v.addEventListener(n, quieto, { passive: true }));
    return () => { clearTimeout(t); eventos.forEach(n => v.removeEventListener(n, quieto)); };
  }, [grande]); // eslint-disable-line react-hooks/exhaustive-deps

  // Al colocar algo nuevo, el jardín lleva a verlo (no al abrir, cuando llega todo lo guardado)
  const antes = useRef(null);
  const abierto = useRef(Date.now());
  useEffect(() => {
    const nuevos = antes.current ? visibles.filter(id => !antes.current.includes(id) && id !== "tina") : [];
    antes.current = visibles;
    const o = nuevos.length === 1 && Date.now() - abierto.current > 2000 && OBJETOS[nuevos[0]];
    if (!o || o.aparte || fijo) return;
    const { x, y } = o.tina && !visibles.includes("pond") ? o.tina : o;
    const v = vista.current;
    v.scrollTo({ left: x * z.current - v.clientWidth / 2, top: (y - o.h / 2) * z.current - v.clientHeight / 2, behavior: suave() });
  }, [visibles]); // eslint-disable-line react-hooks/exhaustive-deps

  // Flores de gracias: las nuevas esperan escondidas, el jardín va a la más reciente y brotan.
  // `pausa`: hay una hoja encima y no se vería.
  const flores = useMemo(() => floresJardin(gratitud, LUGARES_FLOR.length), [gratitud]);
  const [visto, setVisto] = useState(leerFlor);
  const [brotando, setBrotando] = useState([]);
  const nuevas = useMemo(() => porBrotar(flores, visto), [flores, visto]);
  const [finIntro] = useState(() => (compacto || leer(CLAVE_INTRO) ? 0 : Date.now() + 2800)); // la primera visita se desliza sola a los pandas: se espera a que acabe
  const volver = useRef(0);
  useEffect(() => () => clearTimeout(volver.current), [fijo]);
  useEffect(() => {
    if (pausa || !nuevas.length) return;
    const t = setTimeout(() => {
      const ultima = nuevas[nuevas.length - 1], [x, y] = LUGARES_FLOR[ultima.lugar], v = vista.current;
      v.scrollTo({ left: x * z.current - v.clientWidth / 2, top: (y - FLOR.h / 2) * z.current - v.clientHeight / 2, behavior: suave() });
      setBrotando(nuevas.map(f => f.id));
      setVisto(guardarFlor({ t: ultima.t, id: ultima.id }));
      if (fijo) volver.current = setTimeout(() => centrar(true), 3200); // aquí no se puede deslizar: regresa solo
    }, Math.max(600, finIntro - Date.now()));
    return () => clearTimeout(t);
  }, [nuevas, pausa]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (!grande) return;
    const salir = e => { if (e.key === "Escape") setGrande(false); };
    addEventListener("keydown", salir);
    return () => removeEventListener("keydown", salir);
  }, [grande]);

  const alDeslizar = () => {
    const v = vista.current, m = meta();
    setLejos(Math.hypot(v.scrollLeft - m.left, v.scrollTop - m.top) > 150);
  };

  return (
    <div style={grande
      ? { position: "fixed", inset: 0, zIndex: 1002, background: night ? "#5e726f" : "#abcb78", transition: "background 1s" } // de noche, el pasto con el velo azul
      : { position: "relative", height: alto || ALTO_RECUADRO, overflow: "hidden", background: night ? "#5e726f" : "#abcb78", transition: "background 1s" }}>
      <style>{CSS}</style>
      <div ref={vista} className="jm-vista" tabIndex={0} aria-label={fijo ? "Jardín" : "Jardín: desliza para recorrerlo"} onScroll={alDeslizar} {...(fijo ? {} : gestos)}
        style={fijo ? { overflow: "hidden", touchAction: "pan-y", cursor: "pointer" } : undefined} onClick={fijo ? e => { if (!e.target.closest("button")) setGrande(true); } : undefined}>
        <div ref={lienzo} className="jm-lienzo"><div className="jm-mapa" style={{ width: MAPA.w, height: MAPA.h }}>
          <img src={`${RUTA}fondo.webp`} alt="" draggable={false} style={{ left: 0, top: 0, width: MAPA.w, height: MAPA.h }} />
          {flores.map(f => {
            if (nuevas.includes(f)) return null;
            const [x, y] = LUGARES_FLOR[f.lugar];
            return <img key={f.id} src={`/gratitud/flor-${f.color}.webp`} alt="" draggable={false} className={brotando.includes(f.id) ? "jm-brota" : undefined}
              style={{ left: x - FLOR.w / 2, top: y - FLOR.h, width: FLOR.w, height: FLOR.h, zIndex: y }} />;
          })}

          {visibles.map(id => {
            const base = OBJETOS[id];
            if (!base || base.aparte) return null;
            const o = base.tina && !hay("pond") ? { ...base, ...base.tina } : base;
            const z = o.capa ?? o.y;
            return (
              <React.Fragment key={id}>
                {o.s && <Sombra x={o.x} y={o.y - 5} r={o.w * o.s} z={z} />}
                <Dibujo id={id} x={o.x} y={o.y} w={o.w} h={o.h} z={z} filtro={filtro} className={o.nada ? "jm-nada" : undefined}
                  style={o.nada ? { animationDuration: `${o.nada}s` } : undefined} />
                {night && o.luz?.map(([dx, dy, r]) => <Luz key={dx} x={o.x + dx} y={o.y + dy} r={r} />)}
              </React.Fragment>
            );
          })}

          {onEntrar && <>
            <button type="button" className="jm-puerta" onClick={siFueToque(onEntrar)} aria-label="Entrar a la casita"
              style={{ left: CASITA.x - CASITA.w / 2, top: CASITA.y - CASITA.h, width: CASITA.w, height: CASITA.h, zIndex: CASITA.y }}>
              <img src="/casa/casita.webp" alt="" draggable={false} style={{ inset: 0, width: "100%", height: "100%", filter: filtro === "none" ? undefined : filtro }} />
            </button>
            {night && [-1, 1].map(l => <Luz key={l} x={CASITA.x + l * CASITA.w * 0.3} y={CASITA.y - CASITA.h * 0.25} r={74} />)}
          </>}

          <PandasPareja {...PANDAS} accessories={accessories} feliz={feliz} night={night} burbuja={burbuja} onPet={siFueToque(onPet)} falta={falta} />

          {hay("clouds") && [[70, 120, -70, 232, 152, 140], [240, 150, -95, 176, 115, 120], [945, 135, -20, 208, 136, 110]].map(([y, dur, desde, w, h, alto]) => (
            <Vuelo key={y} tipo="jm-pasa" id="clouds" w={w} h={h} y={y} dur={dur} desde={desde} alto={alto} opacity={night ? 0.55 : 1} />
          ))}
          {!night && hay("swallow1") && <Vuelo tipo="jm-vuela" id="swallow1" w={88} h={71} y={350} dur={30} desde={-12} alto={96} />}
          {!night && hay("swallow2") && <Vuelo tipo="jm-vuela" id="swallow2" w={80} h={64} y={140} dur={36} desde={-15} alto={104} pares={[[0, 0, 1], [98, 42, 0.88]]} />}
          <div className="jm-noche" style={{ opacity: night ? 0.54 : 0 }} />
          {hay("firefly") && <div style={{ opacity: night ? 1 : 0.6 }}>
            {BICHOS.map((b, i) => <div key={i} className="jm-bicho" style={{ left: b.x, top: b.y, animationDelay: `${b.d}s`, animationDuration: `${b.t}s` }} />)}
          </div>}
        </div></div>
      </div>

      {/* Sol y luna en su circulito de cielo, para que no parezcan encimados en el mapa */}
      {[["sun", !night], ["moongate", night]].map(([id, activo]) => hay(id) && activo && (
        <img key={id} src={`${RUTA}obj/${id}.webp`} alt="" draggable={false}
          style={{ position: "absolute", zIndex: 2, right: 12, top: grande ? "calc(env(safe-area-inset-top, 0px) + 12px)" : 10, width: 68, height: 68, boxSizing: "border-box", padding: 5, objectFit: "contain", borderRadius: "50%", border: "2.5px solid #3e3c3e", background: night ? "#5a5290" : "#c4e4f6", pointerEvents: "none" }} />
      ))}
      {fijo && <button type="button" onClick={() => setGrande(true)} aria-label="Ver el jardín en grande"
        style={{ position: "absolute", zIndex: 2, left: 12, top: 12, width: 44, height: 44, padding: 0, borderRadius: "50%", border: "2.4px solid #3e3c3e", background: "#fffdf8", display: "grid", placeItems: "center", cursor: "pointer" }}>
        <svg viewBox="0 0 20 20" width="20" height="20" fill="none" stroke="#3e3c3e" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 3h5v5M17 3l-6 6M8 17H3v-5M3 17l6-6" /></svg>
      </button>}
      {!fijo && <>
      {lejos && <button type="button" className="jm-boton" onClick={() => centrar(true)} style={{ left: 12, bottom: grande ? "calc(env(safe-area-inset-bottom, 0px) + 16px)" : 12, background: "#e4daf5" }}>Volver con los pandas</button>}
      <PistaGestos vista={vista} clave="mochi-pista-jardin" />
      <BotonesZoom tope={tope} acercar={acercar} abajo={grande ? "calc(env(safe-area-inset-bottom, 0px) + 70px)" : 66} />
      <button type="button" className="jm-boton" onClick={() => setGrande(g => !g)} style={{ right: 12, bottom: grande ? "calc(env(safe-area-inset-bottom, 0px) + 16px)" : 12 }}>{grande ? "Cerrar" : "Ver en grande"}</button>
      </>}
    </div>
  );
}
