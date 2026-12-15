// Generates config.js (backend URL) and copies the static site to ./public for Vercel.
const fs = require("fs");
const api = (process.env.API_URL || "").replace(/\/+$/, "");
fs.rmSync("public", { recursive: true, force: true });
fs.mkdirSync("public");
fs.copyFileSync("index.html", "public/index.html");
fs.writeFileSync("public/config.js", `window.__API_URL__ = ${JSON.stringify(api)};\n`);
console.log("Built web client, API_URL =", api || "(same origin)");
