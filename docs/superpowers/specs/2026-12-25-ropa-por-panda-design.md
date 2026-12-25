# Ropa por panda (aprobado, 25 de diciembre de 2026)

**Estado:** aprobado por Johana ("Sí, prográmalo"). Sin commit y sin publicar.

**Para qué:** que cada quien vista a su propio panda. Antes la ropa era una sola para los dos.

## Reglas
- Izquierda (`a`) = quien creó el jardín (`owner`). Derecha (`b`) = quien se unió (`partner`).
- Cada quien cambia solo a su panda. Su pareja lo ve, pero en la app no lo puede cambiar.
- Clóset compartido: cada prenda se compra una vez y ambos la pueden usar, incluso al mismo tiempo.
- Al comprar, se le pone solo al panda de quien compró.
- Cada panda empieza con lo que ya traía puesto.
- Sin cuenta hay un solo teléfono: se elige a cuál panda vestir.

## Enfoques
- **Clóset compartido (elegido):** el bambú es de los dos y nadie paga dos veces.
- **Clóset por persona:** más personal, pero cobra dos veces y obliga a repartir lo ya comprado.

## Dónde se guarda
En el documento `garden` de la pareja:
- `accessories`: el clóset. Lo nuevo entra como `"owned"`. Los `true` que ya existían no se tocan: son la ropa con la que empieza quien todavía no se cambia.
- `vestuario.owner` y `vestuario.partner`: lo que trae cada panda. Cada teléfono escribe solo su parte, para no borrar lo que la otra persona se puso al mismo tiempo.

No cambian las reglas de Firebase. Que nadie vista al otro panda lo cuida la app, no Firebase.
