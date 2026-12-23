# Logros: álbum de estampas — diseño corto (idea aprobada el 22 de diciembre de 2026)

**Para qué:** que lo que la pareja hace junta se celebre. La pantalla anterior eran cuatro tarjetas con barras.

Muestra aprobada: `prototipos/logros-album.html`.

## Qué hace
- 24 estampas en 4 páginas: Nos escuchamos, Confiamos, Nos queremos, Con calma.
- Cada logro da un sobre: se toca, se rompe, sale la estampa y se pega. Las que faltan se ven en sombra y dicen cómo ganarlas.
- Página llena: los pandas celebran y ganan algo para el Jardín.
- Estampas doradas: segundo nivel de cada logro, con su propio sobre.
- Sin azar, sin compras, nada se pierde y no se dice quién hizo más.

## Opciones
1. **Álbum con sobres (elegida).** Sorpresa, colección y meta corta por página.
2. Medallas en vitrina: más simple, pero sin sorpresa.
3. Ligas y puntos como Duolingo: compiten y castigan la ausencia; no va con terapia de pareja.

## Propuesto por Claude (cambió al programar)
- La muestra ligaba estampas a ejercicios. Desde que salieron de Juntos casi no se pueden abrir, y se guardan por persona. Ahora salen de lo compartido: 18 lecciones del Camino y 6 cosas de la pareja (acuerdo, mensaje, Conócete, racha más larga, gracias, momento).
- Lección: estampa cuando una persona la termina, dorada cuando la terminan las dos. En lo demás, dorada al juntar más.
- Premios: arcoíris y los tres objetos que solo salían en cofre (arco, piedra, árbol). Si ya lo tienen, 120 de bambú.
- El cofre de cada 3 ejercicios desaparece.
- Lo pegado se queda aunque luego se borre el momento o la gracia que lo ganó.
- Quien no abrió el sobre ve la estampa con "Nueva". Eso se guarda solo en su teléfono.

## Cómo
- `src/content/album.js`, `src/logic/album.js` (con pruebas), `src/components/Album.jsx`; en `bkApp.jsx`, solo la conexión.
- Se guarda en `garden/{código}`, campo `album: { pegadas: {id: 1|2}, premios: {página: true} }`. No cambian las reglas de Firestore. El premio se entrega en una transacción para no darlo dos veces.
