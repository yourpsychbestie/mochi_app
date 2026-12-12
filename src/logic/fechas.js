// Fecha en que vence un reto según "¿Cuándo?" (Semilla no.6 en adelante). Todo en la hora local del teléfono.
//   hoy         → al final del mismo día
//   este_fin    → al final del próximo domingo; si hoy ya es sábado o domingo, el domingo de este fin
//   esta_semana → 7 días después de creadoEn
// El check-in aparece al día siguiente de venceEn (checkinDesde).
const DIA_MS = 24 * 60 * 60 * 1000;

const finDelDia = d => { const x = new Date(d); x.setHours(23, 59, 59, 999); return x; };

export function venceReto(cuando, ahora = Date.now()) {
  const d = new Date(ahora);
  if (cuando === "hoy") return finDelDia(d).toISOString();
  if (cuando === "este_fin") {
    const dia = d.getDay(); // 0 = domingo, 6 = sábado
    d.setDate(d.getDate() + (dia === 0 ? 0 : 7 - dia));
    return finDelDia(d).toISOString();
  }
  if (cuando === "esta_semana") return new Date(ahora + 7 * DIA_MS).toISOString();
  throw new Error(`venceReto: "cuando" desconocido: ${cuando}`);
}

// Inicio (00:00 local) del día siguiente a la fecha de vencimiento
export function checkinDesde(venceEn) {
  const d = new Date(venceEn);
  d.setDate(d.getDate() + 1);
  d.setHours(0, 0, 0, 0);
  return d.toISOString();
}
