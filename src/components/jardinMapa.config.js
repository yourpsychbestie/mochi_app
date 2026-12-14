// Lugar fijo de cada objeto en el mapa (2160×1214). x = centro, y = donde toca el piso, h = alto, w = ancho,
// s = ancho de la sombra (fracción de w). `capa` fija el orden; si no hay, lo da `y` (lo de abajo queda delante).
export const MAPA = { w: 2160, h: 1214 };
export const CENTRO = { x: 1320, y: 712 };
export const PANDAS = { x: 1320, y: 840, h: 228 };
// La casita donde empieza el camino de piedras; siempre está, no se compra
export const CASITA = { x: 1880, y: 286, w: 287, h: 278 };

export const OBJETOS = {
  pond: { x: 752, y: 1152, w: 496, h: 784, capa: 1 },
  lotus_pad: { x: 672, y: 602, w: 180, h: 110, capa: 2 },
  koi1: { x: 805, y: 530, w: 88, h: 108, capa: 3, nada: 7 },
  koi2: { x: 784, y: 1016, w: 84, h: 104, capa: 3, nada: 9 },
  lotus1: { x: 880, y: 622, w: 119, h: 84, capa: 4, tina: { x: 722, y: 618 } },
  lotus2: { x: 655, y: 1064, w: 119, h: 84, capa: 4, tina: { x: 800, y: 640 } },
  tina: { x: 760, y: 690, w: 230, h: 190, capa: 2, s: 0.42 },
  rainbow: { x: 1589, y: 332, w: 288, h: 178, capa: 5 },
  bridge: { x: 756, y: 896, w: 552, h: 277 },
  willow: { x: 615, y: 362, w: 330, h: 344, s: 0.34 },
  bamboo2: { x: 130, y: 560, w: 253, h: 264, s: 0.42 },
  pagoda: { x: 290, y: 880, w: 291, h: 312, s: 0.4, luz: [[-44, -80, 92], [40, -80, 92]] },
  wishing_tree: { x: 950, y: 340, w: 269, h: 308, s: 0.3 },
  cherry: { x: 1264, y: 382, w: 355, h: 382, s: 0.32 },
  lantern: { x: 2104, y: 606, w: 105, h: 140, s: 0.33, luz: [[0, -65, 116]] },
  heart_gate: { x: 1320, y: 829, w: 452, h: 448 },
  heart: { x: 1646, y: 735, w: 190, h: 180, s: 0.27 },
  peony: { x: 1632, y: 1038, w: 181, h: 160, s: 0.45 },
  lily: { x: 1122, y: 1002, w: 165, h: 172, s: 0.34 },
  bamboo1: { x: 1110, y: 1208, w: 172, h: 200, s: 0.38 },
  lantern2: { x: 1385, y: 1190, w: 318, h: 224, luz: [[-110, -124, 112], [0, -112, 112], [110, -124, 112]] },
  love_stone: { x: 1380, y: 945, w: 106, h: 88, s: 0.42 },
  // Lo que vuela o vive en la esquina lo dibuja JardinMapa aparte
  clouds: { aparte: true }, swallow1: { aparte: true }, swallow2: { aparte: true },
  sun: { aparte: true }, moongate: { aparte: true }, firefly: { aparte: true },
};

// Ramilletes que salen cuando el jardín florece (nivel 3: los primeros 7; nivel 4: todos)
export const FLORES = [
  [1050, 455], [1790, 630], [270, 950], [1250, 930], [1990, 930], [90, 640], [1620, 420], [975, 1214],
  [1880, 830], [1480, 930], [60, 760], [1492, 395], [2070, 440], [420, 520], [1830, 1080], [540, 1214], [780, 1214],
];
