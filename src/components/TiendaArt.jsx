import { useId } from 'react';

// Ropa de los pandas: íconos de la tienda, catálogo y cómo se ve puesta.
// Cada ícono vive en una caja de 100×100.

const INK = "#3d2b1f";
const GRAY = "#6c6c76";
const SW = 3;

const o = (fill, s = SW) => ({ fill, stroke: INK, strokeWidth: s, strokeLinejoin: "round", strokeLinecap: "round" });
const ln = (s = SW, stroke = INK) => ({ fill: "none", stroke, strokeWidth: s, strokeLinecap: "round", strokeLinejoin: "round" });

const G = {
  leaf: "#8fd07a", leafD: "#5fae68", bamboo: "#a3d67c", bambooL: "#d9eeb0",
  trunk: "#b47a4e", pink: "#f6a3bd", pinkL: "#f9cddc", red: "#ee6b6b", yellow: "#f8d35e",
  gold: "#f8c94a", orange: "#f6a04e", lilac: "#c9b3ea", lilacD: "#b49be0", blue: "#8fb8e8",
  sky: "#9cc7ee", cream: "#fdf4dc", white: "#fffdf8", brown: "#4a3a32",
};

function Leaf({ x, y, len = 18, w = 6, rot = 0, fill = G.leaf, s = 2.2 }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot})`}>
      <path d={`M0 0 Q${len / 2} ${-w} ${len} 0 Q${len / 2} ${w} 0 0Z`} {...o(fill, s)} />
      <path d={`M2 0 L${len - 4} 0`} {...ln(s * 0.55)} opacity="0.55" />
    </g>
  );
}

function Flor({ x, y, r = 6, fill = G.pink, center = G.gold, s = 1.8 }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      {[0, 72, 144, 216, 288].map(a => (
        <circle key={a} cx={Math.cos((a - 90) * Math.PI / 180) * r * 0.85} cy={Math.sin((a - 90) * Math.PI / 180) * r * 0.85} r={r * 0.6} {...o(fill, s)} />
      ))}
      <circle r={r * 0.42} {...o(center, s)} />
    </g>
  );
}

// Ícono de traje: la prenda sola, con su diseño recortado a la silueta
const CAMISA = "M30 24 L42 19 C44 26 56 26 58 19 L70 24 L86 40 L76 50 L70 44 L70 82 L30 82 L30 44 L24 50 L14 40Z";
function Camisa({ fill, puno, children, detras = null, encima = null, s = SW }) {
  const clip = useId().replace(/:/g, "");
  return (
    <g>
      {detras}
      <defs><clipPath id={clip}><path d={CAMISA} /></clipPath></defs>
      <path d={CAMISA} fill={fill} />
      <g clipPath={`url(#${clip})`}>
        {children}
        <path d="M86 40 L76 50 L72 46 L82 36Z M14 40 L24 50 L28 46 L18 36Z" {...o(puno, s * 0.7)} />
      </g>
      <path d={CAMISA} {...o("none", s)} />
      {encima}
    </g>
  );
}

