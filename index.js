const prompt = require("prompt-sync")();

const fecha = prompt("Ingresá fecha (YYYY-MM-DD): ");

const url = `https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@${fecha}/v1/currencies/eur.json`;

fetch(url)
  .then(res => res.json())
  .then(data => {
    console.log(`Cotización del peso argentino (ARS) el ${fecha}:`, data.eur.ars);
  })
  .catch(() => console.log("Error al obtener datos o fecha inválida"));
 