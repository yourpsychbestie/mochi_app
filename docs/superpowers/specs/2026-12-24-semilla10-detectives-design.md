# Semilla 10: "Detectives de ideas" (aprobado, 24 de diciembre de 2026)

**Estado:** 10 pantallas aprobadas por Johana ("Sí, prográmala"). Sin publicar.

**Diseño:** `prototipos/semillas/semilla10-todas.png` y Canva DAHerSJkCHw.

## Recorrido
Portada → el caso del visto (piensas, sientes, haces) → los 5 trucos de la mente → juego "Atrapa el truco" → tu caso → ¿pista o suposición? → ¿qué más pudo pasar? → cierra tu caso → rutina → caso cerrado.

## A dónde van los resultados
Todo es privado de quien la hizo. Nada va a acuerdos ni le avisa a la pareja.

| Resultado | Dónde queda |
|---|---|
| El hábito elegido | Rutina "Yo", 14 días. Al vencer se queda o se suelta, sin ofrecer acuerdo |
| El caso | "Mis casos", al volver a abrir la semilla. Se puede borrar |
| Un caso marcado "Algo que hay que hablar" | La Semilla 13 lo recuerda, solo a la misma persona |

## Cuidado clínico
- La otra explicación y los sobres son opcionales: nadie está obligado a justificar algo que le lastima.
- Se piden también las pistas que apoyan la idea. No se trata de "pensar positivo".
- Si la intensidad no baja, no se celebra ni se corrige: se dice que también está bien.

## Cambios frente al diseño
- "Ganaste 5 de bambú" dice 20, lo que hoy dan todas las lecciones. No sale al repetirla, porque ya no se gana.
- "El día 14 te preguntamos cómo te fue" dice "si le sigues", que es lo que pregunta la rutina.

## Quien ya la había hecho
Conserva sus investigaciones (`investigaciones`, misma forma con campos nuevos) y puede hacer la semilla nueva. Sus misiones en curso siguen con `semilla10Anterior.config.js`. Un avance a medias conserva el pensamiento y empieza desde la portada.

## Enfoques considerados
1. Reusar las pantallas genéricas con otro estilo: menos código, pero no permite el tablero.
2. **Elegido:** un mundo propio (`mundos/detective`), como las Semillas 1 a 5, con la lógica aparte y probada.

## Plan
1. `src/logic/detective.js` con `detective.test.js`.
2. `semilla10.config.js` nueva; la anterior pasa a `semilla10Anterior.config.js`.
3. `src/lessons/mundos/detective/`: escenario, 10 piezas y "Mis casos".
4. Motor: "Investigar otra idea" en la pantalla final, unir casos en vez de reemplazarlos, historial de versiones viejas.
5. Probar el recorrido completo en el navegador, en pantalla chica y normal.
