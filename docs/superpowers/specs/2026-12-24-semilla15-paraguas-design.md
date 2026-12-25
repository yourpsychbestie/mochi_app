# Semilla no.15 "Un mal día, en equipo": el paraguas

**Estado:** 8 pantallas aprobadas por Johana el 24 de diciembre de 2026 ("Sí, prográmalas") y programadas ese día. Sin publicar: faltan por ver los textos marcados PROPUESTO.

**Diseño:** `prototipos/semillas/semilla15-todas.png`. **En la app:** `prototipos/semillas/semilla15-en-la-app.png`. **Por revisar:** `prototipos/semillas/semilla15-por-revisar.png`.

## Recorrido
Portada → ¿qué nubes traes? → se soltó el aguacero (3 rondas) → ¿escuchar o ayudar? → ¿qué te sirve a ti? (hasta 3) → cuando tú tampoco puedes → elige tu hábito → salió el sol.

En el aguacero ninguna respuesta se marca como mala: el paraguas se queda de su lado o los tapa a los dos, y se puede cambiar de respuesta. Preguntar no es la única que los tapa: también acompañar en silencio, dar un rato a solas o ayudar cuando ya lo pidió.

## A dónde van los resultados
| Resultado | Dónde queda |
|---|---|
| Hábito y momento | Rutina "Yo", 14 días. Privado, nunca a acuerdos |
| Lo que le ayuda en un mal día | La pareja lo ve cuando terminan los dos |
| Nubes, juego y frase | No se guardan al terminar |

## Camino, regalo y estampa
- Parada nueva `stress_together`, al final de la última etapa y antes del cofre. `sinRonda` evita que se muevan las preguntas y acuerdos de quien ya va avanzado.
- Regalo: la Pagoda (deja de venderse). Estampa "Bajo techo" en "Nos escuchamos"; esa página tiene 7 y el álbum 25. PROPUESTO.

## Base
Afrontamiento diádico (Bodenmann): el estrés de fuera se siente en la pareja; ayuda decirlo, preguntar qué se necesita y responder con apoyo emocional o práctico según lo que se pide.

## Código
- Textos: `src/lessons/semilla15.config.js`
- Lógica: `src/logic/paraguas.js`
- Pantallas: `src/lessons/mundos/paraguas/` (la del hábito es la del puente)