// ═══════════════════════════════════════════════
// ÍCONOS (caja 100×100). Cada uno recibe el grosor de línea para poder escalarse.
// ═══════════════════════════════════════════════
export const ART = {
  // ── Ropa (íconos)
  lazo_mono: (s = SW) => (
    <g>
      <path d="M46 56 L36 82 L43 78 L47 84 L51 58 M54 56 L64 82 L57 78 L53 84 L49 58" {...o(G.pink, s)} />
      <path d="M50 50 C36 30 14 34 16 50 C18 66 38 64 50 54Z" {...o(G.pink, s)} />
      <path d="M50 50 C64 30 86 34 84 50 C82 66 62 64 50 54Z" {...o(G.pink, s)} />
      <path d="M24 46 C30 48 36 50 42 52 M76 46 C70 48 64 50 58 52" {...ln(s * 0.7)} opacity="0.5" />
      <rect x="43" y="44" width="14" height="16" rx="6" {...o(G.pink, s)} />
    </g>
  ),
  gorro_tejido: (s = SW) => (
    <g>
      <path d="M27 66 C27 34 73 34 73 66Z" {...o("#f6b955", s)} />
      {[38, 50, 62].map(x => <path key={x} d={`M${x} 44 L${x} 64`} {...ln(s * 0.6)} opacity="0.5" />)}
      <rect x="23" y="64" width="54" height="17" rx="7" {...o("#f8d79a", s)} />
      {[31, 39, 47, 55, 63, 71].map(x => <path key={x} d={`M${x} 68 L${x} 77`} {...ln(s * 0.6)} opacity="0.55" />)}
      <circle cx="50" cy="30" r="9" {...o("#fff7ea", s)} />
    </g>
  ),
  sombrero_paja: (s = SW) => (
    <g>
      <ellipse cx="50" cy="66" rx="43" ry="12" {...o("#f8dca0", s)} />
      <path d="M30 64 C30 38 70 38 70 64Z" {...o("#f8dca0", s)} />
      <path d="M30.5 56 C42 59 58 59 69.5 56 L70 63 C58 66 42 66 30 63Z" {...o("#f49cb6", s * 0.8)} />
      <Flor x={62} y={59} r={5} fill="#fff" s={s * 0.55} />
    </g>
  ),
  corona_flores: (s = SW) => (
    <g>
      <path d="M14 70 C30 52 70 52 86 70" {...ln(s + 3)} /><path d="M14 70 C30 52 70 52 86 70" {...ln(s, "#7cc47a")} />
      <Leaf x={24} y={63} len={10} w={4} rot={-120} fill="#7cc47a" s={s * 0.7} />
      <Leaf x={76} y={63} len={10} w={4} rot={-60} fill="#7cc47a" s={s * 0.7} />
      {[[18, 66, "#f49cb6"], [32, 57, G.gold], [50, 54, "#fff"], [68, 57, "#c9b3ea"], [82, 66, "#f49cb6"], [41, 54, "#c9b3ea"], [59, 54, G.gold]].map(([x, y, c], i) => <Flor key={i} x={x} y={y} r={5.5} fill={c} s={s * 0.6} />)}
    </g>
  ),
  boina: (s = SW) => (
    <g>
      <path d="M56 40 L58 33" {...ln(s)} />
      <ellipse cx="50" cy="58" rx="36" ry="18" {...o("#ee8a8a", s)} transform="rotate(-5 50 58)" />
      <ellipse cx="38" cy="51" rx="9" ry="4" fill="#fff" opacity="0.4" transform="rotate(-15 38 51)" />
    </g>
  ),
  corona: (s = SW) => (
    <g>
      <path d="M22 74 L18 34 L36 52 L50 28 L64 52 L82 34 L78 74Z" {...o(G.gold, s)} />
      <rect x="21" y="63" width="58" height="13" rx="3" {...o("#f6bb3a", s)} />
      <circle cx="34" cy="69.5" r="3.2" {...o("#8fb8e8", s * 0.6)} />
      <circle cx="50" cy="69.5" r="3.6" {...o("#f49cb6", s * 0.6)} />
      <circle cx="66" cy="69.5" r="3.2" {...o("#8fb8e8", s * 0.6)} />
      {[[18, 34], [50, 28], [82, 34]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="3.5" {...o("#fff", s * 0.7)} />)}
    </g>
  ),
  lentes: (s = SW) => (
    <g>
      <path d="M18 48 L6 42 M82 48 L94 42" {...ln(s)} />
      <circle cx="32" cy="50" r="14" {...o("#e2effa", s * 1.1)} />
      <circle cx="68" cy="50" r="14" {...o("#e2effa", s * 1.1)} />
      <path d="M46 49 Q50 45 54 49" {...ln(s)} />
      <path d="M26 44 L30 41" {...ln(s * 0.8, "#fff")} />
    </g>
  ),
  bufanda: (s = SW) => (
    <g>
      <rect x="58" y="44" width="15" height="36" rx="3" {...o(G.sky, s)} />
      <path d="M58 64 L73 64" {...ln(s * 1.6, "#fff")} /><path d="M58 64 L73 64" {...ln(s * 0.5)} opacity="0.3" />
      {[61, 65.5, 70].map(x => <path key={x} d={`M${x} 80 L${x} 86`} {...ln(s * 0.7)} />)}
      <path d="M16 36 C16 27 84 27 84 36 L84 46 C84 53 16 53 16 46Z" {...o(G.sky, s)} />
      <path d="M17 41 C40 46 60 46 83 41" {...ln(s * 1.4, "#fff")} />
    </g>
  ),
  panoleta: (s = SW) => (
    <g>
      <path d="M10 30 C30 40 70 40 90 30 L50 86Z" {...o(G.red, s)} />
      {[[34, 44], [50, 48], [66, 44], [42, 58], [58, 58], [50, 70]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="2.6" fill="#fff" />)}
      <path d="M10 30 L4 24 M90 30 L96 24" {...ln(s)} />
    </g>
  ),
  sueter: (s = SW) => (
    <g>
      <path d="M30 24 L42 19 C44 26 56 26 58 19 L70 24 L86 40 L76 50 L70 44 L70 78 L30 78 L30 44 L24 50 L14 40Z" {...o(G.lilac, s)} />
      <rect x="30" y="76" width="40" height="9" rx="3" {...o(G.lilacD, s)} />
      {[36, 43, 50, 57, 64].map(x => <path key={x} d={`M${x} 78 L${x} 83`} {...ln(s * 0.6)} opacity="0.5" />)}
      <path d="M50 64 C42 57 42 50 47 50 C49 50 50 52 50 53 C50 52 51 50 53 50 C58 50 58 57 50 64Z" {...o("#f49cb6", s * 0.7)} />
    </g>
  ),
  overol: (s = SW) => (
    <g>
      <path d="M36 12 L40 38 M64 12 L60 38" {...ln(s + 4)} /><path d="M36 12 L40 38 M64 12 L60 38" {...ln(4, G.blue)} />
      <rect x="35" y="34" width="30" height="24" rx="3" {...o(G.blue, s)} />
      <rect x="43" y="40" width="14" height="10" rx="2" {...o(G.blue, s * 0.8)} />
      <path d="M30 56 L70 56 L70 90 L54 90 L50 68 L46 90 L30 90Z" {...o(G.blue, s)} />
      <circle cx="40" cy="37" r="2.6" {...o(G.gold, s * 0.6)} /><circle cx="60" cy="37" r="2.6" {...o(G.gold, s * 0.6)} />
    </g>
  ),
  impermeable: (s = SW) => (
    <g>
      <path d="M34 18 L44 15 L50 24 L56 15 L66 18 L84 34 L76 46 L70 40 L70 88 L30 88 L30 40 L24 46 L16 34Z" {...o(G.yellow, s)} />
      <path d="M50 24 L50 88" {...ln(s * 0.8)} />
      {[38, 52, 66].map(y => <circle key={y} cx="46" cy={y} r="1.8" fill={INK} />)}
      <rect x="34" y="66" width="11" height="9" rx="2" {...o("#e8b830", s * 0.8)} />
      <rect x="55" y="66" width="11" height="9" rx="2" {...o("#e8b830", s * 0.8)} />
    </g>
  ),
  gorro_lluvia: (s = SW) => (
    <g>
      <path d="M28 62 C28 30 72 30 72 62Z" {...o(G.yellow, s)} />
      <path d="M10 66 C18 54 82 54 90 66 C76 74 24 74 10 66Z" {...o(G.yellow, s)} />
      <path d="M40 40 C36 46 35 52 35 56" {...ln(s * 0.9, "#fff")} opacity="0.7" />
    </g>
  ),
  delantal: (s = SW) => (
    <g>
      <path d="M38 30 C34 12 42 6 46 10 M62 30 C66 12 58 6 54 10" {...ln(s)} />
      <path d="M30 50 L18 54 M70 50 L82 54" {...ln(s)} />
      <rect x="37" y="28" width="26" height="22" rx="3" {...o("#fff", s)} />
      <Flor x={50} y={38} r={4.5} fill="#f49cb6" s={s * 0.5} />
      <path d="M29 50 L71 50 L73 88 C57 93 43 93 27 88Z" {...o("#fffaf2", s)} />
      <path d="M28 82 C44 87 56 87 72 82" {...ln(s * 1.6, "#f49cb6")} />
      <rect x="42" y="60" width="16" height="13" rx="3" {...o("#f7bfd6", s * 0.8)} />
      <path d="M50 60 L50 73" {...ln(s * 0.6)} />
    </g>
  ),

  // ── Trajes (íconos)
  traje_sudadera: (s = SW) => (
    <Camisa fill="#a8d8a0" puno="#8cc485" s={s}>
      <path d="M36 62 L64 62 L68 76 L32 76Z" {...o("#8cc485", s * 0.8)} />
      <path d="M40 22 C44 32 56 32 60 22" {...ln(s * 0.8)} />
      <path d="M46 29 L45 44 M54 29 L55 44" {...ln(s * 0.6)} />
      <circle cx="45" cy="45" r="2" {...o("#fff", s * 0.5)} /><circle cx="55" cy="45" r="2" {...o("#fff", s * 0.5)} />
    </Camisa>
  ),
  traje_rayas: (s = SW) => (
    <Camisa fill={G.cream} puno="#7b9fd6" s={s}>
      {[30, 40, 50, 60, 70, 80].map(y => <rect key={y} x="0" y={y} width="100" height="4.5" fill="#7b9fd6" />)}
      <path d="M42 20 C45 27 55 27 58 20" {...ln(s * 1.6, "#7b9fd6")} />
    </Camisa>
  ),
  traje_happi: (s = SW) => (
    <Camisa fill="#5f7fc4" puno={G.cream} s={s}>
      {Array.from({ length: 9 }, (_, r) => Array.from({ length: 9 }, (_, c) => {
        const x = 10 + c * 10 + (r % 2) * 5, y = 24 + r * 7;
        return <path key={`${r}-${c}`} d={`M${x - 4} ${y} A4 4 0 0 1 ${x + 4} ${y}`} {...ln(1.1, "#a9c0ef")} />;
      }))}
      <path d="M40 20 L48 56 L52 56 L60 20 L54 20 L50 46 L46 20Z" {...o(G.cream, s * 0.7)} />
      <rect x="20" y="54" width="60" height="9" {...o("#f49cb6", s * 0.7)} />
      <circle cx="60" cy="58.5" r="2.6" {...o(G.gold, s * 0.5)} />
    </Camisa>
  ),
  traje_china: (s = SW) => (
    <Camisa fill="#e4646a" puno={G.gold} s={s}
      encima={<rect x="40" y="16" width="20" height="8" rx="4" {...o(G.gold, s * 0.8)} />}>
      <path d="M50 24 L50 82" {...ln(s * 0.7)} />
      {[36, 48, 60].map(y => (
        <g key={y}><path d={`M44 ${y} L56 ${y}`} {...ln(4)} /><path d={`M44 ${y} L56 ${y}`} {...ln(2, G.gold)} /><circle cx="50" cy={y} r="2.2" {...o(G.gold, 1.2)} /></g>
      ))}
    </Camisa>
  ),
  traje_abeja: (s = SW) => (
    <Camisa fill={G.yellow} puno={G.brown} s={s}
      detras={<>
        <ellipse cx="20" cy="26" rx="14" ry="9" {...o("#e3f1fb", s * 0.8)} transform="rotate(-30 20 26)" />
        <ellipse cx="80" cy="26" rx="14" ry="9" {...o("#e3f1fb", s * 0.8)} transform="rotate(30 80 26)" />
      </>}>
      {[40, 58, 76].map(y => <rect key={y} x="0" y={y} width="100" height="8" fill={G.brown} />)}
    </Camisa>
  ),
  traje_abrigo: (s = SW) => (
    <Camisa fill="#9fd0ef" puno="#fff" s={s}
      encima={[38, 44, 50, 56, 62].map(x => <circle key={x} cx={x} cy={x === 38 || x === 62 ? 21 : 23} r="4" {...o("#fff", s * 0.6)} />)}>
      {[40, 54, 68].map(y => <path key={y} d={`M0 ${y} Q50 ${y + 4} 100 ${y}`} {...ln(1.6, "#6fa9d2")} />)}
      <path d="M50 26 L50 82" {...ln(s * 0.7)} />
      <rect x="47.5" y="30" width="5" height="8" rx="1.5" {...o(G.gold, s * 0.5)} />
    </Camisa>
  ),
  traje_calabaza: (s = SW) => (
    <Camisa fill={G.orange} puno="#7cc47a" s={s}
      encima={<><rect x="47" y="10" width="6" height="11" rx="2" {...o("#8a5a34", s * 0.7)} /><Leaf x={53} y={13} len={11} w={4} rot={-20} fill="#7cc47a" s={s * 0.6} /></>}>
      {[38, 62].map(x => <path key={x} d={`M${x} 22 Q${x + (x - 50) * 0.5} 52 ${x} 82`} {...ln(1.6, "#e08a3a")} />)}
      <path d="M36 50 L42 40 L48 50Z M52 50 L58 40 L64 50Z" {...o(G.brown, s * 0.5)} />
      <path d="M34 58 Q50 76 66 58Z" {...o(G.brown, s * 0.5)} />
      <path d="M43 59 L46 64 L49 60Z M51 60 L54 64 L57 59Z" fill={G.yellow} />
    </Camisa>
  ),
  traje_santa: (s = SW) => (
    <Camisa fill="#e4646a" puno="#fff" s={s}>
      <rect x="44" y="0" width="12" height="100" {...o("#fff", s * 0.7)} />
      {[32, 42].map(y => <circle key={y} cx="50" cy={y} r="1.8" fill={INK} />)}
      <rect x="0" y="56" width="100" height="9" {...o(G.brown, s * 0.7)} />
      <rect x="43" y="53" width="14" height="15" rx="2.5" {...o(G.gold, s * 0.7)} />
      <rect x="47" y="57" width="6" height="7" rx="1" fill={G.brown} />
    </Camisa>
  ),
};

