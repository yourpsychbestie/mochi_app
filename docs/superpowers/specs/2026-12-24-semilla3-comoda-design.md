# Semilla 3: "La cómoda de los detalles" (aprobado, 24 de diciembre de 2026)

**Estado:** 7 pantallas aprobadas por Johana ("Sí, prográmalas") y programadas. Publicada en la web el 24 de diciembre de 2026; falta iOS y Android.

**Diseño:** `prototipos/semillas/semilla3-todas.png`. **En la app:** `prototipos/semillas/semilla3-en-la-app.png`.

## Recorrido
Portada → guardar pistas en 5 cajones → "¿Cuál llega más?" (3 rondas, sin respuesta mala) → envolver el detalle (qué, papel, tarjetita) → qué te frena → qué día → cómoda llena.

Cada pantalla lleva una instrucción corta para quien llega en ceros (textos aprobados el 24 de diciembre de 2026).

## A dónde van los resultados
Todo es privado de quien la hizo. Nada va a acuerdos ni le avisa a la pareja.

| Resultado | Dónde queda |
|---|---|
| Guardar una pista de {pareja} | Rutina "Nosotros", 14 días. Al tocarla se abre la cómoda; "Hoy no noté nada" también cuenta |
| Su detalle (ej. "Darle su concha") | Rutina "Nosotros", para el día elegido. Al día siguiente pregunta si ya se lo dio; "Todavía no" lo cambia de día |
| Las pistas | "Mi libreta de regalos", en Perfil |

Si repite la semilla, el detalle pendiente se cambia por el nuevo y los 14 días empiezan otra vez.

## Base
- Los "lenguajes del amor" tienen poco respaldo (Impett, Park y Muise, 2024): no se usan como diagnóstico.
- Quien recibe un regalo no lo aprecia más solo por ser más caro (Flynn y Adams, 2009). Un estudio posterior encontró una relación en forma de curva entre precio y aprecio (Park, Chen y Kim, 2021); por eso el texto dice "suele".
- Sentir que tu pareja te entiende y te cuida se relaciona con la satisfacción (Reis). No encontramos un estudio que lo pruebe directamente con regalos.
- Poner día concreto ayuda a cumplir (Gollwitzer y Sheeran, 2006).

Se revisaron resúmenes y notas de prensa, no los artículos completos.

## Código
`src/lessons/semilla3.config.js` (textos; lo que falta revisar dice PROPUESTO), `src/logic/comoda.js`, `src/lessons/mundos/comoda/`. La versión anterior sigue en `semilla3Anterior.config.js` para las misiones en curso y la libreta.
