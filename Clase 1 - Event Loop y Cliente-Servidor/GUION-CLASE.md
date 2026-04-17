# 🎤 Guion completo de la clase
**Módulo 5 · Clase 1 — Event Loop y Cliente-Servidor (180 min)**

---

## 🟢 Bloque 0 — Apertura (5 min) · Slides 1-2

### Slide 1 — Portada
> **"¡Bienvenidos al Módulo 5! Hoy arrancamos un módulo que les va a cambiar la forma de pensar JavaScript. Vamos a entender por qué el lenguaje, siendo de un solo hilo, puede manejar mil cosas a la vez sin congelarse — y vamos a hablar con servidores reales usando una herramienta que todo dev profesional usa: Postman."**

- Pregunta de calentamiento: "¿Quién ya ha usado `setTimeout` o `fetch` en JavaScript?" (mano arriba).
- Pregunta de calentamiento 2: "¿Quién ha escuchado de Postman antes?"

### Slide 2 — Tu sensei
> **"Antes de meternos al contenido, déjenme presentarme."**

- Nombre, qué haces, años en desarrollo.
- Anécdota corta (cómo entraste a programar / proyecto que te marcó).
- Hobbies: "Cuando no programo, estoy en la piscina o entrenando jiu-jitsu — y créanme, el jiu-jitsu enseña lo mismo que programar: la disciplina y repetir lo básico es lo que te hace bueno."
- Invita: "Si quieren conectar después, mi LinkedIn y mi web están ahí — escaneen mientras siguen los próximos slides."

---

## 🎯 Bloque 1 — Objetivos y mapa (5 min) · Slides 3-4

> **"Esta clase tiene 3 grandes bloques. Vamos a verlos como un mapa para que en cualquier momento sepan dónde estamos."**

- Slide 3: lee los 3 bloques de contenido en voz alta.
- Slide 4: presenta las "lecturas del día" como los 3 conceptos que se llevan a casa.

> **"Si al final de la clase pueden explicarle a un amigo qué es el Event Loop con sus propias palabras — misión cumplida."**

---

## 🧠 Bloque 2 — Asincronía y Event Loop (40 min) · Slides 5-6

### Slide 5 — ¿Qué es el Event Loop?

> **"JavaScript es **single-threaded**. Solo puede hacer UNA cosa a la vez. Pero abren Twitter, hacen scroll, cargan imágenes, hay animaciones, llegan notificaciones — todo al mismo tiempo. ¿Magia? No. Es el Event Loop."**

**Dibuja en pizarrón:**

```
   ┌──────────────┐         ┌─────────────────┐
   │  Call Stack  │         │     Web APIs    │
   │              │         │  (setTimeout,   │
   │   [main()]   │         │   fetch, DOM)   │
   └──────┬───────┘         └────────┬────────┘
          │                          │
          │                          ▼
          │                 ┌─────────────────┐
          │                 │  Callback Queue │
          │                 │  [cb1][cb2]...  │
          │                 └────────┬────────┘
          │                          │
          └────── Event Loop ◄───────┘
                  (¿stack vacío? → empuja)
```

**Explica los 4 conceptos:**
1. **Call Stack** — donde el código se ejecuta. Una cosa a la vez.
2. **Web APIs** — donde el navegador (o Node) hace cosas en paralelo (timers, red, DOM).
3. **Callback Queue** — donde esperan los callbacks listos.
4. **Event Loop** — el "guardia" que decide cuándo meter algo de la queue al stack.

> **Pregunta:** *"¿Por qué `setTimeout(fn, 0)` no se ejecuta inmediatamente?"*

### Slide 6 — Analogía de la cocina

> **"Imaginen un cocinero solo en una cocina."**

- Cocinero = Call Stack
- Horno / microondas = Web APIs (trabajan en paralelo)
- Timbre del horno = Callback en la queue
- El cocinero terminando un plato y revisando el timbre = Event Loop

**🎬 DEMO EN VIVO:** abre `demo/01-event-loop.js`.

1. **Antes de correrlo**, lee el código y pregunta: *"¿Qué orden creen que va a salir?"*
2. Anota 2-3 predicciones del aula en el pizarrón.
3. Corre `node 01-event-loop.js`.
4. Explica por qué Promise va antes que setTimeout (microtasks > macrotasks).

**🎬 DEMO 2 (si hay tiempo):** corre `02-fetch-async.js`.

> **Cierre del bloque:** *"Toda la magia asíncrona de JS se reduce a esto: el motor delega a las APIs, el Event Loop coordina cuándo meter las respuestas de vuelta. Eso es todo."*

---

## 🌐 Bloque 3 — Cliente-Servidor (25 min) · Slide 7

