# Diario: Mi cajita de mochis · Plan

**Goal:** cambiar el diario privado por la cajita de mochis.
**Architecture:** lógica pura en `src/logic/diario.js`, contenido en `src/content/diario.js`, pantallas en `src/components/Diario.jsx`. `bkApp.jsx` solo conecta y guarda.
**Spec:** `docs/superpowers/specs/2026-12-22-diario-cajita-design.md`
**Ejecución:** en esta sesión; Johana pidió programarlo el 23 dic 2026. Sin commit ni publicar hasta que lo vea (subir main publica la web).

## Global Constraints
- Baloo 2 800 y Nunito, sin itálicas; textos neutros; panda oficial; cajas de texto de 16px o más.
- La pareja no ve nada; no cambian la colección ni las reglas de Firestore.

## Review Focus
- Entrada vieja sin emoción o sin fecha válida: se ve, no rompe.
- "Solo mi conclusión" sin conclusión escrita: no se puede marcar.
- Texto escrito en dos ejercicios: al guardar uno, el otro no se pierde.
- Más de 12 entradas en el mes: la caja crece y la nota sigue a la vista.
- "Otra emoción" vacía o con espacios: no avanza.

## Tareas
- [x] 1. `src/logic/diario.js` con `misEntradas`, `cajasPorMes`, `espacios`, `emocionDe`, `ejerciciosPara`, `resumen`, `conclusionDe`, `armarEntrada`; pruebas en `src/logic/diario.test.js`.
- [x] 2. `MochiSVG`: expresiones `calma`, `tristeza`, `enojo`, `ansiedad`, `cansancio`, `neutral`; las actuales quedan igual.
- [x] 3. `Diario.jsx` (cajita, elegir, escribir, detalle) y conexión en `bkApp.jsx`; `saveDiarioEntry` conserva `emocion` y `emocionTexto`.
- [x] 4. Pruebas, build y recorrido a 375 px y en pantalla chica con `prototipos/prueba-diario.html`.
