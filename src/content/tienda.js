// Catálogo de la tienda del jardín y de los pandas (incluye lo que solo sale en cofres).

// Flores que ya no se venden: en el Jardín las flores solo nacen de las gracias.
// A quien las tenía se le quitan y se le devuelve este bambú.
export const FLORES_RETIRADAS = { peony: 15, lily: 20 };

export const GARDEN_ITEMS = [
  // Plantas
  {id:"bamboo1",  cat:"plantas", name:"Bambú",        cost:20,  desc:"Trae serenidad"},
  {id:"bamboo2",  cat:"plantas", name:"Bambusal",      cost:35,  desc:"Bosquecito de bambú"},
  {id:"lotus1",   cat:"plantas", name:"Loto rosa",     cost:25,  desc:"Rosa y tranquila"},
  {id:"lotus2",   cat:"plantas", name:"Loto blanco",   cost:30,  desc:"Pureza y paz"},
  {id:"willow",   cat:"plantas", name:"Sauce llorón",  cost:45,  desc:"Elegancia serena"},
  {id:"cherry",   cat:"plantas", name:"Cerezo",        cost:80,  desc:"Belleza efímera"},
  // Agua
  {id:"pond",     cat:"agua",    name:"Estanque",      cost:60,  desc:"Espejo del cielo"},
  {id:"koi1",     cat:"agua",    name:"Pez koi rojo",  cost:40,  desc:"Buena fortuna"},
  {id:"koi2",     cat:"agua",    name:"Pez koi dorado",cost:55,  desc:"Prosperidad"},
  {id:"lotus_pad",cat:"agua",    name:"Hoja de loto",  cost:20,  desc:"Reposa en el agua"},
  // Cielo
  {id:"sun",      cat:"cielo",   name:"Sol",           cost:30,  desc:"Calienta el jardín"},
  {id:"rainbow",  cat:"cielo",   name:"Arcoíris",      cost:100, desc:"Magia después de la lluvia"},
  {id:"swallow1", cat:"cielo",   name:"Golondrina",    cost:35,  desc:"Mensajera del amor"},
  {id:"swallow2", cat:"cielo",   name:"Par de golondrinas",cost:55,desc:"Vuelo juntos"},
  {id:"clouds",   cat:"cielo",   name:"Nubes",         cost:25,  desc:"Sueños flotantes"},
  // Decoración
  {id:"lantern",  cat:"deco",    name:"Farolito",      cost:25,  desc:"Luz cálida"},
  {id:"lantern2", cat:"deco",    name:"Farolitos",     cost:40,  desc:"Noche romántica"},
  {id:"heart",    cat:"deco",    name:"Corazón",       cost:50,  desc:"Para que se note"},
  {id:"bridge",   cat:"deco",    name:"Puente",        cost:70,  desc:"Un camino juntos"},
  {id:"pagoda",   cat:"deco",    name:"Pagoda",        cost:90,  desc:"Refugio sagrado"},
  // Especiales
  {id:"firefly",  cat:"especial",name:"Luciérnagas",   cost:65,  desc:"Magia nocturna"},
  {id:"moongate", cat:"especial",name:"Luna llena",    cost:120, desc:"Romance bajo la luna"},
];

// Regar sigue siendo acción especial
export const WATER_ACTION = {id:"water", name:"Regar", cost:5};

export const PANDA_ACCESSORIES = [
  {id:"hat_flower", cat:"sombrero", name:"Corona de flores", cost:40,  emoji:"🌸", desc:"Romanticísima"},
  {id:"hat_crown",  cat:"sombrero", name:"Corona real",      cost:70,  emoji:"👑", desc:"Para la realeza del jardín"},
  {id:"hat_straw",  cat:"sombrero", name:"Sombrero de paja", cost:25,  emoji:"🎋", desc:"Para el jardín"},
  {id:"hat_beret",  cat:"sombrero", name:"Boina chic",       cost:32,  emoji:"🧢", desc:"Tierna y elegante"},
  {id:"hat_beanie", cat:"sombrero", name:"Gorrito nube",     cost:36,  emoji:"🧶", desc:"Suave y acogedor"},
  {id:"hat_frog",   cat:"sombrero", name:"Sombrero ranita",  cost:45,  emoji:"🐸", desc:"Demasiado tierno"},
  {id:"glasses_heart", cat:"lentes", name:"Lentes corazón", cost:30,  emoji:"💝", desc:"Ver con amor"},
  {id:"glasses_sun",   cat:"lentes", name:"Lentes de sol",  cost:25,  emoji:"😎", desc:"Fresquísimos"},
  {id:"glasses_round", cat:"lentes", name:"Lentes redondos", cost:28,  emoji:"🕶️", desc:"Estilo clásico"},
  {id:"glasses_clear", cat:"lentes", name:"Lentes cristal",  cost:24,  emoji:"🤓", desc:"Suavecitos"},
  {id:"glasses_star",  cat:"lentes", name:"Lentes estrella", cost:42,  emoji:"⭐", desc:"Brillo total"},
  {id:"acc_bow",    cat:"accesorio", name:"Moño rosa",       cost:20,  emoji:"🎀", desc:"Muy tierno"},
  {id:"acc_scarf",  cat:"accesorio", name:"Bufanda",         cost:25,  emoji:"🧣", desc:"Para el frío"},
  {id:"outfit_kimono",  cat:"traje", name:"Kimono",          cost:60,  emoji:"👘", desc:"Elegancia japonesa"},
  {id:"outfit_sailor",  cat:"traje", name:"Marinero",         cost:55,  emoji:"⚓", desc:"Aventureros del mar"},
  {id:"outfit_witch",   cat:"traje", name:"Brujita",          cost:65,  emoji:"🧙", desc:"Magia y misterio"},
  {id:"outfit_angel",   cat:"traje", name:"Angelitos",        cost:80,  emoji:"👼", desc:"Con todo y aureola"},
];

// Special garden items that can only be unlocked via chests
export const CHEST_GARDEN_ITEMS = [
  {id:"love_stone",   cat:"especial", name:"Piedra del amor",    cost:0, desc:"Solo por cofre", emoji:"💎"},
  {id:"wishing_tree", cat:"especial", name:"Árbol de los deseos",cost:0, desc:"Solo por cofre", emoji:"🌳"},
  {id:"heart_gate",   cat:"especial", name:"Arco del amor",      cost:0, desc:"Solo por cofre", emoji:"💒"},
];

export const CHEST_ACCESSORIES = [
  {id:"hat_love",     cat:"sombrero", name:"Corona de corazones",cost:0, emoji:"💖", desc:"Solo por cofre"},
  {id:"glasses_love", cat:"lentes",   name:"Lentes enamorados",  cost:0, emoji:"😍", desc:"Solo por cofre"},
];

// Merge into main catalog for rendering/shop (cost 0 = not buyable, but ownable)
GARDEN_ITEMS.push(...CHEST_GARDEN_ITEMS);
PANDA_ACCESSORIES.push(...CHEST_ACCESSORIES);
