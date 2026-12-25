# 🍎 Mochi - Ficha para App Store

> Todo lo que dice esta ficha tiene que existir en la app. Si se agrega o se quita una función, actualiza esta ficha antes de mandar una versión nueva a revisión (Apple rechaza por la regla 2.3, "metadatos que no corresponden").

## 📱 Información básica

| Campo | Valor |
|---|---|
| Nombre (máx. 30) | Mochi: Tu jardín de pareja |
| Subtítulo (máx. 30) | Ejercicios para su relación |
| Bundle ID (iOS) | com.johanablendl.mochi |
| Categoría principal | Estilo de vida |
| Categoría secundaria | Salud y forma física (opcional; si se pone, Apple revisa con más cuidado lo de salud) |
| Precio | Gratis, sin compras dentro de la app |
| Idioma | Español (México) |

### Clasificación por edad

**No es 4+.** En App Store Connect se responde un cuestionario y Apple calcula la edad. Respuestas sugeridas:

| Pregunta | Respuesta |
|---|---|
| Temas maduros o sugerentes | Poco frecuentes / leves (la app habla de relaciones de pareja, conflictos y apego) |
| Información médica o de tratamiento | Poco frecuente / leve (ejercicios inspirados en terapia, tests de autoconocimiento) |
| Contenido sexual o desnudez | Ninguno |
| Violencia, lenguaje vulgar, alcohol, apuestas | Ninguno |
| Contenido generado por usuarios visible a desconocidos | No (solo lo ve la pareja vinculada) |
| Mensajes o chat con desconocidos | No |

Resultado esperado: **13+**. Si el cuestionario da otra edad, usar la que dé.

---

## 📝 Texto promocional (máx. 170, se puede cambiar sin nueva versión)

Ejercicios cortos para practicar en pareja lo que se trabaja en terapia: escucharse, pedir sin culpar y cuidarse en el día a día.

> Sin emojis: App Store Connect los rechaza aquí y en la descripción ("invalid characters").

---

## 📝 Descripción (máx. 4000)

Mochi es un espacio privado para ustedes dos. Cada uno se descarga la app, se vinculan con un código y desde ahí practican juntos.

SEMILLAS: EJERCICIOS DE PAREJA
Lecciones cortas. La mayoría toma ideas de terapias y estudios con evidencia: la investigación sobre parejas estables, la terapia cognitivo-conductual, la terapia dialéctico-conductual, la terapia de aceptación y compromiso y la teoría del apego. Cada semilla tiene lecturas breves, ejemplos, preguntas y un reto para practicar en la semana.

RAÍCES: HÁBITOS DIARIOS
Pequeños hábitos para cada uno y para los dos. Lo que aprenden en las semillas se vuelve rutina, con un check-in para ver cómo les fue.

JUEGOS
Juegos para pasarla bien y conocerse más: Lotería de nosotros, Esto o aquello, Gato y Sopa de letras.

NOSOTROS
Guarden sus momentos, dense las gracias, escriban acuerdos y mándense mensajes de amor. También tienen un diario personal que su pareja no ve.

CONÓCETE
Tests de autoconocimiento sobre personalidad y fortalezas. Los resultados son solo para conocerse mejor, no son un diagnóstico.

SU JARDÍN
Cada ejercicio les da bambú para decorar su jardín y la casita de los pandas. Mantengan su racha y vean crecer lo que cultivan.

PRIVACIDAD
Sin anuncios. No vendemos sus datos. Tu pareja no ve lo que marcas solo para ti. Pueden borrar su cuenta desde la app. Para mayores de 18 años.

Mochi acompaña a la pareja en el día a día, pero no sustituye la terapia ni a un profesional de la salud mental.

---

## 🏷️ Palabras clave (máx. 100, separadas por coma, sin espacios)

novios,relación,amor,terapia,hábitos,comunicación,apego,juegos,matrimonio,conexión,rutina

> No repetir palabras que ya están en el nombre o subtítulo (Apple ya las cuenta). Revisa que no pase de 100 caracteres al pegarlo.

---

## 📧 Enlaces

| Campo | Valor |
|---|---|
| URL de soporte | https://mochi-app.netlify.app/soporte/ |
| Política de privacidad | https://mochi-app.netlify.app/privacidad/ |
| URL de marketing | (opcional, dejar vacío) |