// ═══════════════════════════════════════════════
// CATÁLOGO
// slots: partes del panda que ocupa; al ponerse algo se quita lo que choque
// ═══════════════════════════════════════════════
export const TIENDA_PANDAS = [
  { id: "lazo_mono", cat: "ropa", name: "Moño", cost: 20, desc: "Un detalle muy tierno", slots: ["cabeza"] },
  { id: "gorro_tejido", cat: "ropa", name: "Gorro tejido", cost: 30, desc: "Calientito y suave", slots: ["cabeza"] },
  { id: "sombrero_paja", cat: "ropa", name: "Sombrero de paja", cost: 28, desc: "Para pasear al sol", slots: ["cabeza"] },
  { id: "corona_flores", cat: "ropa", name: "Corona de flores", cost: 40, desc: "Romántica", slots: ["cabeza"] },
  { id: "boina", cat: "ropa", name: "Boina", cost: 32, desc: "Para tomar café con pose", slots: ["cabeza"] },
  { id: "corona", cat: "ropa", name: "Corona", cost: 70, desc: "Reyes de su jardín", slots: ["cabeza"] },
  { id: "gorro_lluvia", cat: "ropa", name: "Gorro de lluvia", cost: 24, desc: "Que llueva, no importa", slots: ["cabeza"] },
  { id: "lentes", cat: "ropa", name: "Lentes", cost: 25, desc: "Para verse mejor", slots: ["cara"] },
  { id: "bufanda", cat: "ropa", name: "Bufanda", cost: 26, desc: "Para el frío", slots: ["cuello"] },
  { id: "panoleta", cat: "ropa", name: "Pañoleta", cost: 22, desc: "Para ir de excursión", slots: ["cuello"] },
  { id: "sueter", cat: "ropa", name: "Suéter", cost: 38, desc: "Con un corazón al centro", slots: ["cuerpo"] },
  { id: "overol", cat: "ropa", name: "Overol", cost: 45, desc: "Listos para el jardín", slots: ["cuerpo"] },
  { id: "impermeable", cat: "ropa", name: "Impermeable", cost: 42, desc: "Para saltar en charcos", slots: ["cuerpo"] },
  { id: "delantal", cat: "ropa", name: "Delantal", cost: 30, desc: "Cocinar juntos", slots: ["cuerpo"] },

  { id: "traje_sudadera", cat: "ropa", name: "Sudadera", cost: 55, desc: "Domingo de flojera", slots: ["cuerpo"] },
  { id: "traje_rayas", cat: "ropa", name: "Suéter de rayas", cost: 55, desc: "Combinan sin querer", slots: ["cuerpo"] },
  { id: "traje_happi", cat: "ropa", name: "Happi japonés", cost: 70, desc: "Listos para el festival", slots: ["cuerpo"] },
  { id: "traje_china", cat: "ropa", name: "Chaqueta china", cost: 70, desc: "Con botones de nudo", slots: ["cuerpo"] },
  { id: "traje_abeja", cat: "ropa", name: "Traje de abeja", cost: 80, desc: "Dulces como la miel", slots: ["cuerpo", "cabeza"] },
  { id: "traje_abrigo", cat: "ropa", name: "Abrigo de invierno", cost: 75, desc: "Abrazos calientitos", slots: ["cuerpo", "cabeza"] },
  { id: "traje_calabaza", cat: "ropa", name: "Calabaza", cost: 85, desc: "Noche de brujas", slots: ["cuerpo", "cabeza"] },
  { id: "traje_santa", cat: "ropa", name: "Traje de Santa", cost: 95, desc: "Para repartir regalos", slots: ["cuerpo", "cabeza"] },

  // Outfits ilustrados (imagen en public/ropa/, ver ROPA_IMAGEN)
  { id: "traje_pijama_luna", cat: "ropa", name: "Pijama de luna", cost: 60, desc: "Buenas noches, amor", slots: ["cuerpo", "cabeza"] },
  { id: "traje_pijama_nube", cat: "ropa", name: "Pijama de nube", cost: 60, desc: "Dormir abrazados", slots: ["cuerpo", "cabeza"] },
  { id: "traje_chef", cat: "ropa", name: "Chef", cost: 65, desc: "Cocinan con amor", slots: ["cuerpo", "cabeza"] },
  { id: "traje_granjero", cat: "ropa", name: "Granjero", cost: 65, desc: "Cosechan lo que siembran", slots: ["cuerpo", "cabeza"] },
  { id: "traje_explorador", cat: "ropa", name: "Explorador", cost: 70, desc: "Se pierde, pero con mapa", slots: ["cuerpo", "cabeza"] },
  { id: "traje_apicultor", cat: "ropa", name: "Apicultor", cost: 75, desc: "Cuidan su colmena", slots: ["cuerpo", "cabeza"] },
  { id: "traje_bombero", cat: "ropa", name: "Bombero", cost: 75, desc: "Apagan peleas, no la chispa", slots: ["cuerpo", "cabeza"] },
  { id: "traje_vaquero", cat: "ropa", name: "Vaquero", cost: 75, desc: "Juntos al atardecer", slots: ["cuerpo", "cabeza"] },
  { id: "traje_pirata", cat: "ropa", name: "Pirata", cost: 80, desc: "Su tesoro es el otro", slots: ["cuerpo", "cabeza"] },
  { id: "traje_astronauta", cat: "ropa", name: "Astronauta", cost: 90, desc: "Te quiero hasta la luna", slots: ["cuerpo", "cabeza"] },
];

