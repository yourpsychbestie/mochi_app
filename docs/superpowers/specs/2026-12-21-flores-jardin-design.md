# Flores de gracias en el Jardín: diseño corto (aprobado y programado el 21 de diciembre de 2026)

**Para qué:** que las florecitas del Jardín sean las gracias que se dan, y el jardín cuente su historia.

## Qué hace
- Se quitan las flores pintadas en los tres fondos y los ramilletes que salían por regar (`FLORES`).
- Cada gracias de cualquiera de los dos planta una flor con el color de su cualidad (`florDe`). Las anteriores cuentan.
- **Se van juntando** (decidido por Johana). Propuesto: 40 lugares; después, la nueva ocupa el lugar de la más vieja, que sigue en Gratitud.
- Propuesto: al entrar tras una gracias nueva, el mapa va a esa flor y brota.
- Propuesto: no se marchitan sin agua, y en el Jardín no abren el mensaje.

## Opciones
1. **Se van juntando (elegida).** Nadie pierde flores.
2. De cero cada mes: el día 1 amanecería vacío.

## Cómo
- Fondos limpios y `lugares.json` salen de `prototipos/flores-jardin/arma.py`. Los lugares esquivan todos los objetos, pandas, casita y camino.
- Lugar estable: gracias ordenadas de vieja a nueva, lugar = posición módulo 40. Lógica con pruebas; `JardinMapa` recibe `gratitud`.
- `acomodo.test.js` revisa los 40 lugares. No cambian Firestore ni sus reglas.