> **"Cambiemos de tema pero sin alejarnos. ¿Qué hacen tus apps cuando piden datos? Hablan con servidores."**

**Dibuja en pizarrón:**

```
   CLIENTE                           SERVIDOR
  (navegador)                       (api.com)
      │                                 │
      │  ──── GET /users ──────────────▶│
      │                                 │
      │◄─── 200 OK + JSON ──────────────│
      │                                 │
```

**Explica los componentes:**
- **Petición HTTP:** método (GET/POST/PUT/DELETE), URL, headers, body.
- **Respuesta HTTP:** status code (200, 201, 400, 404, 500), headers, body.

**Ejemplos cotidianos:**
- Instagram = cliente pide a servidores de Meta el feed.
- Google Maps = cliente pide tiles del mapa según donde haces scroll.
- Spotify = cliente pide canciones, recibe stream.

> **Pregunta:** *"¿Por qué `fetch` es asíncrono?"* → Porque el servidor puede tardar.

**Conexión con bloque anterior:** *"¿Ven? Asincronía y Cliente-Servidor están conectados. Cuando hacen `fetch`, el callback del `.then()` espera en la queue del Event Loop."*

---

## 🛰️ Bloque 4 — Postman (25 min) · Slides 8-9

> **"Antes de escribir código que llame APIs, vamos a APRENDER a hablar con APIs sin código. Para eso existe Postman."**

### Slide 8 — Qué es Postman
- Es como un "navegador para developers".
- Ves status, headers, body, tiempo de respuesta. Todo a la vista.
- Esencial para **debuggear** y **explorar** APIs.

### Slide 9 — Demo en vivo

**🎬 Sigue paso a paso `demo/guion-postman.md`:**
1. Crear workspace + collection.
2. GET `/users` → ver lista.
3. GET `/users/1` → ver detalle.
4. POST `/posts` con body JSON → ver 201 Created.
5. GET con typo → ver 404.
6. **Pasa el control a un alumno** para que haga su propia request.

> **Cierre del bloque:** *"Cuando hagamos `fetch()` en JS, el `.then()` recibe exactamente esto. Postman es como ver la conversación en cámara lenta."*

---

## 🛠️ Bloque 5 — Proyecto del día (30 min) · Slide 10

> **"Hora de ensuciarse las manos. Tienen `demo/03-reto-alumnos.js`. Las reglas:"**

1. **No corran el código aún.**
2. Lean línea por línea.
3. Escriban en una hoja el orden EXACTO de los `console.log`.
4. Cuando todos hayan escrito, corren el archivo.
5. Levanten la mano si su predicción fue 100% correcta.

**Mientras trabajan:**
- Recorre el aula. Detecta confusiones comunes:
  - "Pensé que setTimeout(0) era inmediato"
  - "No sabía que las Promises tenían prioridad"
- Estos errores son ORO didáctico. Úsalos para reforzar.

**Reto extra para los rápidos:**
- Que modifiquen `02-fetch-async.js` para hacer 2 fetches en paralelo y predigan cuál llega antes.

---

## 🎁 Bloque 6 — Cierre (10 min) · Slides 11-12

### Recap (slide 11)
1. **Event Loop:** sync primero, luego microtasks (Promises), luego macrotasks (timers, I/O).
2. **Cliente-Servidor:** request → response, todo por HTTP.
3. **Postman:** laboratorio para hablar con APIs sin frontend.

> **Pregunta abierta:** *"¿Qué fue lo más confuso? ¿Qué les voló la cabeza?"*

### Tarea (slide 12)
- 3 requests en Postman a una API distinta (sugerencia: `https://api.github.com/users/<su-usuario>`).
- Apuntar: URL, status code, 2 headers interesantes.
- **Bonus:** crear su propia variación del reto del Event Loop.

> **Próxima clase:** *"Vamos a pasar de PROBAR APIs a CONSTRUIRLAS con Node + Express."*

**Despídete con energía. Quédate 5 min para preguntas 1-a-1 al final.**

---

## 🆘 Plan B (si algo falla)

| Problema | Solución rápida |
|---|---|
| No hay internet (no funciona JSONPlaceholder ni fetch) | Usa solo `01-event-loop.js` y `03-reto-alumnos.js` (no requieren red). Para Postman, muestra capturas. |
| El grupo está perdido en el Event Loop | Vuelve a la analogía de la cocina. Dibújala otra vez. |
| Sobra tiempo | Abre [latentflip.com/loupe](http://latentflip.com/loupe) y haz una demo interactiva. |
| Falta tiempo | Salta `02-fetch-async.js` y reduce el reto a 5 min. |