// Outfits que son imagen: `puesto` lleva a los dos pandas, `mini` es la miniatura de la tienda
const ROPA_IMAGEN = Object.fromEntries(
  ["pijama_luna", "pijama_nube", "chef", "granjero", "explorador", "apicultor", "bombero", "vaquero", "pirata", "astronauta"]
    .map(n => [`traje_${n}`, { puesto: `/ropa/traje_${n}.png`, mini: `/ropa/mini_${n}.png` }])
);
// Las imágenes se dibujaron sobre pandas algo más grandes: 85% y desplazadas (medido sobre CouplePandaSVG)
const ROPA_IMAGEN_CAJA = { x: 17.3, y: 12.15, width: 221, height: 199.3 };

// Accesorios de antes (ya no se venden, pero quien los tiene los sigue usando)
const SLOTS_ANTES = {
  hat_flower: ["cabeza"], hat_crown: ["cabeza"], hat_straw: ["cabeza"], hat_beret: ["cabeza"], hat_beanie: ["cabeza"],
  hat_frog: ["cabeza"], hat_love: ["cabeza"], acc_bow: ["cabeza"],
  glasses_heart: ["cara"], glasses_sun: ["cara"], glasses_round: ["cara"], glasses_clear: ["cara"], glasses_star: ["cara"], glasses_love: ["cara"],
  acc_scarf: ["cuello"],
  outfit_kimono: ["cuerpo"], outfit_sailor: ["cuerpo"], outfit_witch: ["cuerpo"], outfit_angel: ["cuerpo"],
};
const slotsDe = id => TIENDA_PANDAS.find(i => i.id === id)?.slots || SLOTS_ANTES[id] || [];

