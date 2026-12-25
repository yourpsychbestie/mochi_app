// La invitación con sobrecito: quien invita elige qué guardar (Invitar) y su pareja lo abre desde el enlace (SobreRecibido).
import React, { useEffect, useRef, useState } from "react";
import { CLAVE } from "../content/clave";
import { SOBRE as S } from "../content/sobre";
import { MAX_FRASE, opcionesSobre, fraseElegida, nombreSobre } from "../logic/sobre";
import { usePantallaVisible } from "../usePantallaVisible";

const L = "#3E3C3E";
const CSS = `
.sb{position:relative;min-height:100dvh;display:flex;flex-direction:column;background:#D9EEFB;color:#3F2F5A;font-family:'Baloo 2',sans-serif;font-weight:800;text-align:center;overflow-x:hidden}
.sb *{box-sizing:border-box}
.sb-ancho{width:100%;max-width:480px;margin:0 auto}
.sb-arriba{padding:calc(var(--margen-arriba, 0px) + 18px) 18px 0}
.sb-marca{font-size:25px;line-height:1.2;margin-bottom:12px}
.sb h1{font-size:33px;line-height:1.1;margin:0;font-weight:800;overflow-wrap:anywhere;text-wrap:balance}
.sb-sub{font:800 16px/1.35 'Nunito',sans-serif;color:#5D4C7A;margin:7px 0 0}
.sb-escena{position:relative;flex:1 0 auto;min-height:170px;display:flex;align-items:flex-end;justify-content:center;padding-top:20px}
.sb-pasto{position:absolute;left:0;bottom:0;width:100%}
.sb-nube,.sb-arbol{position:absolute}
.sb-pie{background:#B5D6A4;padding:0 20px calc(env(safe-area-inset-bottom, 0px) + 22px)}
.sb-papel{background:#FFFAF0;border-top:2.4px solid ${L};padding:16px 18px calc(env(safe-area-inset-bottom, 0px) + 14px)}
.sb button{font:inherit;color:inherit;cursor:pointer;-webkit-tap-highlight-color:transparent}
.sb button:focus-visible{outline:3px solid #3F2F5A;outline-offset:2px}
.sb .sb-boton{display:block;width:100%;min-height:56px;border:0;border-radius:20px;background:#E8608C;box-shadow:0 5px 0 #B84570;color:#fff;font-size:21px}
.sb .sb-boton:active:not(:disabled){transform:translateY(3px);box-shadow:0 2px 0 #B84570}
.sb .sb-boton:disabled{opacity:.5;cursor:default}
.sb .sb-liga{display:block;width:100%;min-height:44px;margin-top:10px;border:0;background:none;font-size:17px;color:#5D4C7A}
.sb-nota{font:800 14.5px/1.35 'Nunito',sans-serif;margin:0 0 12px;color:#5D4C7A}
.sb .sb-op{position:relative;display:block;width:100%;min-height:46px;border:2.4px solid ${L};border-radius:16px;padding:9px 44px 9px 14px;margin-bottom:9px;font-size:17px;line-height:1.22;text-align:left;background:#fff;overflow-wrap:anywhere}
.sb-op small{display:block;font:800 13px 'Nunito',sans-serif;color:#5D4C7A;margin-bottom:2px}
.sb .sb-op[aria-checked=true]{background:#FBE08A;border:3.5px solid #E8608C}
.sb-si{position:absolute;right:11px;top:50%;margin-top:-13px;width:26px;height:26px;border-radius:50%;background:#E8608C;display:grid;place-items:center}
.sb label{display:block;text-align:left;font-size:16px;margin:0 0 9px}
.sb input,.sb textarea{display:block;width:100%;min-height:46px;border:2.4px solid ${L};border-radius:14px;background:#fff;color:#3F2F5A;font:800 16px/1.35 'Nunito',sans-serif;padding:9px 14px;margin-top:2px;outline:none}
.sb textarea{resize:none;margin-bottom:9px}
.sb input:focus,.sb textarea:focus{border-color:#E8608C}
.sb input::placeholder,.sb textarea::placeholder{color:#7A6C93;opacity:1}
.sb-error{background:#FFE3EB;border:2px solid #B84570;border-radius:14px;padding:9px 12px;font:800 14.5px/1.35 'Nunito',sans-serif;margin:0 0 12px}
.sb-cerrado{position:relative;width:300px;height:330px;margin-bottom:22px}
.sb-cerrado img{position:absolute;left:50%;top:0;width:176px;margin-left:-88px}
.sb-abierto{position:relative;width:310px;max-width:calc(100vw - 24px);margin-bottom:22px;padding:124px 20px 46px}
.sb-abierto img{position:absolute;left:50%;top:0;width:150px;margin-left:-75px}
.sb-carta{position:relative;min-height:246px;border:2.6px solid ${L};border-radius:18px;background:#FBE08A;padding:20px 14px 104px;animation:sbSale .5s ease-out}
@keyframes sbSale{from{transform:translateY(90px)}}
.sb-dos{position:relative;display:flex;justify-content:center;gap:4px;margin-bottom:16px}
.sb-dos img{height:clamp(110px,22dvh,190px)}
@media(max-height:700px){.sb-arriba{padding-top:calc(var(--margen-arriba, 0px) + 10px)}.sb-marca{font-size:21px;margin-bottom:2px}.sb h1{font-size:28px}.sb-sub{font-size:14.5px;margin-top:4px}.sb-cerrado,.sb-abierto{zoom:.8}.sb-papel{padding-top:11px}.sb .sb-op{margin-bottom:7px;font-size:16px;min-height:44px}.sb label{margin-bottom:5px;font-size:15px}.sb-nota{margin-bottom:9px}.sb .sb-liga{margin-top:6px}}
@media(prefers-reduced-motion:reduce){.sb-carta{animation:none}}
`;
const CORA = "M7 13C2 9 0 6.5 0 4C0 1.5 1.8 0 3.7 0C5.2 0 6.3 .8 7 2C7.7 .8 8.8 0 10.3 0C12.2 0 14 1.5 14 4C14 6.5 12 9 7 13Z";
const Cora = ({ t }) => <path d={CORA} transform={t} fill="#E8608C" stroke="none" />;
const trazo = { stroke: L, strokeWidth: 2.6, strokeLinejoin: "round" };
const Nube = ({ ancho, ...style }) => <svg className="sb-nube" style={style} width={ancho} viewBox="0 0 72 36" aria-hidden="true"><path d="M14 34C2 34 0 20 11 18C11 6 28 2 34 11C42 2 60 6 58 18C72 18 72 34 60 34Z" fill="#fff" /></svg>;
const Arbol = ({ ancho, ...style }) => <img className="sb-arbol" src="/jardin/mini/cherry.webp" alt="" style={{ width: ancho, ...style }} />;
const con = (t, nombre) => t.replace("{nombre}", nombre || S.sinNombre);

