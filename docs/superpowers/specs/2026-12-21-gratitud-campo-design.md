# Gratitud: el campo de las gracias — diseño corto (aprobado el 21 de diciembre de 2026)

**Para qué:** que Gratitud tenga su propio mundo, como el tendedero de Momentos, y que dar las gracias reconozca a la persona y no solo el favor.

## Qué hace
- Cada gracias planta una flor en el campo de la pareja. Pestañas "Para mí" y "Para (pareja)".
- Al tocar una flor se lee su mensaje y la cualidad ("Ve en ti: paciencia").
- Un campo por mes, con flechas para ver los anteriores. Más de 9 flores: se desliza de lado.
- Para escribir: "Gracias por…" con ideas, y "¿Qué ves en…?" (paciencia, humor, ternura, esfuerzo, apoyo). La cualidad da el color.
- La ventanita diaria usa la misma pantalla y conserva "Hoy no, gracias".
- Las gracias de antes son flores rosas sin cualidad.

## Qué no hace
- Sin "Me llegó" ni otra reacción. Sin racha de gratitud (la racha general no cambia).

## Opciones
1. **Campo de flores (elegida).** Sigue el mundo del jardín y usa dibujos ya aprobados.
2. Árbol con papelitos: muy parecido al tendedero.
3. Frasco de notas: se confunde con "Mi frasquito", que es privado.

## Cómo
- `src/logic/gratitud.js` (con pruebas), `src/components/Gratitud.jsx`, `public/gratitud/flor-*.webp`.
- Colección `gratitud` igual que hoy, más `cualidad` y `time`. No cambian las reglas de Firestore.