// Al ponerse `id`, lo que use la misma parte del panda vuelve a guardarse
export function ponerPrenda(accessories, id) {
  const mios = slotsDe(id);
  const next = { ...accessories };
  Object.keys(next).forEach(k => {
    if (k !== id && next[k] === true && slotsDe(k).some(s => mios.includes(s))) next[k] = "owned";
  });
  next[id] = true;
  return next;
}

export function ArtIcon({ id, size = 56 }) {
  if (ROPA_IMAGEN[id]) return <img src={ROPA_IMAGEN[id].mini} alt="" style={{ width: size, height: size, objectFit: "contain", display: "block" }} />;
  const draw = ART[id];
  if (!draw) return null;
  return <svg viewBox="0 0 100 100" width={size} height={size} style={{ display: "block", overflow: "visible" }}>{draw()}</svg>;
}

// ═══════════════════════════════════════════════
// ROPA PUESTA — mismas coordenadas que CouplePandaSVG (260×220)
// ═══════════════════════════════════════════════
const LADOS = {
  L: {
    body: "M52 205 C35 205 28 185 30 165 C32 145 42 132 62 128 C72 126 82 126 92 128 C112 132 122 145 122 165 C124 185 117 205 100 205 Z",
    x: 76, head: "rotate(6 76 95) translate(76 88)",
    brazo: { cx: 30, cy: 173, rx: 11, ry: 17, rot: 12 },
    pies: [[57, 21, 18], [98, 21, 18]],
  },
  R: {
    body: "M148 205 C131 205 124 185 126 165 C128 144 138 131 160 128 C170 126 182 126 194 128 C214 131 224 145 224 165 C226 185 219 205 202 205 Z",
    x: 175, head: "rotate(-4 176 90) translate(176 88) scale(1.045)",
    brazo: { cx: 225, cy: 173, rx: 11, ry: 17, rot: -12 },
    pies: [[157, 22, 19], [198, 22, 19]],
  },
};
// El brazo del panda derecho que abraza al izquierdo (queda encima de los dos cuerpos)
const ABRAZO = { cx: 122, cy: 148, rx: 19, ry: 12, rot: 15 };

const rayas = (X, color, desde = 132, paso = 12, alto = 5) => (
  Array.from({ length: 7 }, (_, i) => <rect key={i} x={X - 60} y={desde + i * paso} width="120" height={alto} fill={color} />)
);