function Escena({ pasto = "60%", arboles, children }) {
  return (
    <div className="sb-escena">
      <Nube ancho={60} left="5%" top="10%" /><Nube ancho={50} right="6%" top="3%" />
      <svg className="sb-pasto" height={pasto} viewBox="0 0 390 300" preserveAspectRatio="none" aria-hidden="true"><path d="M-4 40C90 6 300 6 394 40V310H-4Z" fill="#B5D6A4" stroke={L} strokeWidth="2.4" vectorEffect="non-scaling-stroke" /></svg>
      {arboles && <><Arbol ancho={104} left={-38} bottom="50%" /><Arbol ancho={116} right={-42} bottom="47%" /></>}
      {children}
    </div>
  );
}
const SobreSVG = ({ ancho = 300, style }) => (
  <svg width={ancho} viewBox="0 0 300 184" aria-hidden="true" style={{ position: "absolute", left: 0, bottom: 0, overflow: "visible", ...style }} {...trazo}>
    <rect x="2" y="2" width="296" height="180" rx="16" fill="#F6A9BD" /><path d="M5 176L118 88M295 176L182 88" fill="none" />
    <path d="M4 10Q8 2 18 2H282Q292 2 296 10L163 105Q150 114 137 105Z" fill="#FBD0DB" /><circle cx="150" cy="101" r="25" fill="#fff" /><Cora t="translate(137 90) scale(1.86)" />
  </svg>
);
const Arriba = ({ marca, titulo, sub }) => (
  <div className="sb-arriba sb-ancho">{marca && <div className="sb-marca">mochi</div>}<h1>{titulo}</h1>{sub && <p className="sb-sub">{sub}</p>}</div>
);
const Pantalla = ({ children, ...x }) => <main className="sb" {...x}><style>{CSS}</style>{children}</main>;

