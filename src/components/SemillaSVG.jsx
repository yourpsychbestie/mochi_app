// Semilla (lección) del Camino: mochi amarillo con brote de dos hojas.
// estado: "pendiente" (silueta punteada, sin cara) · "completada" (carita feliz) ·
//         "recien" (completada + destellos y sombra lila, justo al terminarla)
const INK = "#3D2A55";
const DASH = "#A49BB5";
const LIGHT = "#F4F0FA";

const BODY = "M18,98 C17,60 34,40 60,40 C86,40 103,60 102,98 C102,110 90,114 60,114 C30,114 18,110 18,98 Z";
const STEM = "M60,40 C60,30 58,22 54,15";
const LEAF_L = "M30,24 Q42,10 57,21 Q44,32 30,24 Z";
const LEAF_R = "M60,26 Q75,11 90,20 Q77,34 60,26 Z";
// Destello de cuatro puntas centrado en (0,0), radio 1
const STAR = "M0,-1 Q0.12,-0.12 1,0 Q0.12,0.12 0,1 Q-0.12,0.12 -1,0 Q-0.12,-0.12 0,-1 Z";
const SPARKLES = [
  [-3, 58, 14, "#EAC56A"], [122, 64, 14, "#EAC56A"],
  [6, 14, 8, "#CDBBEC"], [114, 16, 8, "#EEC4D2"],
  [-4, 103, 7, "#EEC4D2"], [126, 107, 7, "#CDBBEC"],
];

export function SemillaSVG({ estado = "completada", size = 84, title }) {
  const pendiente = estado === "pendiente";
  const recien = estado === "recien";
  const label = title || (pendiente ? "Semilla pendiente" : recien ? "Semilla recién cultivada" : "Semilla cultivada");
  const h = Math.round(size * 128 / 150);
  return (
    <svg viewBox="-15 0 150 128" width={size} height={h} role="img" aria-label={label} style={{ display: "block", overflow: "visible" }}>
      <title>{label}</title>
      {recien && (
        <g>
          <ellipse cx="60" cy="121" rx="44" ry="6" fill="#E3DCEF" />
          {SPARKLES.map(([x, y, r, c], i) => (
            <path key={i} d={STAR} fill={c} transform={`translate(${x} ${y}) scale(${r})`}
              style={{ animation: `semillaTwinkle 1.6s ease-in-out ${i * 0.2}s infinite` }} />
          ))}
        </g>
      )}
      {pendiente ? (
        <g fill={LIGHT} stroke={DASH} strokeLinecap="round" strokeLinejoin="round">
          <path d={STEM} fill="none" strokeWidth="4" strokeDasharray="5 5" />
          <path d={LEAF_L} strokeWidth="4" strokeDasharray="7 6" />
          <path d={LEAF_R} strokeWidth="4" strokeDasharray="7 6" />
          <path d={BODY} strokeWidth="5" strokeDasharray="11 8" />
        </g>
      ) : (
        <g>
          <path d={STEM} fill="none" stroke="#76A36C" strokeWidth="4.5" strokeLinecap="round" />
          <path d={LEAF_L} fill="#A9D4A0" stroke={INK} strokeWidth="4" strokeLinejoin="round" />
          <path d={LEAF_R} fill="#C2E2B8" stroke={INK} strokeWidth="4" strokeLinejoin="round" />
          <path d={BODY} fill="#F9E096" stroke={INK} strokeWidth="5.5" />
          <path d="M25,99 Q60,108 95,99" fill="none" stroke="#E9C56B" strokeWidth="5" strokeLinecap="round" />
          <ellipse cx="41" cy="58" rx="9" ry="5.5" transform="rotate(-28 41 58)" fill="#FDF1D4" />
          <path d="M42,76 Q48,69 54,76" fill="none" stroke={INK} strokeWidth="3.5" strokeLinecap="round" />
          <path d="M66,76 Q72,69 78,76" fill="none" stroke={INK} strokeWidth="3.5" strokeLinecap="round" />
          <ellipse cx="36" cy="85" rx="7" ry="4" fill="#E7A9B6" />
          <ellipse cx="84" cy="85" rx="7" ry="4" fill="#E7A9B6" />
          <path d="M53,83 L67,83 Q60,92 53,83 Z" fill={INK} stroke={INK} strokeWidth="2" strokeLinejoin="round" />
        </g>
      )}
    </svg>
  );
}

export default SemillaSVG;