---

## 📱 Capturas de pantalla

Mínimo obligatorio: **iPhone 6.9"** (1320 × 2868 px). Apple escala esa misma serie a los otros tamaños de iPhone.

La 1.0 sale **solo para iPhone** (`TARGETED_DEVICE_FAMILY = 1` en Xcode), así que no se piden capturas de iPad. En un iPad la app igual se puede instalar, pero se abre en modo iPhone. Si algún día se agrega iPad, se necesitan capturas de iPad 13" (2064 × 2752 px).

Serie sugerida (solo pantallas que existen):
1. Jardín con los pandas y la casita
2. Una semilla abierta (lectura o ejercicio)
3. Raíces: hábitos de "Yo" y "Nosotros"
4. Juntos: los juegos
5. Nosotros: acuerdos, gratitud y momentos
6. Un test de Conócete con su resultado

---

## 📝 Notas para el revisor de Apple (App Review Information)

Pegar en inglés en "Notes":

> Mochi is a private app for couples. Two users each create an account and link their accounts with a pairing code; most features (shared garden, couple exercises, games, agreements) only work once two accounts are linked.
>
> The demo account in the Sign-In Information fields is ALREADY LINKED to a second demo account and has some progress, so you can see the shared features with a single login. If you would like to test with both partners at the same time, please contact us and we will send you the second account.
>
> Mochi offers self-help exercises inspired by evidence-based couples therapy. It does not diagnose or treat any condition and it says so in the onboarding and in the support page. Questionnaires are for self-reflection only.
>
> There are no in-app purchases and no ads. "Bamboo" is an in-app reward earned by doing exercises; it cannot be bought.
>
> Account deletion: Nosotros tab → gear icon (top right) → "Eliminar cuenta" → enter the password and type ELIMINAR → confirm. This deletes the account and its private data. If the partner still uses the shared garden, the person chooses whether the content they wrote for both is also removed; the partner keeps their own.
>
> Camera and photo access are optional and only used when the user adds a photo to a shared moment. Notifications are only used for reminders the user chooses to schedule.

Datos de contacto: nombre, teléfono y correo reales de quien responde a Apple.

Inicio de sesión requerido: **Sí** → poner la cuenta A en los campos de usuario y contraseña.

---

## 🔐 Privacidad de la app (etiquetas de App Store Connect)

¿Se usan datos para rastrear (tracking)? **No.**

| Tipo de dato (categoría de Apple) | ¿Se recopila? | Ligado a la persona | Uso |
|---|---|---|---|
| Información de contacto → Correo electrónico | Sí | Sí | Funcionalidad de la app (cuenta) |
| Información de contacto → Nombre (el que eligen mostrar) | Sí | Sí | Funcionalidad de la app |
| Salud y forma física → Salud (tests de bienestar emocional) | Sí | Sí | Funcionalidad de la app |
| Contenido del usuario → Otro contenido (respuestas a ejercicios y tests, diario, acuerdos, momentos, mensajes de amor) | Sí | Sí | Funcionalidad de la app |
| Contenido del usuario → Fotos o videos (foto opcional en un momento) | Sí | Sí | Funcionalidad de la app |
| Identificadores → ID de usuario | Sí | Sí | Funcionalidad de la app |
| Datos de uso, ubicación, contactos, compras, diagnóstico | No | — | — |

> Si más adelante se activa la donación anónima para investigación (`INVESTIGACION_ACTIVA` en `src/logic/investigacion.js`) o se agrega Crashlytics/Sentry, hay que actualizar esta tabla antes de publicar esa versión.

---

## 📋 Checklist antes de mandar a revisión

- [ ] Todo el trabajo guardado en git y build nuevo (`npm run build` → `npx cap sync ios`)
- [ ] Versión y build en Xcode (MARKETING_VERSION / CURRENT_PROJECT_VERSION)
- [x] Decidido: solo iPhone
- [ ] Dos cuentas demo vinculadas y con algo de progreso
- [ ] Probado en un iPhone físico con las dos cuentas
- [ ] Capturas de pantalla
- [ ] Cuestionario de edad respondido
- [ ] Etiquetas de privacidad llenadas
- [ ] Enlaces de soporte y privacidad abren bien
- [ ] Notas para el revisor con las cuentas demo
