# Semilla 13 · El cafecito: plan técnico

> **Para quien lo ejecute:** se hace en esta sesión (superpowers:executing-plans), con las paradas de aprobación del diseño.

**Meta:** que la Semilla 13 completa pase en la cocina sin cambiar ejercicios, datos ni privacidad.
**Arquitectura:** `config.mundo = "cocina"` hace que `LessonFlow` y `SemillaCompletada` usen los componentes de `src/lessons/mundos/cocina/`. Reciben las mismas props que los de `src/lessons/componentes/`; la lógica sigue en `src/logic/`.
**Tecnología:** React 18, Vite, Vitest. Sin dependencias nuevas.
**Diseño:** `docs/superpowers/specs/2026-12-21-semilla13-cafecito-design.md`

## Reglas para todo
- Contorno `#3e3c3e` de 2.5 px; Baloo 2 800 en títulos, Nunito en texto; nunca cursiva.
- Pandas: solo archivos oficiales. Áreas de toque de 44 px o más.
- No cambian: ids de pantallas, `campo`, `soloLocal`, `compartir`, `resultado`, ni las 7 tarjetas de lectura.
- Toda animación se apaga con `prefers-reduced-motion`.
- Sin commits hasta que Johana lo pida.

## Casos que cuidar
- Avance guardado antes del cambio, a media lectura o a medio mensaje: abre en el mismo lugar.
- "Otro" con texto largo en tazas y frascos: no se sale de la hojita.
- Celular de 320 px de ancho y teclado abierto: se ve el campo y el botón.
- Tocar dos veces rápido "Guardar para decírselo": un solo mensaje.
- Nombre de la pareja muy largo en la respuesta compartida.

## Tarea 1 · Sin recuadros de "Falta…" + hoja de dibujos
- [x] `ui.jsx`: `PandaArt({ img, maxH, respaldo = null })` devuelve `respaldo` si el archivo falla; `.ml-dibujo:empty { display: none }` en `LESSON_CSS` para los marcos de tamaño fijo.
- [x] Respaldos: pelota de la 11 (también con movimiento reducido), números en la escala de la 8. La 12 usa `/lessons/dbt/dbt_respira.png`.
- [x] Comprobar: todas las pantallas de todas las semillas sin el texto "Falta "; `npx vitest run` pasa.
- [x] Hoja `prototipos/semillas/muestra-piezas.png`. **Parada: aprobación de Johana.**

## Tarea 2 · Escenario, lectura y "Cómo me siento"
- [x] `mundos/index.js`: `mundoDe(config)` y `piezaDe(config, p)`. Cada pantalla pide su dibujo con `pieza` en la config; sin `pieza` se dibuja como siempre.
- [x] `cocina/Escenario.jsx`: mismas props que `LessonScreen`, más `etiqueta` y `hojita`.
- [x] `cocina/piezas.jsx`: `Taza({ color, llena, ancho })`, `Frasco({ color, ancho })`, `Camara`, `Receta({ completa })`, `Hojita({ partes, actual })`. (`NotaRefri` se hace en la Tarea 3, con el refri.)
- [x] `cocina/LecturaCocina.jsx`: `partes` (textos, `{ antes, despues }`, `{ paso, t }`) por tarjeta. Prueba: cada `antes` y `despues` aparece tal cual en `texto`.
- [x] `cocina/Tazas.jsx` para `c_siento`: `radiogroup` con 8 tazas y "Otro".
- [x] Comprobar en 320, 375 y 430 px. **Parada: Johana lo prueba.**

## Tarea 3 · Juegos, mensaje, misión y final
- [x] `JuegoClasificar` acepta `vista` (estilos y dibujo propios); la mecánica no se copia.
- [x] `Frascos.jsx` (necesidades y `c_necesito`), `EscribirHojita.jsx` (`c_paso`, `c_pido`, `c_frase`), `Ollitas.jsx` (`cuesta`), `Refri.jsx` (`mision`), final con pandas y café.
- [x] Pruebas: el recorrido y `resultado` de `semilla13.test.js` siguen iguales.

## Tarea 4 · Al volver a abrirla
- [x] "Mis mensajes" en el refri y "Armar otro mensaje" con el mundo; respuesta compartida con dos ollitas.
- [x] Prueba: `configArmar` conserva `mundo`.

## Tarea 5 · Revisión completa
- [ ] Recorrido de principio a fin, retomar a la mitad, dos cuentas de prueba, teclado, lector de pantalla y movimiento reducido. **Parada: Johana la recorre antes de publicar.**
  - Hecho el 21 dic 2026: recorrido completo, retomar a la mitad, doble toque, editar/borrar/armar mensajes, 320 px con textos largos, teclado simulado y movimiento reducido.
  - Falta: dos cuentas de prueba, celular real y lector de pantalla de verdad.
- [ ] Cuando Johana la apruebe: prender la cocina para todos en `src/lessons/mundos/index.js` (hoy solo se ve en desarrollo).
