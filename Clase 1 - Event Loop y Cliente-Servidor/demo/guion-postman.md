# 🛰️ Guión de demo — Postman en vivo

> Todo se hace contra **JSONPlaceholder** (`https://jsonplaceholder.typicode.com`), una API pública gratuita. No requiere autenticación.

## ✅ Antes de empezar

- Abre Postman (escritorio o `web.postman.co`).
- Crea una **Workspace** llamada `Modulo 5 - Clase 1`.
- Crea una **Collection** llamada `JSONPlaceholder Demo`.

---

## 🎬 Paso 1 — GET (lista de recursos)

**Lo que dices:** "Vamos a pedir la lista de usuarios. Como no mandamos cuerpo ni nada raro, es un GET — el método más común."

1. Click en **+ New Request** dentro de la collection.
2. Método: `GET`
3. URL: `https://jsonplaceholder.typicode.com/users`
4. Click **Send**.

**Qué señalar al grupo:**
- ✅ **Status 200 OK** (abajo a la derecha).
- ⏱ **Tiempo de respuesta** (≈ 200ms — comparar con un cálculo en código).
- 📦 **Body** en formato JSON: 10 usuarios.
- 📝 **Headers** de la respuesta (`Content-Type: application/json`).

> **Pregunta al grupo:** "¿Por qué el JSON viene como una lista (`[...]`) y no como un objeto?"

---

## 🎬 Paso 2 — GET con parámetro de path

**Lo que dices:** "¿Y si solo quiero UN usuario? La API tiene un endpoint para eso."

1. Duplica la request anterior (botón derecho → Duplicate).
2. Cambia URL a: `https://jsonplaceholder.typicode.com/users/1`
3. **Send**.

**Qué señalar:**
- Ahora el body es **un objeto**, no un array.
- El `1` al final es un *path parameter*: identifica un recurso único.

> **Reto rápido:** "Cambien el `1` por `5`, `10`, `99`. ¿Qué pasa con `99`?" (Devuelve `{}` con status 200 — caso interesante).

---

## 🎬 Paso 3 — POST (crear un recurso)

**Lo que dices:** "Hasta ahora solo leímos. Vamos a *enviar* datos al servidor."

1. Nueva request:
   - Método: `POST`
   - URL: `https://jsonplaceholder.typicode.com/posts`
2. Tab **Body** → Selecciona **raw** → **JSON** (esquina derecha).
3. Pega:
   ```json
   {
     "title": "Mi primer post",
     "body": "Hola desde Postman",
     "userId": 1
   }
   ```
4. **Send**.

**Qué señalar:**
- ✅ **Status 201 Created** (¡no es 200!).
- 📦 La respuesta incluye el `id` que el servidor asignó (normalmente 101).
- 🔑 Header `Content-Type: application/json` que **NOSOTROS** mandamos.

> **Pregunta:** "¿La API guarda este post de verdad?" → No, es fake. Pero el comportamiento simulado es real.

---

## 🎬 Paso 4 — Provocar un error (404)

**Lo que dices:** "Las APIs no siempre responden bien. Veamos qué pasa cuando rompemos algo."

1. Nueva request: `GET https://jsonplaceholder.typicode.com/usersssss` (con typo).
2. **Send**.

**Qué señalar:**
- ❌ **Status 404 Not Found**.
- El cuerpo viene vacío `{}`.
- Esto es exactamente lo que tu código JS recibirá si pones mal una URL.

> **Mini-reto:** "Cambien el método a POST en `/users` (que no acepta POST). ¿Qué status reciben?" (Suele ser 201 o 404 según el endpoint — JSONPlaceholder es muy permisiva).

---

## 🎬 Paso 5 — Explorar headers y guardar la collection

1. En cualquier request → tab **Headers** → mostrar los headers que Postman manda automáticamente (`User-Agent`, `Accept`, etc.).
2. **Save** todo en la collection.
3. **Bonus:** muestra cómo crear una **Environment Variable** `{{baseUrl}}` con `https://jsonplaceholder.typicode.com` y reemplazar en las URLs.

---

## 🎯 Cierre del bloque Postman

> "Lo que acaban de ver es exactamente lo que su código JS hace cuando llaman a `fetch()`. La diferencia es que aquí lo ven con sus propios ojos: status, headers, body, tiempo. Esto es ORO para debuggear."

**Conexión con la próxima clase:** "El próximo paso es construir nuestro propio servidor para que Postman le pida cosas A NOSOTROS."