// ── Quien invita ── `onMandar(frase)` guarda el sobre y abre WhatsApp
export function Invitar({ fraseJacaranda, onMandar, onCerrar }) {
  const visible = usePantallaVisible();
  const opciones = opcionesSobre(fraseJacaranda);
  const [elegida, setElegida] = useState(opciones[0].id);
  const [propia, setPropia] = useState("");
  const [mandando, setMandando] = useState(false);
  const frase = fraseElegida(opciones, elegida, propia);
  const mandar = async () => {
    if (!frase || mandando) return;
    setMandando(true);
    try { await onMandar(frase); } finally { setMandando(false); }
  };
  return (
    <div role="dialog" aria-modal="true" aria-label={S.elegir.titulo} style={{ position: "fixed", left: 0, right: 0, ...visible, zIndex: 7000, overflowY: "auto", background: "#FFFAF0" }}>
      <Pantalla style={{ minHeight: "100%" }}>
        <button type="button" onClick={onCerrar} aria-label="Cerrar" style={{ position: "absolute", zIndex: 2, right: 12, top: "calc(var(--margen-arriba, 0px) + 10px)", width: 44, height: 44, borderRadius: "50%", border: 0, background: "#fff", padding: 0, display: "grid", placeItems: "center" }}>
          <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path d="M3 3l12 12M15 3L3 15" stroke="#3F2F5A" strokeWidth="3.6" /></svg>
        </button>
        <div className="sb-arriba sb-ancho" style={{ paddingLeft: 58, paddingRight: 58 }}><h1 style={{ fontSize: 27 }}>{S.elegir.titulo}</h1><p className="sb-sub">{S.elegir.sub}</p></div>
        <Escena pasto="50%">
          <div style={{ position: "relative", width: 150, height: 158, marginBottom: 12 }}>
            <img src="/jardin/panda-a.webp" alt="" style={{ position: "absolute", left: "50%", top: 0, height: 150, transform: "translateX(-50%)" }} />
            <SobreSVG ancho={124} style={{ left: 13 }} />
          </div>
        </Escena>
        <div className="sb-papel"><div className="sb-ancho">
          <div role="radiogroup" aria-label={S.elegir.titulo}>
            {[...opciones, { id: "propia", texto: S.elegir.propia }].map(o => (
              <button type="button" role="radio" aria-checked={elegida === o.id} key={o.id} className="sb-op" onClick={() => setElegida(o.id)}>
                {o.de && <small>{o.de}</small>}{o.texto}
                {elegida === o.id && <span className="sb-si" aria-hidden="true"><svg viewBox="0 0 18 14" width="14"><path d="M0 7L3 4L7 8L15 0L18 3L7 14Z" fill="#fff" /></svg></span>}
              </button>
            ))}
          </div>
          {elegida === "propia" && <textarea autoFocus rows={2} maxLength={MAX_FRASE} value={propia} onChange={e => setPropia(e.target.value)} placeholder={S.elegir.placeholder} aria-label={S.elegir.placeholder} />}
          <p className="sb-nota">{S.elegir.nota}</p>
          <button type="button" className="sb-boton" disabled={!frase || mandando} onClick={mandar}>{mandando ? S.elegir.mandando : S.elegir.boton}</button>
        </div></div>
      </Pantalla>
    </div>
  );
}

