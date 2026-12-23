# Mensajes de amor: el tendedero — diseño corto (aprobado el 22 de diciembre de 2026)

**Para qué:** que la pantalla tenga su propio mundo y que cada mensaje se sienta importante, no una fila de lista.

Muestras aprobadas: `prototipos/mensajes/muestra-tendedero.png` y `muestra-escribir.png`.

## Qué hace
- El mensaje elegido cuelga en letra grande; los demás, en tarjetas chicas que se deslizan de cuatro en cuatro. Tocar una la vuelve la grande.
- Cinco intenciones con color: Pensé en ti, Me encantas, Te extraño, Qué risa contigo, Tú puedes. Es opcional: sin ella, tarjeta crema y sin etiqueta. Los mensajes de antes se ven así.
- Los nuevos llegan con la golondrina y la tarjeta se mece. En las chicas dicen "Nuevo" hasta abrirlos.
- Escribir: intención, tarjeta que toma su color, inicios según la intención, máximo 140 letras. Al colgarlo, la golondrina se lo lleva.
- Los inicios piden un detalle concreto (cariño y admiración en lo cotidiano, Gottman).

## Qué no cambia
- Cada quien ve solo lo que recibe. +5 bambú, racha, aviso a la pareja y globos del Jardín.
- Sin respuesta ni reacciones.

## Opciones
1. **Tendedero (elegida).** Kermés del 14 de febrero, y deja el mensaje enorme.
2. Sobres que se abren: un toque más para leer cada mensaje.
3. Campo o flores: ya es Gratitud.

## Propuesto por Claude
- Tocar un inicio nunca borra lo escrito: los inicios se esconden al escribir algo propio.
- Los mensajes viejos de más de 140 letras se leen completos en letra más chica.
- La tarjeta grande también está en la tira, con borde marcado, para que nada cambie de lugar al tocar.

## Cómo
- `src/logic/mensajes.js` (con pruebas) y `src/components/Mensajes.jsx`. En `bkApp.jsx`, solo la conexión.
- Colección `messages` igual, más `intencion`. No cambian las reglas de Firestore.
