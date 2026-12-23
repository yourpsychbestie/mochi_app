# Diario: Mi cajita de mochis

**Estado:** aprobado por Johana el 23 dic 2026 y programado el mismo día. Falta publicarlo.
Lo marcado **Propuesto** es decisión de Claude.

## Para qué
El diario se siente flojo junto al resto de la app: es una lista de tarjetas y formularios. Queremos que guardar lo que sentiste sea bonito, rápido y con sentido, sin perder los ejercicios.

## Muestras
- Pantalla principal: `prototipos/diario/muestra-diario.png`
- Elegir y escribir: `prototipos/diario/muestra-escribir.png`

## Cómo funciona
1. **Mi cajita.** Un mochi por entrada, en orden, con la carita de la emoción. Una caja por mes. Muestra 12 espacios y crece de 4 en 4; con más de 16 mochis se desliza por dentro para que la nota siga a la vista. Tocar un mochi enseña su nota; tocar la nota abre la entrada completa. **Propuesto:** flechas junto al mes para ver cajas anteriores.
2. **¿Cómo llegas hoy?** Alegría, calma, cansancio, tristeza, ansiedad, enojo u otra emoción (palabra propia, hasta 24 letras). "Escribir un poco" o "Guardar solo mi mochi".
3. **Escribir.** Las preguntas actuales, de una en una. "Mi día" va primero y luego el ejercicio sugerido; "Más" muestra los demás. "Guardar así" guarda lo que haya. Cambiar de ejercicio no borra lo escrito mientras la pantalla siga abierta.
4. **Guardar.** El mochi cae en la caja con un rebote corto. Con "reducir movimiento" activado, aparece sin caer.

**Propuesto**, ejercicio sugerido: enojo → Discusión; ansiedad → ABCD; tristeza, cansancio u otra → Autocompasión; alegría → Mi relación; calma → Mis valores.

## Se conserva
- Las preguntas de los ejercicios, la explicación y ayudas de ABCD, y "Guardar solo mi conclusión" (en la última pregunta de ABCD y Discusión).
- La técnica del detective aparece solo con la Semilla no.10 terminada. Desde el reto de la rutina: se elige mochi y se abre directo ese ejercicio.
- +5 bambú con la primera entrada del día. **Propuesto:** también cuenta guardar solo el mochi.
- Todo en el espacio privado de la persona. La pareja no ve entradas, emociones ni cantidad.

## Entradas viejas
Se conservan completas, con un mochi crema de cara tranquila y sin emoción escrita. No se adivina la emoción.

## Cajita vacía
Caja con espacios libres y el panda: "Guarda tu primer mochi".

## Datos
La entrada suma `emocion` (id fijo u "otra") y `emocionTexto` (solo en "otra"). Guardar solo el mochi usa `type: "mochi"` y `prompts` vacío. No cambian la colección ni las reglas de Firestore.

## Piezas
- `src/components/Diario.jsx`: las pantallas; reemplaza a `DiarioPersonal` de `src/bkApp.jsx`.
- `src/logic/diario.js`: cajas por mes, sugerencia y armado de la entrada, con pruebas.
- `src/content/diario.js`: emociones y ejercicios.
- `MochiSVG`: expresiones nuevas (calma, tristeza, enojo, ansiedad, cansancio), sin tocar las actuales.

## Fuera de esta versión
Rachas, calificaciones del ánimo, estadísticas, recordatorios, compartir con la pareja y borrar entradas (hoy tampoco se puede).

## Caminos considerados
- **Cajita de mochis (elegida):** propia de la marca y muestra las emociones de un vistazo; pide caritas nuevas.
- **Cuaderno ilustrado:** más sencillo, pero sigue siendo una lista.
- **Cielo de estrellas:** vistoso, pero repite la idea de las flores de Gratitud.

## Cómo sabremos que quedó
Pruebas de la lógica; recorrido en pantalla de celular de caja vacía, primera entrada, solo mochi, entrada vieja, más de 12 entradas, cambio de mes y reto del detective; lector de pantalla con el nombre de cada emoción, no solo su color.
