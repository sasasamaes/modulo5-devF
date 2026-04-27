# Demos · Clase 5 — Formularios y Validación

Todos los demos corren en el navegador — NO necesitas Node ni internet.

## Cómo correrlos

**Opción rápida:** doble clic sobre cualquier `.html`. El navegador lo abre directo.

**Opción recomendada** (para evitar problemas de CORS / caché):

```bash
cd "demo"
python3 -m http.server 8000
```

Luego abre [http://localhost:8000](http://localhost:8000) y elige el demo.

## Lista de archivos

| # | Archivo | Qué muestra |
|---|---|---|
| 01 | `01-formulario-basico.html` | HTML puro — el form recarga la página al enviarse |
| 02 | `02-addEventListener.html` + `.js` | JS escucha el evento `submit` (pero el form sigue recargando) |
| 03 | `03-preventDefault.html` + `.js` | `event.preventDefault()` detiene la recarga |
| 04 | `04-capturar-valores.html` + `.js` | Leer datos con `.value`, `form.elements` y `FormData` |
| 05 | `05-validaciones.html` + `.js` | Validaciones con if/else: vacío, longitud, email |
| 06 | `06-formulario-dinamico.html` + `.js` | Flujo completo: capturar → validar → crear tarjeta en el DOM |
| 07 | `07-ejercicios.html` + `.js` | 5 ejercicios incrementales resueltos |
| 08 | `08-retos.html` + `.js` | Retos avanzados: localStorage, contador en vivo, regex, validación "live" |

## Tips de debugging

- Abre la consola con **F12** (o Cmd+Option+I en Mac) → pestaña **Console**.
- Si `document.getElementById(...)` devuelve `null`: el `<script>` probablemente está ANTES del `<form>`. Muévelo al final del `<body>` o envuélvelo en `DOMContentLoaded`.
- Si el form sigue recargando: revisa que el listener esté en el `<form>` (no en el `<button>`) y que empieces con `event.preventDefault()`.