// Prendas de cuerpo: dibujo recortado al cuerpo + cómo se ven las mangas
const CUERPO = {
  traje_sudadera: {
    manga: { fill: "#a8d8a0", puno: "#8cc485" },
    draw: X => (<>
      <rect x={X - 60} y="118" width="120" height="95" fill="#a8d8a0" />
      <path d={`M${X - 24} 180 L${X + 24} 180 L${X + 30} 200 L${X - 30} 200Z`} {...o("#8cc485", 2.5)} />
      <path d={`M${X - 32} 130 C${X - 14} 143 ${X + 14} 143 ${X + 32} 130`} {...ln(2.5)} />
      <path d={`M${X - 8} 139 L${X - 9} 160 M${X + 8} 139 L${X + 9} 160`} {...ln(2)} />
      <circle cx={X - 9} cy="161" r="2.6" {...o("#fff", 1.6)} /><circle cx={X + 9} cy="161" r="2.6" {...o("#fff", 1.6)} />
    </>),
  },
  traje_rayas: {
    manga: { fill: G.cream, puno: "#7b9fd6", rayas: "#7b9fd6" },
    draw: X => (<>
      <rect x={X - 60} y="118" width="120" height="95" fill={G.cream} />
      {rayas(X, "#7b9fd6", 138)}
      <path d={`M${X - 30} 129 C${X - 12} 138 ${X + 12} 138 ${X + 30} 129`} {...ln(6, "#7b9fd6")} />
    </>),
  },
  traje_happi: {
    manga: { fill: "#5f7fc4", puno: G.cream },
    draw: X => (<>
      <rect x={X - 60} y="118" width="120" height="95" fill="#5f7fc4" />
      {Array.from({ length: 9 }, (_, r) => Array.from({ length: 11 }, (_, c) => {
        const x = X - 60 + c * 12 + (r % 2) * 6, y = 136 + r * 8;
        return <path key={`${r}-${c}`} d={`M${x - 5} ${y} A5 5 0 0 1 ${x + 5} ${y}`} {...ln(1.3, "#a9c0ef")} />;
      }))}
      <path d={`M${X - 28} 128 L${X - 6} 166 L${X + 6} 166 L${X + 28} 128 L${X + 15} 128 L${X} 156 L${X - 15} 128Z`} {...o(G.cream, 2.5)} />
      <rect x={X - 62} y="164" width="124" height="13" {...o("#f49cb6", 2.5)} />
      <circle cx={X + 14} cy="170.5" r="4" {...o(G.gold, 2)} />
    </>),
  },
  traje_china: {
    manga: { fill: "#e4646a", puno: G.gold },
    draw: X => (<>
      <rect x={X - 60} y="118" width="120" height="95" fill="#e4646a" />
      <rect x={X - 20} y="123" width="40" height="11" rx="5" {...o(G.gold, 2.5)} />
      <path d={`M${X} 134 L${X} 205`} {...ln(2.5)} />
      {[148, 162, 176].map(y => (
        <g key={y}><path d={`M${X - 8} ${y} L${X + 8} ${y}`} {...ln(5)} /><path d={`M${X - 8} ${y} L${X + 8} ${y}`} {...ln(2.6, G.gold)} /><circle cx={X} cy={y} r="3" {...o(G.gold, 1.6)} /></g>
      ))}
      {[-26, 26].map(dx => <path key={dx} d={`M${X + dx - 7} 196 C${X + dx - 7} 189 ${X + dx + 3} 189 ${X + dx + 1} 195 C${X + dx} 198 ${X + dx - 3} 196 ${X + dx - 2} 194`} {...ln(2, G.gold)} />)}
    </>),
  },
  traje_abeja: {
    manga: { fill: G.yellow, puno: G.brown },
    alas: true,
    draw: X => (<>
      <rect x={X - 60} y="118" width="120" height="95" fill={G.yellow} />
      {[146, 170, 194].map(y => <rect key={y} x={X - 60} y={y} width="120" height="11" fill={G.brown} />)}
    </>),
  },
  traje_abrigo: {
    manga: { fill: "#9fd0ef", puno: "#fff" },
    draw: X => (<>
      <rect x={X - 60} y="118" width="120" height="95" fill="#9fd0ef" />
      {[150, 168, 186].map(y => <path key={y} d={`M${X - 60} ${y} Q${X} ${y + 5} ${X + 60} ${y}`} {...ln(1.8, "#6fa9d2")} />)}
      <path d={`M${X} 134 L${X} 205`} {...ln(2.5)} />
      <rect x={X - 3} y="138" width="6" height="10" rx="2" {...o(G.gold, 1.8)} />
      {[-28, -19, -10, -1, 8, 17, 26].map(dx => <circle key={dx} cx={X + dx + 1} cy={dx === -28 || dx === 26 ? 128 : 131} r="6" {...o("#fff", 2)} />)}
    </>),
  },
  traje_calabaza: {
    manga: { fill: G.orange, puno: "#7cc47a" },
    draw: X => (<>
      <rect x={X - 60} y="118" width="120" height="95" fill={G.orange} />
      {[-36, -14, 14, 36].map(dx => <path key={dx} d={`M${X + dx} 128 Q${X + dx * 1.35} 166 ${X + dx} 206`} {...ln(2, "#e08a3a")} />)}
      <path d={`M${X - 22} 162 L${X - 14} 149 L${X - 6} 162Z`} {...o(G.brown, 2)} />
      <path d={`M${X + 6} 162 L${X + 14} 149 L${X + 22} 162Z`} {...o(G.brown, 2)} />
      <path d={`M${X - 24} 172 Q${X} 196 ${X + 24} 172 Z`} {...o(G.brown, 2)} />
      <path d={`M${X - 9} 173 L${X - 5} 180 L${X - 1} 174Z M${X + 3} 174 L${X + 7} 180 L${X + 11} 173Z`} fill={G.yellow} />
    </>),
  },
  traje_santa: {
    manga: { fill: "#e4646a", puno: "#fff" },
    draw: X => (<>
      <rect x={X - 60} y="118" width="120" height="95" fill="#e4646a" />
      <rect x={X - 8} y="118" width="16" height="95" {...o("#fff", 2.5)} />
      {[140, 154].map(y => <circle key={y} cx={X} cy={y} r="2.4" fill={INK} />)}
      <rect x={X - 62} y="168" width="124" height="12" {...o(G.brown, 2.5)} />
      <rect x={X - 9} y="165" width="18" height="18" rx="3" {...o(G.gold, 2.5)} />
      <rect x={X - 4} y="170" width="8" height="8" rx="1.5" fill={G.brown} />
    </>),
  },
  sueter: {
    manga: { fill: G.lilac, puno: G.lilacD },
    draw: X => (<>
      <rect x={X - 60} y="118" width="120" height="95" fill={G.lilac} />
      <path d={`M${X - 30} 129 C${X - 12} 139 ${X + 12} 139 ${X + 30} 129`} {...ln(5, G.lilacD)} />
      <rect x={X - 60} y="194" width="120" height="14" {...o(G.lilacD, 2.5)} />
      {Array.from({ length: 13 }, (_, i) => <path key={i} d={`M${X - 54 + i * 9} 197 L${X - 54 + i * 9} 205`} {...ln(1.5)} opacity="0.45" />)}
      <path d={`M${X} 176 C${X - 11} 167 ${X - 11} 157 ${X - 5} 157 C${X - 2} 157 ${X} 160 ${X} 161 C${X} 160 ${X + 2} 157 ${X + 5} 157 C${X + 11} 157 ${X + 11} 167 ${X} 176Z`} {...o("#f49cb6", 2)} />
    </>),
  },
  overol: {
    manga: null,
    draw: X => (<>
      <rect x={X - 60} y="118" width="120" height="95" fill="#fefdfb" />
      <path d={`M${X - 60} 158 L${X - 20} 158 L${X - 20} 140 L${X + 20} 140 L${X + 20} 158 L${X + 60} 158 L${X + 60} 212 L${X - 60} 212Z`} {...o(G.blue, 2.5)} />
      <path d={`M${X - 34} 128 L${X - 18} 143 M${X + 34} 128 L${X + 18} 143`} {...ln(8)} />
      <path d={`M${X - 34} 128 L${X - 18} 143 M${X + 34} 128 L${X + 18} 143`} {...ln(4.5, G.blue)} />
      <rect x={X - 8} y="146" width="16" height="9" rx="2" {...o(G.blue, 2)} />
      <circle cx={X - 18} cy="144" r="3" {...o(G.gold, 1.8)} /><circle cx={X + 18} cy="144" r="3" {...o(G.gold, 1.8)} />
      <path d={`M${X - 56} 168 L${X + 56} 168`} {...ln(1.4)} strokeDasharray="3 3" opacity="0.6" />
      <path d={`M${X} 172 L${X} 206`} {...ln(1.6)} opacity="0.5" />
    </>),
  },
  impermeable: {
    manga: { fill: G.yellow, puno: "#e8b830" },
    draw: X => (<>
      <rect x={X - 60} y="118" width="120" height="95" fill={G.yellow} />
      <path d={`M${X - 22} 128 L${X} 142 L${X + 22} 128`} {...o("#e8b830", 2.5)} />
      <path d={`M${X} 142 L${X} 206`} {...ln(2.5)} />
      {[154, 168, 182].map(y => <circle key={y} cx={X - 6} cy={y} r="2.2" fill={INK} />)}
      <rect x={X - 34} y="178" width="16" height="12" rx="2.5" {...o("#e8b830", 2)} />
      <rect x={X + 18} y="178" width="16" height="12" rx="2.5" {...o("#e8b830", 2)} />
    </>),
  },
  delantal: {
    manga: null,
    sinFondo: true,
    draw: X => (<>
      <path d={`M${X - 15} 140 C${X - 20} 126 ${X + 20} 126 ${X + 15} 140`} {...ln(2.5)} />
      <rect x={X - 16} y="139" width="32" height="22" rx="3" {...o("#fff", 2.5)} />
      <Flor x={X} y={150} r={4} fill="#f49cb6" s={1.3} />
      <path d={`M${X - 60} 162 L${X + 60} 162`} {...ln(2.5)} />
      <path d={`M${X - 34} 160 L${X + 34} 160 L${X + 38} 212 L${X - 38} 212Z`} {...o("#fffaf2", 2.5)} />
      <path d={`M${X - 36} 196 L${X + 36} 196`} {...ln(4, "#f49cb6")} />
      <rect x={X - 10} y="170" width="20" height="14" rx="3" {...o("#f7bfd6", 2)} />
    </>),
  },
};

