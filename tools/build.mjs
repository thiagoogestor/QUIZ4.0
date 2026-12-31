// Build local do QuizVerso (30/12/2026): o celular não compila nada.
//
// O que ele faz, nesta ordem:
//   1. Compila src/app.jsx (JSX -> JS) com o Babel e minifica,
//      gerando assets/app.js.
//   2. Gera assets/tailwind.css só com as classes usadas.
//   3. Carimba o selo de versão (?v=...) no index.html a partir do
//      conteúdo dos arquivos (o próprio index.html entra na conta,
//      normalizado, para leva que só mexe nele também trocar o
//      selo e o cache do PWA), para o navegador não misturar
//      versão velha com nova depois de publicar. Também carimba
//      os tamanhos reais dos arquivos do jogo no carregador da
//      tela de carregamento, para a porcentagem pesar cada arquivo
//      pelo tamanho de verdade.
//   4. Gera o sw.js da raiz (service worker do PWA instalável) a
//      partir de src/sw.js, com o mesmo selo de versão: cache novo
//      a cada leva e navegação rede-primeiro, para o jogador nunca
//      ficar preso numa versão velha.
//
// Uso: npm install (uma vez) e depois npm run build.
// Publique sempre index.html + assets/ + src/ da mesma leva.
import { createRequire } from "node:module";
import { execFileSync } from "node:child_process";
import { readFileSync, writeFileSync, statSync } from "node:fs";
import { createHash } from "node:crypto";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const require = createRequire(import.meta.url);
const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const Babel = require("@babel/standalone");
const { minify } = require("terser");

// 1. JSX -> JS compilado + minificado
const source = readFileSync(join(root, "src/app.jsx"), "utf8");
const compiled = Babel.transform(source, {
  presets: [["react", { runtime: "classic" }]],
  filename: "app.jsx",
}).code;
const banner =
  "// QuizVerso — app compilado no build local a partir de src/app.jsx.\n" +
  "// Não editar este arquivo na mão: edite a fonte e rode npm run build.\n";
const minified = await minify(compiled, { compress: true, mangle: true });
if (!minified.code) throw new Error("minificação falhou");
writeFileSync(join(root, "assets/app.js"), banner + minified.code + "\n");

// 2. Tailwind estático
execFileSync(
  join(root, "node_modules/.bin/tailwindcss"),
  [
    "-c", "tools/tailwind.config.cjs",
    "-i", "src/tailwind-input.css",
    "-o", "assets/tailwind.css",
    "--minify",
  ],
  { cwd: root, stdio: "inherit" }
);

// 3. Selo de versão no index.html + tamanhos reais no carregador
const indexPath = join(root, "index.html");
const byteSizes = {
  tailwind: statSync(join(root, "assets/tailwind.css")).size,
  "app-css": statSync(join(root, "assets/app.css")).size,
  data: statSync(join(root, "assets/data-quizzes.js")).size,
  app: statSync(join(root, "assets/app.js")).size,
};
let index = readFileSync(indexPath, "utf8").replace(
  /\/\*qv-bytes:(tailwind|app-css|data|app)\*\/\d+/g,
  (match, key) => `/*qv-bytes:${key}*/${byteSizes[key]}`
);
const hash = createHash("sha256");
for (const file of ["assets/app.js", "assets/tailwind.css", "assets/app.css", "assets/data-quizzes.js", "manifest.webmanifest", "src/sw.js", "assets/icon-192.svg", "assets/icon-512.svg", "assets/icon-maskable-512.svg", "assets/apple-touch-icon.svg"]) {
  hash.update(readFileSync(join(root, file)));
}
// O index entra normalizado (sem o selo antigo), senão o selo
// mudaria a cada build mesmo sem nenhuma alteração de verdade.
hash.update(index.replace(/\?v=[^"]+/g, "?v="));
const version = hash.digest("hex").slice(0, 10);
index = index.replace(
  /(assets\/(?:tailwind\.css|app\.css|data-quizzes\.js|app\.js))\?v=[^"]+/g,
  `$1?v=${version}`
);
writeFileSync(indexPath, index);

// 4. Service worker do PWA com o selo desta leva
const swSource = readFileSync(join(root, "src/sw.js"), "utf8");
writeFileSync(join(root, "sw.js"), swSource.replaceAll("__QV_VERSION__", version));

for (const file of ["index.html", "manifest.webmanifest", "sw.js", "assets/tailwind.css", "assets/app.css", "assets/data-quizzes.js", "assets/app.js"]) {
  console.log(file, statSync(join(root, file)).size, "bytes");
}
console.log("selo de versão:", version);