// ── Quien recibe ── `leer()` → { nombre, frase, code } o null si ya no se puede abrir; truena si no hay internet
// `onEntrar({ code, nombre, correo, clave, conCuenta })` une la cuenta; `error` y `cargando` vienen del registro
export function SobreRecibido({ leer, onOlvide, onEntrar, onSalir, error, cargando }) {
  const [sobre, setSobre] = useState(null);
  const [paso, setPaso] = useState("buscando");
  const [f, setF] = useState({ nombre: "", correo: "", clave: "" });
  const [conCuenta, setConCuenta] = useState(false);
  const [enlace, setEnlace] = useState(null); // { ok, texto } del enlace para la contraseña nueva
  const [pidiendo, setPidiendo] = useState(false);
  const vivo = useRef(true);
  const buscar = () => {
    setPaso("buscando");
    leer().then(s => { if (!vivo.current) return; setSobre(s); setPaso(s ? "cerrado" : "noAbre"); }, () => vivo.current && setPaso("sinInternet"));
  };
  useEffect(() => { vivo.current = true; buscar(); return () => { vivo.current = false; }; }, []); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { window.scrollTo(0, 0); }, [paso]);
  const nombre = nombreSobre(sobre?.nombre);

  if (paso === "buscando") return <Pantalla><Arriba marca titulo={S.buscando} /><Escena arboles /></Pantalla>;
  if (paso === "noAbre" || paso === "sinInternet") {
    const t = S[paso];
    return (
      <Pantalla><Arriba marca titulo={t.titulo} sub={t.sub} />
        <Escena arboles><img src="/jardin/panda-a.webp" alt="" style={{ position: "relative", height: 210, marginBottom: 24 }} /></Escena>
        <div className="sb-pie"><div className="sb-ancho"><button type="button" className="sb-boton" onClick={paso === "noAbre" ? onSalir : buscar}>{t.boton}</button></div></div>
      </Pantalla>
    );
  }
  if (paso === "cerrado") return (
    <Pantalla><Arriba marca titulo={con(S.cerrado.titulo, nombre)} sub={S.cerrado.sub} />
      <Escena arboles><div className="sb-cerrado"><img src="/jardin/panda-a.webp" alt="" /><SobreSVG /><div style={{ position: "absolute", left: 0, right: 0, bottom: 20, fontSize: 23 }}>{S.cerrado.para}</div></div></Escena>
      <div className="sb-pie"><div className="sb-ancho"><button type="button" className="sb-boton" onClick={() => setPaso("abierto")}>{S.cerrado.boton}</button><p className="sb-nota" style={{ margin: "16px 0 0", color: "#3F2F5A" }}>{S.cerrado.nota}</p></div></div>
    </Pantalla>
  );
  if (paso === "abierto") return (
    <Pantalla><Arriba marca titulo={con(S.abierto.titulo, nombre)} />
      <Escena arboles>
        <div className="sb-abierto"><img src="/jardin/panda-a.webp" alt="" />
          <svg width="100%" height="200" viewBox="0 0 310 200" preserveAspectRatio="none" aria-hidden="true" style={{ position: "absolute", left: 0, bottom: 0, overflow: "visible" }} {...trazo}><path d="M3 82L141 -14Q155 -23 169 -14L307 82Z" fill="#E98BA6" /><rect x="3" y="80" width="304" height="60" fill="#E98BA6" stroke="none" /></svg>
          <div className="sb-carta"><div style={{ fontSize: sobre.frase.length > 80 ? 20 : 25, lineHeight: 1.2, textWrap: "balance", overflowWrap: "anywhere" }}>{sobre.frase}</div>{nombre && <div style={{ fontSize: 17, color: "#5D4C7A", marginTop: 9, overflowWrap: "anywhere" }}>{nombre}</div>}</div>
          <svg width="100%" height="200" viewBox="0 0 310 200" preserveAspectRatio="none" aria-hidden="true" style={{ position: "absolute", left: 0, bottom: 0, overflow: "visible" }} {...trazo}><path d="M3 82L141 148Q155 155 169 148L307 82V184Q307 198 293 198H17Q3 198 3 184Z" fill="#F6A9BD" /><circle cx="155" cy="153" r="23" fill="#fff" /><Cora t="translate(143 143) scale(1.7)" /></svg>
        </div>
      </Escena>
      <div className="sb-papel"><div className="sb-ancho"><p className="sb-nota" style={{ fontSize: 16, color: "#3F2F5A" }}>{S.abierto.que}</p>
        <button type="button" className="sb-boton" onClick={() => setPaso("entrar")}>{S.abierto.boton}</button><button type="button" className="sb-liga" onClick={onSalir}>{S.abierto.no}</button></div></div>
    </Pantalla>
  );
  const E = S.entrar;
  const listo = f.correo.trim() && (conCuenta ? f.clave : f.nombre.trim() && f.clave.length >= 6);
  const campo = (k, titulo, ph, x) => <label>{titulo}<input value={f[k]} onChange={e => setF(v => ({ ...v, [k]: e.target.value }))} placeholder={ph} {...x} /></label>;
  return (
    <Pantalla><Arriba titulo={E.titulo} sub={conCuenta ? E.conCuenta.sub : con(E.sub, nombre || "tu pareja")} />
      <Escena><div className="sb-dos"><img src="/jardin/panda-a.webp" alt="" /><img src="/jardin/panda-b.webp" alt="" style={{ filter: "brightness(0) invert(1)", opacity: 0.62 }} /></div></Escena>
      <form className="sb-papel" onSubmit={e => { e.preventDefault(); if (listo && !cargando) { setEnlace(null); onEntrar({ code: sobre.code, ...f, conCuenta }); } }}><div className="sb-ancho">
        {error && !enlace && <p className="sb-error" role="alert">{error}</p>}
        {enlace && <p className={enlace.ok ? "sb-nota" : "sb-error"} role="status" style={enlace.ok ? { color: "#3F2F5A", fontSize: 16 } : undefined}>{enlace.texto}</p>}
        {!conCuenta && campo("nombre", E.nombre, E.nombrePh, { autoComplete: "given-name", maxLength: 40 })}
        {campo("correo", E.correo, E.correoPh, { type: "email", autoComplete: "email", autoCapitalize: "none" })}
        {campo("clave", E.clave, conCuenta ? E.conCuenta.clavePh : E.clavePh, { type: "password", autoComplete: conCuenta ? "current-password" : "new-password" })}
        <button type="submit" className="sb-boton" style={{ marginTop: 16 }} disabled={!listo || cargando}>{cargando ? E.entrando : E.boton}</button>
        {conCuenta && <button type="button" className="sb-liga" disabled={pidiendo} onClick={async () => { setPidiendo(true); setEnlace(await onOlvide(f.correo)); setPidiendo(false); }}>{pidiendo ? CLAVE.mandando : CLAVE.liga}</button>}
        <button type="button" className="sb-liga" onClick={() => { setEnlace(null); setConCuenta(c => !c); }}>{conCuenta ? E.conCuenta.volver : E.yaTengo}</button>
      </div></form>
    </Pantalla>
  );
}
