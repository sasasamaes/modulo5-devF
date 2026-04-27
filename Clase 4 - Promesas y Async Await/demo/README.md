# Demos · Clase 4 — Promesas y async/await

Todos los archivos corren con Node 14+ sin dependencias externas ni internet.

## Cómo correrlos

```bash
node 01-promesa-basica.js
node 02-promesa-que-falla.js
node 03-then-vs-async-await.js
node 04-try-catch-async.js
node 05-promise-all.js
node 06-proyecto-solucion.js
node 07-ejercicios.js     # requiere que completes los TODO
node 08-retos.js          # retos extra, también con TODOs
```

## Orden sugerido en clase

| # | Archivo | Bloque | Objetivo |
|---|---|---|---|
| 1 | `01-promesa-basica.js` | Bloque 2 | Ver la promesa construida desde cero y su flujo pending → fulfilled. |
| 2 | `02-promesa-que-falla.js` | Bloque 2 | Mostrar el camino rejected y el peligro de no poner `.catch`. |
| 3 | `03-then-vs-async-await.js` | Bloque 3 | Comparar lado a lado el mismo flujo con .then y con async/await. |
| 4 | `04-try-catch-async.js` | Bloque 3 | Practicar try/catch/finally con funciones async. |
| 5 | `05-promise-all.js` | Bloque 4 | Medir el impacto de Promise.all vs ejecución en serie. |
| 6 | `06-proyecto-solucion.js` | Bloque 5 | Solución de referencia — úsala solo si el grupo se atora. |
| 7 | `07-ejercicios.js` | Bloque 5 | 5 ejercicios guiados para los alumnos. |
| 8 | `08-retos.js` | Extra | Retos para los que terminen pronto (delay, race, retry, etc). |

## Proyecto del día

Los alumnos abren `../ejercicios/proyecto-dia.js`, que contiene una función escrita con `.then/.catch`, y tienen que convertirla a async/await con try/catch. La solución de referencia está en `06-proyecto-solucion.js`.
