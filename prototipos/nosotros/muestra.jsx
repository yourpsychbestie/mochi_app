// Muestra de Nosotros reordenada (PROPUESTA, 25 dic 2026). Genera muestra-nosotros.html
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { writeFileSync } from "node:fs";
import { MochiSVG } from "../../src/components/MochiSVG";
import { BuzonSVG } from "../../src/components/BuzonSVG";

const M = (color, expression) => size => <MochiSVG color={color} expression={expression} size={size} weight={size < 50 ? 9 : 7} />;
const mochi = {
  gratitud: M("#F9C9A0", "enamorado"), momentos: M("#C3A6EC", "feliz"), acuerdos: M("#F6C6D4", "contento"),
  logros: M("#A8CF8E", "feliz"), diario: M("#A9C4F0", "contento"), frasquito: M("#E9A9DC", "enamorado"), privados: M("#DEDCE6", "contento"),
};
const CSS = `
@font-face{font-family:B;src:url(../../node_modules/@fontsource/baloo-2/files/baloo-2-latin-800-normal.woff2)}
@font-face{font-family:N;src:url(../../node_modules/@fontsource/nunito/files/nunito-latin-800-normal.woff2)}
*{box-sizing:border-box}body{margin:0;background:#f3ecfb}
.p{width:390px;height:844px;position:relative;overflow:hidden;background:#f3ecfb;font:800 16px B;color:#3f2f5a}
.h{background:#3f2f5a;color:#f8f3fc;height:102px;padding:42px 16px 0;display:flex;align-items:flex-start;gap:10px}
.h b{flex:1;font-size:26px;line-height:1.05}.h small{display:block;font:14px N;color:#cfc3e2;margin-top:3px}
.bam{background:#8b6fc9;border-radius:20px;padding:0 12px;height:32px;line-height:32px;font-size:15px;margin-top:6px}
.eng{width:44px;height:44px;border-radius:50%;background:#ffffff24;display:grid;place-items:center}
.e{height:142px;background:linear-gradient(#f3ecfb,#fbe3ec);border-radius:0 0 28px 28px;text-align:center;padding-top:6px}.e img{height:132px}
.c{background:#faf7fc;border:1.5px solid #3a2a5229;box-shadow:0 3px 0 #3a2a5229;border-radius:18px;display:flex;align-items:center}
.buz{margin:12px 14px 0;background:#fbe3ec;border-color:#e8608c4d;box-shadow:0 3px 0 #e8608c2e;padding:8px 14px;gap:14px}
.t{font-size:21px;line-height:1.1}.s{font:14.5px/1.25 N;color:#5d4c7a;margin-top:3px}
.l{font:800 13px N;color:#756391;margin:14px 18px 7px}
.g{display:grid;grid-template-columns:1fr 1fr;gap:10px;padding:0 14px}
.big{flex-direction:column;padding:12px 6px 11px;text-align:center}.big .t{margin-top:5px}
.med{padding:8px 10px;gap:9px;position:relative}.med .t{font-size:18px}.med .s{font-size:13.5px;margin-top:1px}
.sob{background:#c05068!important;color:#fff!important;border-radius:20px;padding:1px 9px;display:inline-block}
.g3{grid-template-columns:repeat(3,1fr);gap:8px}.ch{flex-direction:column;padding:7px 2px 6px;font-size:15px;line-height:1.15}
.n{position:absolute;bottom:0;left:0;right:0;height:72px;background:#faf7fc;border-top:1.5px solid #3a2a5229;display:flex;padding-top:8px}
.n div{flex:1;text-align:center;font:12.5px N;opacity:.55}.n div.on{opacity:1}.n img{height:30px;display:block;margin:0 auto 3px;max-width:60px;object-fit:contain}
svg{display:block}`;
const Big = ({ id, t, s }) => <div className="c big">{mochi[id](92)}<div className="t">{t}</div><div className="s">{s}</div></div>;
const Med = ({ id, t, s, sobre }) => <div className="c med">{mochi[id](54)}<div><div className="t">{t}</div><div className={sobre ? "s sob" : "s"}>{s}</div></div></div>;
const Chico = ({ id, t }) => <div className="c ch">{mochi[id](42)}{t}</div>;
const html = renderToStaticMarkup(
  <div className="p">
    <div className="h"><b>Ana & Luis<small>🔥 5 días de racha</small></b><span className="bam">45 🌿</span>
      <span className="eng"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#f8f3fc" strokeWidth="2.4" strokeLinecap="round">
        <circle cx="12" cy="12" r="6.2" /><circle cx="12" cy="12" r="2" />{[0, 45, 90, 135, 180, 225, 270, 315].map(a => <path key={a} d="M12 5.6V2.6" transform={`rotate(${a} 12 12)`} />)}</svg></span></div>
    <div className="e"><img src="../../public/lessons/lenguajes/pandas_corazon.png" /></div>
    <div className="c buz"><BuzonSVG nuevo size={88} /><div><div className="t" style={{ fontSize: 23 }}>Mensajes de amor</div><div className="s sob" style={{ marginTop: 6 }}>1 nuevo</div></div></div>
    <div className="l">LO NUESTRO</div>
    <div className="g"><Big id="gratitud" t="Gratitud" s="Dale las gracias" /><Big id="momentos" t="Momentos" s="3 guardados" /></div>
    <div className="g" style={{ marginTop: 11 }}><Med id="acuerdos" t="Acuerdos" s="2 firmados" /><Med id="logros" t="Logros" s="1 sobre" sobre /></div>
    <div className="l">SOLO TÚ 🔒</div>
    <div className="g g3"><Chico id="diario" t="Mi diario" /><Chico id="frasquito" t="Mi frasquito" /><Chico id="privados" t="Mis tests" /></div>
    <div className="n">{[["jardin", "Jardín"], ["raices", "Raíces"], ["camino", "Camino"], ["nosotros", "Nosotros"]].map(([i, t]) => <div key={i} className={i === "nosotros" ? "on" : ""}><img src={`../../public/menu/${i}.webp`} />{t}</div>)}</div>
  </div>);
writeFileSync("prototipos/nosotros/muestra-nosotros.html", `<!doctype html><meta charset="utf-8"><style>${CSS}</style>${html}`);
