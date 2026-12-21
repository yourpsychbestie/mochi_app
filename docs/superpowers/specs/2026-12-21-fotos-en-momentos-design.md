# Fotos en Momentos — diseño corto (aprobado el 21 de diciembre de 2026)

**Para qué:** que los recuerdos de la pareja se sientan más suyos, sin subir el costo de guardar.

## Qué hace
- Una foto opcional por momento, tomada o elegida al agregarlo o después, al abrir un momento ya guardado. La puede agregar cualquiera de los dos.
- El teléfono la reduce a unos 50 KB antes de subirla. La original no sale del teléfono y la copia no lleva ubicación.
- En el tendedero la foto llena el cuadro, sin stickers ni etiquetas. Sin foto, se ve un brillito ✨ o un corazón 💗 que se asigna solo.
- Al abrir el momento la foto se ve completa y más grande.
- "Quitar foto" está disponible para las dos personas, porque cualquiera puede salir en la imagen. El momento se queda.

## Qué no hace
- No guarda la original, no hay álbumes ni video.

## Opciones
1. **Foto aparte, en su propio documento de Firestore (elegida).** Cabe en el plan gratis y se carga solo al verse.
2. Foto dentro del momento: descargaría todas al abrir la app y rompería el respaldo del progreso (límite de 1 MB).
3. Firebase Storage: mejor para fotos grandes, pero pide el plan de pago.

## Cómo
- `src/logic/fotos.js`: medidas y compresión (JPEG, 640 px de lado mayor, baja calidad y tamaño hasta caber en 50 KB).
- `momentoFotos/{id del momento}`: `{ coupleCode, autorUid, foto (bytes), createdAt }`. El momento solo lleva `tieneFoto`.
- Momento y foto se guardan en un solo paso. Si la foto falla, se guarda el momento sin ella y se avisa.
- Reglas: solo la pareja lee, crea y borra; máximo 60,000 bytes; no se puede modificar.
- Al eliminar la cuenta se borran con los demás datos de la pareja.
- Modo invitado: la foto vive en memoria, igual que sus momentos.
