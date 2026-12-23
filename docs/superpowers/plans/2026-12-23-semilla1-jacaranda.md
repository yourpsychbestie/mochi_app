# Semilla no.1 · Jacaranda: plan técnico

> Se hace en esta sesión (superpowers:executing-plans).

**Meta:** las 7 pantallas aprobadas, con la misión de 14 días en la rutina privada.
**Arquitectura:** `config.mundo = "jacaranda"`; piezas en `src/lessons/mundos/jacaranda/`; lógica pura en `src/logic/jacaranda.js`; reto `diario` + `sinEjercicio` ya existente, con `datos`.
**Diseño:** `docs/superpowers/specs/2026-12-23-semilla1-jacaranda-design.md`

## Reglas para todo
- Contorno `#3e3c3e`; Baloo 2 800 en títulos, Nunito en texto; nunca cursiva; sin emojis nuevos; pandas oficiales.
- Toques de 44 px o más; movimiento apagado con `prefers-reduced-motion`.
- Nada de la frase en `burbuja` ni en avisos. Sin commits hasta que Johana lo pida.

## Casos que cuidar
- Avance de la versión anterior a medias: abre sin fallar y conserva las frases.
- Reto anterior pendiente: su check-in sigue abriendo.
- Celular de 320 px o bajito, y teclado abierto: botón visible.
- Nombre de pareja vacío o genérico: "tu pareja".
- Repetir la semilla: una sola misión, con lo nuevo.

## Tarea 1 · Lógica (`src/logic/jacaranda.js` + test)
- [x] `conInicio(texto, inicio)`, `piezasDe(p, respuestas)`, `armarFrase(respuestas, P)`, `ideasDe(respuestas, P)`, `frasesNuevas(frasquito, textos, ahora)`, `ideaDelDia(reto, fecha)`, `tocaAvisar(reto, fecha)`, `alternarListon`, `retomarAnterior(guardado)`.
- [x] `crearRetoDiario({ ..., desdeManana, datos })`, `actualizarRetoDiario`, `seguirRetoDiario`.
## Tarea 2 · Config
- [x] La anterior pasa a `leccion1Anterior.config.js` (check-in de retos viejos); `leccion1.config.js` con las 7 pantallas.
## Tarea 3 · Mundo
- [x] `Escenario`, `dibujos`, `Portada`, `Listones`, `Juego`, `Arma`, `Nudos`, `Momento`, `Final`; registrado también en producción.
## Tarea 4 · Rutina (`bkApp.jsx`, `Raices.jsx`)
- [x] Crear/actualizar misión, frasquito, idea del día, aviso semanal, cierre a los 14 días, "Ir a mi rutina".
## Tarea 5 · Comprobar
- [x] `npx vitest run`, `npx vite build`, recorrido completo a 390x844 y 320x568 sin errores de consola.
