// La casita de los pandas: cuartos, muebles, precio en bambú y lugar fijo de cada uno.
// Medidas en el mapa de 5320×748. en = [x del centro, y donde toca el piso] (más de un lugar = varias piezas iguales).
// capa: 0 = colgado en la pared, 1 = tapete; si no hay, el orden lo da y. luz = [dx, dy, radio] del brillo de noche.
export const CASA_MAPA = { w: 5320, h: 748 };
// Dibujos de la casita (se arman con prototipos/casita/nueva/arma.py). Los de /casa/obj siguen en la lotería y las semillas.
export const DIBUJOS = "/casa/nueva";
export const ALTO_PANDAS = 265; // casi como el refri: que se vean dueños de la casa

export const CUARTOS = [
  { id: "cocina", nombre: "Cocina", x: 0, w: 1330, pandas: { x: 180, y: 735 }, abre: { tipo: "semillas", n: 2 }, muebles: [
    { id: "refri", name: "Refri", cost: 90, w: 175, h: 280, en: [[115, 460]] },
    { id: "estufa", name: "Estufa", cost: 80, w: 165, h: 224, en: [[320, 463]] },
    { id: "fregadero", name: "Fregadero", cost: 70, w: 170, h: 196, en: [[666, 484]] },
    { id: "ollas", name: "Ollas de cobre", cost: 35, w: 175, h: 119, en: [[320, 158]], capa: 0 },
    { id: "repisa", name: "Repisa", cost: 45, w: 176, h: 140, en: [[930, 225]], capa: 0 },
    { id: "carrito", name: "Carrito de café", cost: 60, w: 195, h: 210, en: [[930, 470]] },
    { id: "frutas", name: "Caja de frutas", cost: 25, w: 143, h: 133, en: [[1200, 690]] },
    { id: "tapete_cocina", name: "Tapete trenzado", cost: 30, w: 469, h: 205, en: [[720, 744]], capa: 1 },
    { id: "silla", name: "Sillas", cost: 40, w: 138, h: 215, en: [[490, 722], [950, 722]], capa: 700 },
    { id: "comedor", name: "Comedor", cost: 75, w: 233, h: 222, en: [[720, 718]] },
  ] },
  { id: "sala", nombre: "Sala", x: 1330, w: 1330, pandas: { x: 2001, y: 735 }, abre: null, muebles: [
    { id: "chimenea", name: "Chimenea", cost: 110, w: 194, h: 244, en: [[1432, 458]], luz: [0, -68, 113] },
    { id: "planta", name: "Monstera", cost: 35, w: 173, h: 196, en: [[1628, 478]] },
    { id: "librero", name: "Librero", cost: 60, w: 171, h: 234, en: [[1792, 448]] },
    { id: "reloj", name: "Reloj", cost: 20, w: 117, h: 115, en: [[1796, 178]], capa: 0 },
    { id: "cuadro", name: "Cuadro", cost: 20, w: 110, h: 130, en: [[2200, 224]], capa: 0 },
    { id: "cochinito", name: "Cochinito", cost: 60, w: 154, h: 136, en: [[2573, 266]], capa: 0 },
    { id: "lampara", name: "Lámpara", cost: 40, w: 111, h: 245, en: [[2192, 490]], luz: [0, -210, 133] },
    { id: "tocadiscos", name: "Tocadiscos", cost: 65, w: 155, h: 196, en: [[2352, 476]] },
    { id: "tele", name: "Tele retro", cost: 85, w: 171, h: 200, en: [[2555, 480]] },
    { id: "sillon", name: "Sillón", cost: 80, w: 315, h: 203, en: [[1508, 692]] },
    { id: "butaca", name: "Butaca", cost: 55, w: 231, h: 203, en: [[2510, 702]] },
    { id: "canasta", name: "Canasta de cobijas", cost: 30, w: 159, h: 130, en: [[1750, 690]] },
    { id: "tapete", name: "Tapete rosa", cost: 35, w: 434, h: 195, en: [[2001, 738]], capa: 1 },
    { id: "mesita", name: "Mesita de té", cost: 45, w: 218, h: 150, en: [[2262, 690]] },
  ] },
  { id: "recamara", nombre: "Recámara", x: 2660, w: 1330, pandas: { x: 2880, y: 735 }, abre: { tipo: "semillas", n: 5, antesRacha: 7 }, muebles: [
    { id: "ropero", name: "Ropero", cost: 85, w: 226, h: 350, en: [[2788, 465]] },
    { id: "comoda", name: "Cómoda", cost: 60, w: 212, h: 225, en: [[3028, 470]] },
    { id: "maceta", name: "Maceta colgante", cost: 30, w: 99, h: 215, en: [[3028, 227]], capa: 0 },
    { id: "luces", name: "Lucecitas", cost: 35, w: 292, h: 94, en: [[3645, 160]], capa: 0, luz: [0, -42, 161] },
    { id: "tocador", name: "Tocador", cost: 75, w: 194, h: 280, en: [[3875, 483]] },
    { id: "cama", name: "Cama", cost: 100, w: 338, h: 301, en: [[3328, 618]] },
    { id: "buro", name: "Buró con hongo", cost: 50, w: 135, h: 203, en: [[3585, 588]], luz: [0, -158, 84] },
    { id: "puf", name: "Puf", cost: 45, w: 206, h: 172, en: [[3850, 704]] },
    { id: "tapete_nube", name: "Tapete de nube", cost: 35, w: 349, h: 200, en: [[3328, 738]], capa: 1 },
  ] },
  { id: "bano", nombre: "Baño", x: 3990, w: 1330, pandas: { x: 4882, y: 735 }, abre: { tipo: "semillas", n: 8 }, muebles: [
    { id: "toallero", name: "Toallero", cost: 35, w: 197, h: 280, en: [[4110, 465]] },
    { id: "tina", name: "Tina", cost: 120, w: 347, h: 259, en: [[4430, 600]] },
    { id: "espejo", name: "Espejo", cost: 35, w: 135, h: 180, en: [[4940, 222]], capa: 0 },
    { id: "lavabo", name: "Lavabo", cost: 70, w: 171, h: 231, en: [[4940, 470]] },
    { id: "wc", name: "WC", cost: 60, w: 138, h: 217, en: [[5180, 483]] },
    { id: "banquito", name: "Banquito", cost: 25, w: 120, h: 144, en: [[4669, 600]] },
    { id: "cesto", name: "Cesto de ropa", cost: 30, w: 169, h: 158, en: [[5190, 692]] },
    { id: "tapete_bano", name: "Tapete azul", cost: 25, w: 276, h: 130, en: [[4430, 742]], capa: 1 },
  ] },
];
