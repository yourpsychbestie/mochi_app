// Buzoncito de mensajes de amor, con la carita y el trazo del mochi.
// nuevo: banderita arriba y carta asomada; sin mensajes nuevos, banderita abajo y sin carta.
const INK = "#3D2A55";
const ROSA = "#F29AB5";
const CORAZON = "#E8708F";

export function BuzonSVG({ nuevo = false, size = 104 }) {
  return (
    <svg viewBox="0 0 120 120" width={size} height={size} aria-hidden="true" style={{ display: "block", flexShrink: 0 }}>
      <g stroke={INK} strokeWidth={4} strokeLinejoin="round" strokeLinecap="round">
        <path d="M52 84 V114 H68 V84" fill="#D9C8F0" />
        {nuevo && <><path d="M97 52 V18" fill="none" /><path d="M97 18 H114 V32 H97 Z" fill={CORAZON} /></>}
        <path d="M12 50 C12 30 26 20 42 20 H78 C94 20 106 32 106 50 V80 C106 86 102 90 96 90 H22 C16 90 12 86 12 80 Z" fill={ROSA} />
        {nuevo && <><rect x={34} y={12} width={46} height={30} rx={4} fill="#fff" /><path d="M34 15 L57 31 L80 15" fill="none" /></>}
        <path d="M28 42 H86" fill="none" strokeWidth={6} />
        {!nuevo && <><path d="M97 54 V80" fill="none" /><path d="M97 66 H114 V80 H97 Z" fill={CORAZON} /></>}
      </g>
      {nuevo && <path d="M57 34 C49 28 51 21 57 25 C63 21 65 28 57 34Z" fill={CORAZON} />}
      {[42, 74].map(x => (
        <g key={x}>
          <circle cx={x} cy={62} r={4.5} fill={INK} />
          <circle cx={x + 1.4} cy={60.5} r={1.6} fill="#fff" />
        </g>
      ))}
      <path d="M51 68 Q58 77 65 68" fill="none" stroke={INK} strokeWidth={3} strokeLinecap="round" />
      <ellipse cx={31} cy={71} rx={6} ry={3.4} fill="#FBD3DE" />
      <ellipse cx={85} cy={71} rx={6} ry={3.4} fill="#FBD3DE" />
    </svg>
  );
}
