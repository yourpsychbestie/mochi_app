// Reglas del jardín ilustrado: nivel de agua, qué se ve y qué traen puesto los pandas.

// 0 seco · 1 sediento · 2 sano · 3 floreciendo · 4 radiante
export const nivelAgua = (agua = 0) => (agua < 20 ? 0 : agua < 40 ? 1 : agua < 60 ? 2 : agua < 80 ? 3 : 4);

const EN_AGUA = ["koi1", "koi2", "lotus_pad"];
const LOTOS = ["lotus1", "lotus2"];

// Ids colocados (true); "owned" es comprado pero guardado. Peces y hojas necesitan el estanque.
// Los lotos sin estanque van en una tinita.
export function objetosVisibles(garden) {
  const puestos = Object.keys(garden || {}).filter(k => garden[k] === true && !k.startsWith("casa_"));
  if (puestos.includes("pond")) return puestos;
  const sinAgua = puestos.filter(k => !EN_AGUA.includes(k));
  return sinAgua.some(k => LOTOS.includes(k)) ? [...sinAgua, "tina"] : sinAgua;
}

// Prendas de la tienda anterior (y de cofres) que no se redibujaron: se ven con su equivalente
const EQUIVALE = {
  hat_flower: "corona_flores", hat_crown: "corona", hat_straw: "sombrero_paja", hat_beret: "boina",
  hat_beanie: "gorro_tejido", hat_frog: "gorro_lluvia", hat_love: "corona_flores", acc_bow: "lazo_mono",
  glasses_heart: "lentes", glasses_sun: "lentes", glasses_round: "lentes", glasses_clear: "lentes",
  glasses_star: "lentes", glasses_love: "lentes", acc_scarf: "bufanda",
  outfit_kimono: "kimono", outfit_sailor: "traje_rayas", outfit_witch: "traje_calabaza", outfit_angel: "traje_pijama_nube",
};
const CUERPO = ["sueter", "overol", "impermeable", "delantal", "kimono"];
const CUELLO = ["bufanda", "panoleta"];
const CABEZA = ["lazo_mono", "gorro_tejido", "sombrero_paja", "corona_flores", "boina", "corona", "gorro_lluvia"];
const capa = id => (id.startsWith("traje_") || CUERPO.includes(id) ? 0 : CUELLO.includes(id) ? 1 : id === "lentes" ? 2 : CABEZA.includes(id) ? 3 : -1);

// Archivos de ropa en el orden en que se dibujan (cuerpo, cuello, lentes, cabeza); `lado` es "a" o "b"
export function capasRopa(accessories, lado = "a") {
  const ids = Object.keys(accessories || {}).filter(k => accessories[k] === true).map(k => EQUIVALE[k] || k);
  return [...new Set(ids)].filter(id => capa(id) >= 0).sort((x, y) => capa(x) - capa(y)).map(id => (id === "kimono" ? `kimono-${lado}` : id));
}
