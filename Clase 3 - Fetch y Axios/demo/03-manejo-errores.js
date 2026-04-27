// =============================================
// DEMO 3 — Manejo de errores en HTTP
// =============================================
// Objetivo: ver TRES tipos de errores que pueden ocurrir
// y cómo atraparlos correctamente.
//
// Cómo correrlo: node 03-manejo-errores.js
// =============================================

// --- Error 1: URL que no existe (falla de red) ---
// fetch rechaza la Promise → lo atrapa .catch
fetch("https://no-existe-este-dominio-123.com/data")
  .then((res) => res.json())
  .catch((err) => console.log("[Error de red]", err.message));

// --- Error 2: Endpoint devuelve 404 ---
// fetch NO rechaza la Promise, hay que revisar response.ok manualmente.
fetch("https://jsonplaceholder.typicode.com/posts/99999")
  .then((res) => {
    if (!res.ok) {
      throw new Error("HTTP " + res.status + " — recurso no encontrado");
    }
    return res.json();
  })
  .then((data) => console.log("[OK]", data))
  .catch((err) => console.log("[Error HTTP]", err.message));

// --- Error 3: respuesta no es JSON válido ---
// Si el servidor devuelve HTML (ej. página de error),
// response.json() falla al intentar parsear.
fetch("https://www.google.com")
  .then((res) => res.json())
  .then((data) => console.log("[OK JSON]", data))
  .catch((err) => console.log("[Error parseo JSON]", err.message));

// Regla de oro:
// - .catch atrapa errores de red y de parseo.
// - Para errores HTTP (4xx/5xx) con fetch → revisar response.ok y lanzar tú mismo.
// - Con axios, cualquier status fuera de 2xx va directo al .catch.
