# Semilla 13: "El cafecito para platicar" (aprobado, 21 de diciembre de 2026)

**Estado:** aprobado por Johana el 21 de diciembre de 2026. Empieza la parte 1.

**Para qué:** las semillas son útiles, pero se ven como formularios y ya no emocionan como el Jardín o Gratitud. Cada semilla tendrá su propio mundo, según lo que enseña. La 13 va primero, completa, para probarla en el celular antes de tocar las demás.

**Muestras aprobadas:** `prototipos/semillas/muestra-cafecito.png` (Semilla 13) y `prototipos/semillas/muestra-estanque.png` (Semilla 11).

## La idea
Una plática difícil sale mejor con calma y un cafecito. Toda la semilla pasa en la cocina: primero aprendes los cuatro pasos y luego preparas tu mensaje.

## Pantalla por pantalla

| Pantalla | Hoy | En la cocina |
|---|---|---|
| Lectura (7 tarjetas) | Dibujo faltante y párrafo | Una idea a la vez, con el panda en la barra. Los ejemplos se tocan: "En lugar de…" se voltea y sale "Prueba con…" |
| 1. ¿Observación o juicio? | Dos cajas punteadas | Observación es una cámara; juicio es un frasco con etiqueta, porque el juicio "le pone una etiqueta a la persona" |
| 2. ¿Sentimiento o falso sentimiento? | Dos cajas punteadas | Tu taza (lo que sientes tú) y la taza del otro (lo que hizo el otro) |
| 3. ¿Qué necesidad hay detrás? (3 rondas) | Lista de opciones | La frase está en una taza y las necesidades son frascos de la alacena. Sigue sin haber respuesta equivocada |
| 4. ¿Petición concreta o vaga? | Dos cajas punteadas | Una receta completa y una receta con huecos |
| 5a. Lo que pasó | Campo de texto | Se escribe en la hojita "Mi mensaje" |
| 5b. Cómo me siento | Lista de 9 opciones | Las tazas de la repisa (muestra aprobada) |
| 5c. Lo que necesito | Lista de 11 opciones | Frascos en la alacena, de dos en dos; la alacena se desliza |
| 5d. Lo que pido | Campo de texto | La última línea de la hojita, con la pista "¿Podríamos…?" |
| 5e. Arma tu mensaje | Campo de texto | La hojita completa, que se puede editar, junto a dos tazas servidas |
| 6. ¿Qué paso te cuesta más? | Lista de 4 opciones | Cuatro ollitas colgadas. Al terminar los dos, se ven las dos respuestas juntas |
| Elige tu misión | Lista y botones | Notas pegadas en el refri con imanes |
| ¡Semilla sembrada! | Mochi con brote | Los pandas con su café y el mochi con brote |
| Al volver a abrirla | Tarjetas blancas | "Mis mensajes" son notas en el refri, con las mismas opciones de hoy |

## Reglas de la cocina
- Arriba siempre: regresar, "Semilla no.13" con sus seis puntitos de avance, y cerrar.
- "Mi mensaje" aparece solo en el paso 5, que es cuando se está armando.
- Abajo siempre: botón rosa con relieve y, donde ya existe, "Saltar".
- Movimientos cortos: la taza baja de la repisa, sale vapor, la tarjeta se voltea. Con "Reducir movimiento" no se mueve nada.
- Todo se puede tocar además de arrastrar, y funciona con lector de pantalla y en celulares chicos. El teclado no tapa lo que se escribe.

## Qué no cambia
- Los ejercicios, su orden, su base (Rosenberg) y las explicaciones.
- La privacidad: solo se comparte "¿Qué paso te cuesta más?", cuando los dos terminan.
- Lo que ya guardaron: quien vaya a la mitad sigue donde se quedó.
- El bambú, la misión en Raíces y las otras semillas.

## Textos
- Las palabras de la lección se quedan. Siguen siendo 7 tarjetas; dentro de cada una, el párrafo se muestra en pedacitos.
- Los emojis de los títulos se cambian por dibujos (cámara, taza, frasco, receta).
- Textos nuevos por aprobar: "Mi mensaje" y "Toca para voltear". ("En lugar de…" y "Prueba con…" ya vienen en la lección.)

## Dibujos
- **Ya existen:** pandas oficiales, tele, refri, ollas, repisa, fregadero, frutas y pandas con café.
- **Hay que hacerlos, con el contorno del Jardín:** tazas (ya aprobadas en la muestra), frasco, cámara, hojita, receta y nota con imán. Se enseñan en una sola hoja antes de usarse.
- Con esto, la Semilla 13 deja de necesitar las 11 ilustraciones que le faltan.

## Mientras tanto, en las demás semillas
A las semillas 8, 9, 11, 12 y 14 también les faltan dibujos y muestran "Falta ….png". Propuesta: cuando falte un dibujo, no mostrar nada en su lugar.

## Opciones para construirlo
1. **Un mundo aparte que usa la misma lógica (propuesta).** La configuración de la semilla dice `mundo: "cocina"` y cada tipo de pantalla tiene su versión de cocina. Las demás semillas no se enteran, y el siguiente mundo reutiliza la estructura.
2. Cambiar las pantallas compartidas: sería más rápido, pero cambiaría todas las semillas a la vez y se verían iguales.
3. Hacer la Semilla 13 desde cero: daría más libertad, pero duplicaría la lógica de guardar, compartir y retomar.

## Cómo
- `src/lessons/mundos/cocina/`: escenario, piezas (Taza, Frasco, Hojita, NotaRefri) y una versión por tipo de pantalla.
- `LessonFlow.jsx` escoge la versión según `config.mundo`; sin `mundo`, todo sigue igual. Las reglas para continuar y guardar no se tocan.
- `SemillaCompletada.jsx` recibe el mismo mundo, para "Mis mensajes" y "Armar otro mensaje".
- `semilla13.config.js`: se agrega `mundo`, se marcan los ejemplos de cada tarjeta de lectura y se quitan las imágenes faltantes. No cambian los nombres de los campos guardados, los de las pantallas ni el número de tarjetas: el avance guarda `lecturaIdx` y partir la lectura en más tarjetas movería a quien va a la mitad.
- `PandaArt` en `ui.jsx`: si falta el archivo, no dibuja nada.

## Orden, con paradas para enseñar
1. Quitar el recuadro "Falta…" y hacer la hoja de dibujos nuevos. **Parada: Johana aprueba los dibujos.**
2. Escenario, lectura y "Cómo me siento", funcionando. **Parada: Johana los prueba.**
3. Los juegos, el resto del mensaje, la misión y el final.
4. "Mis mensajes" y la respuesta compartida.
5. Pruebas completas. **Parada: Johana la recorre entera antes de publicar.**

## Listo cuando
- La semilla se recorre de principio a fin sin ver un recuadro de "Falta…".
- Se puede cerrar a la mitad y retomar, también con un avance guardado antes del cambio.
- Lo privado sigue privado, comprobado con dos cuentas de prueba.
- Se ve bien en celular chico y grande, con teclado abierto y con "Reducir movimiento".
- Pasan las pruebas de siempre (`semilla13.test.js`, `leccionFlow.test.js` y las demás) y las demás semillas funcionan igual.