// Accesorios de cabeza en coordenadas de la cabeza (centro 0,0; radio ≈44; coronilla en y=-42)
const icono = (id, x, y, k, ax = 50, ay = 50, rot = 0) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${k}) translate(${-ax} ${-ay})`}>{ART[id](SW / k)}</g>
);
const CABEZA = {
  lazo_mono: () => icono("lazo_mono", 28, -38, 0.46, 50, 52, 18),
  gorro_tejido: () => (<g>
    <path d="M-46 -14 C-48 -60 48 -60 46 -14Z" {...o("#f6b955")} />
    {[-24, -8, 8, 24].map(x => <path key={x} d={`M${x} -48 L${x} -26`} {...ln(1.8)} opacity="0.45" />)}
    <rect x="-49" y="-26" width="98" height="16" rx="7" {...o("#f8d79a")} />
    {Array.from({ length: 11 }, (_, i) => <path key={i} d={`M${-40 + i * 8} -22 L${-40 + i * 8} -14`} {...ln(1.6)} opacity="0.5" />)}
    <circle cx="0" cy="-54" r="9" {...o("#fff7ea")} />
  </g>),
  sombrero_paja: () => icono("sombrero_paja", 0, -34, 1.25, 50, 66),
  corona_flores: () => icono("corona_flores", 0, -32, 1.1, 50, 62),
  boina: () => icono("boina", 4, -42, 1.15, 50, 58, -8),
  corona: () => icono("corona", 0, -38, 0.78, 50, 76),
  gorro_lluvia: () => icono("gorro_lluvia", 0, -30, 1.3, 50, 64),
  lentes: () => (<g>
    <path d="M-34 -8 L-44 -12 M34 -8 L44 -12" {...ln(2.6)} />
    <circle cx="-19" cy="-4" r="15" fill="#e2effa" fillOpacity="0.45" stroke={INK} strokeWidth="3" />
    <circle cx="19" cy="-4" r="15" fill="#e2effa" fillOpacity="0.45" stroke={INK} strokeWidth="3" />
    <path d="M-4 -6 Q0 -10 4 -6" {...ln(2.6)} />
    <path d="M-26 -12 L-22 -15 M12 -12 L16 -15" {...ln(2, "#fff")} />
  </g>),
  traje_abeja: () => (<g>
    <path d="M-14 -44 L-20 -64 M14 -44 L20 -64" {...ln(2.6)} />
    <circle cx="-20" cy="-64" r="5" {...o(G.yellow, 2.4)} /><circle cx="20" cy="-64" r="5" {...o(G.yellow, 2.4)} />
    <path d="M-40 -22 C-36 -52 36 -52 40 -22" {...ln(8)} /><path d="M-40 -22 C-36 -52 36 -52 40 -22" {...ln(4, G.brown)} />
  </g>),
  traje_abrigo: () => (<g>
    <path d="M-40 -22 C-36 -52 36 -52 40 -22" {...ln(9)} /><path d="M-40 -22 C-36 -52 36 -52 40 -22" {...ln(5, "#f6a7b8")} />
    <circle cx="0" cy="-46" r="7" {...o("#fff", 2.4)} />
  </g>),
  traje_calabaza: () => (<g>
    <path d="M2 -40 C8 -46 14 -48 12 -54" {...ln(2, "#7cc47a")} />
    <rect x="-4" y="-56" width="8" height="16" rx="2" {...o("#8a5a34", 2.4)} transform="rotate(8 0 -48)" />
    <Leaf x={4} y={-52} len={14} w={5} rot={-20} fill="#7cc47a" s={2} />
  </g>),
  traje_santa: () => (<g>
    <path d="M-40 -30 C-34 -64 30 -72 52 -48 C42 -50 36 -44 38 -30Z" {...o("#e4646a")} />
    <path d="M-46 -34 C-30 -48 30 -48 46 -34 L46 -24 C30 -38 -30 -38 -46 -24Z" {...o("#fff")} />
    <circle cx="52" cy="-48" r="7" {...o("#fff")} />
  </g>),
};

const CUELLO = {
  bufanda: X => (<g>
    <rect x={X + 8} y="136" width="15" height="34" rx="3" {...o(G.sky)} />
    {[11, 15.5, 20].map(d => <path key={d} d={`M${X + d} 170 L${X + d} 176`} {...ln(2)} />)}
    <path d={`M${X - 36} 128 C${X - 36} 119 ${X + 36} 119 ${X + 36} 128 L${X + 36} 137 C${X + 36} 145 ${X - 36} 145 ${X - 36} 137Z`} {...o(G.sky)} />
    <path d={`M${X - 35} 132 C${X - 12} 137 ${X + 12} 137 ${X + 35} 132`} {...ln(4, "#fff")} />
  </g>),
  panoleta: X => (<g>
    <path d={`M${X - 36} 127 C${X - 12} 136 ${X + 12} 136 ${X + 36} 127 L${X} 168Z`} {...o(G.red)} />
    {[[-14, 138], [0, 141], [14, 138], [-6, 151], [6, 151], [0, 160]].map(([dx, y], i) => <circle key={i} cx={X + dx} cy={y} r="2.2" fill="#fff" />)}
  </g>),
};

function Manga({ a, manga, distal, clip }) {
  const { rx, ry } = a;
  return (
    <g transform={`translate(${a.cx} ${a.cy}) rotate(${a.rot})`}>
      <defs><clipPath id={clip}><ellipse rx={rx} ry={ry} /></clipPath></defs>
      <g clipPath={`url(#${clip})`}>
        <ellipse rx={rx} ry={ry} fill={manga ? manga.fill : GRAY} />
        {manga?.rayas && [-0.5, 0.05].map(t => distal === "y"
          ? <rect key={t} x={-rx} y={ry * t - 2} width={rx * 2} height="4" fill={manga.rayas} />
          : <rect key={t} x={rx * -t - 2} y={-ry} width="4" height={ry * 2} fill={manga.rayas} />)}
        {manga && (distal === "y"
          ? <><ellipse cx="0" cy={ry * 0.62} rx={rx + 2} ry={ry * 0.5} fill={GRAY} /><rect x={-rx} y={ry * 0.1} width={rx * 2} height="5" {...o(manga.puno, 2)} /></>
          : <><ellipse cx={-rx * 0.62} cy="0" rx={rx * 0.5} ry={ry + 2} fill={GRAY} /><rect x={-rx * 0.15 - 5} y={-ry} width="5" height={ry * 2} {...o(manga.puno, 2)} /></>)}
      </g>
      <ellipse rx={rx} ry={ry} fill="none" stroke={INK} strokeWidth="3" />
    </g>
  );
}

