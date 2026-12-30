/** Tailwind do QuizVerso: gera assets/tailwind.css no build local,
 *  só com as classes usadas de verdade. Antes o celular baixava o
 *  compilador do Tailwind (CDN) e gerava o CSS a cada abertura. */
module.exports = {
  content: ["./index.html", "./src/app.jsx"],
  theme: { extend: {} },
  plugins: [],
};
