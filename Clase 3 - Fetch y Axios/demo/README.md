# Demos — Clase 3 · Fetch y Axios

Archivos listos para correr durante la clase.

## Requisitos

- Node 18 o superior (fetch viene integrado).
- Para los demos con axios: `npm install axios` una vez.

## Orden sugerido

| Archivo | Momento de la clase | Duración aprox. |
|---|---|---|
| `01-fetch-basico.js` | Demo inicial de fetch | 5 min |
| `02-axios-comparacion.js` | Comparar fetch vs axios | 8 min |
| `03-manejo-errores.js` | Mostrar los 3 tipos de errores | 10 min |
| `04-promesas-encadenadas.js` | Ver cadena de `.then` | 8 min |
| `05-proyecto-api.js` | Proyecto del día (referencia) | 20-30 min |
| `06-ejercicios.js` | Práctica guiada | 20 min |
| `07-retos.js` | Retos extra para los rápidos | libre |

## API que usamos

[JSONPlaceholder](https://jsonplaceholder.typicode.com) — gratuita, sin auth, soporta GET/POST/PUT/DELETE fake.

Recursos útiles:
- `/users`, `/users/1`
- `/posts`, `/posts/1`, `/posts?userId=1`
- `/todos/1`
- `/posts/1/comments`

## Troubleshooting

- **`fetch is not defined`** → estás en Node < 18. Actualiza o usa `node-fetch`.
- **`Cannot find module 'axios'`** → corre `npm init -y && npm install axios`.
- **Sin internet** → no funciona. Plan B: usa `fs.readFile` con un JSON local (ver Clase 2).