function Pies({ pies }) {
  return pies.map(([cx, rx, rxi]) => (
    <g key={cx}>
      <ellipse cx={cx} cy="198" rx={rx} ry="13" fill={INK} />
      <ellipse cx={cx} cy="197" rx={rxi} ry="11" fill={GRAY} />
      {[-7, 0, 7].map(d => <line key={d} x1={cx + d} y1={d ? 203 : 204} x2={cx + d + Math.sign(d)} y2={d ? 207 : 208} stroke={INK} strokeWidth="1.6" strokeLinecap="round" />)}
    </g>
  ));
}

// Capa con la ropa nueva sobre CouplePandaSVG (los dos pandas usan lo mismo)
export function PandaRopaLayer({ accessories, pandaSize = 160 }) {
  const uid = useId().replace(/:/g, "");
  const puesto = id => accessories?.[id] === true;
  const cuerpoId = Object.keys(CUERPO).find(puesto);
  const prenda = cuerpoId && CUERPO[cuerpoId];
  const cuellos = Object.keys(CUELLO).filter(puesto);
  const cabezas = ["lentes", ...Object.keys(CABEZA).filter(k => k !== "lentes")].filter(puesto);
  const conImagen = Object.keys(ROPA_IMAGEN).find(puesto);
  if (!prenda && !conImagen && !cuellos.length && !cabezas.length) return null;

  return (
    <svg viewBox="0 0 260 220" width={pandaSize} height={pandaSize * 0.846}
      style={{ position: "absolute", top: 0, left: 0, pointerEvents: "none", overflow: "visible" }}>
      {conImagen && <image href={ROPA_IMAGEN[conImagen].puesto} {...ROPA_IMAGEN_CAJA} preserveAspectRatio="none" />}
      {prenda && (<>
        {prenda.alas && [[24, 136, -30, 1], [236, 136, 30, -1]].map(([x, y, r, f]) => (
          <g key={x}>
            <ellipse cx={x} cy={y} rx="18" ry="11" {...o("#e3f1fb", 2.5)} transform={`rotate(${r} ${x} ${y})`} />
            <ellipse cx={x + f * 2} cy={y + 15} rx="13" ry="8" {...o("#e3f1fb", 2.5)} transform={`rotate(${-r / 3} ${x + f * 2} ${y + 15})`} />
          </g>
        ))}
        {["L", "R"].map(k => {
          const lado = LADOS[k];
          return (
            <g key={k}>
              <defs><clipPath id={`${uid}c${k}`}><path d={lado.body} /></clipPath></defs>
              <g clipPath={`url(#${uid}c${k})`}>{prenda.draw(lado.x)}</g>
              {!prenda.sinFondo && <path d={lado.body} fill="none" stroke={INK} strokeWidth="4" />}
              <Pies pies={lado.pies} />
            </g>
          );
        })}
        <Manga a={ABRAZO} manga={prenda.manga} distal="x" clip={`${uid}mA`} />
        <Manga a={LADOS.L.brazo} manga={prenda.manga} distal="y" clip={`${uid}mL`} />
        <Manga a={LADOS.R.brazo} manga={prenda.manga} distal="y" clip={`${uid}mR`} />
      </>)}
      {cuellos.map(id => <g key={id}>{CUELLO[id](LADOS.L.x)}{CUELLO[id](LADOS.R.x)}</g>)}
      {cabezas.length > 0 && (
        <defs>
          <mask id={`${uid}tras`} maskUnits="userSpaceOnUse" x="0" y="0" width="260" height="220">
            <rect width="260" height="220" fill="#fff" />
            <g transform="rotate(-4 176 90)" fill="#000">
              <ellipse cx="176" cy="88" rx="47" ry="45" /><ellipse cx="140" cy="57" rx="19" ry="18" /><ellipse cx="212" cy="57" rx="19" ry="18" />
            </g>
          </mask>
        </defs>
      )}
      {cabezas.map(id => (
        <g key={id}>
          <g mask={`url(#${uid}tras)`}><g transform={LADOS.L.head}>{CABEZA[id]()}</g></g>
          <g transform={LADOS.R.head}>{CABEZA[id]()}</g>
        </g>
      ))}
    </svg>
  );
}
