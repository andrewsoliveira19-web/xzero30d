// Gera códigos de acesso por comprador.
// Uso: node tools/gerar_codigos.mjs 200 lote1
// Saída: codigos-LOTE.csv (PRIVADO, não sobe para o GitHub) e atualiza netlify/codigos.mts (só os hashes)
import { randomInt, createHash } from "node:crypto";
import fs from "node:fs";
const N = +(process.argv[2] || 100), LOTE = process.argv[3] || "lote";
const ABC = "ABCDEFGHJKMNPQRSTUVWXYZ23456789"; // sem 0/O, 1/I/L
const norm = c => c.toUpperCase().replace(/[^A-Z0-9]/g, "");
const hash = c => createHash("sha256").update("xzero30d:" + norm(c)).digest("hex");
const arq = new URL("../netlify/codigos.mts", import.meta.url);
let atuais = [];
if (fs.existsSync(arq)) atuais = JSON.parse(fs.readFileSync(arq, "utf8").match(/\[[\s\S]*\]/)[0]);
const novos = [];
while (novos.length < N) {
  let s = ""; for (let i = 0; i < 12; i++) s += ABC[randomInt(ABC.length)];
  const c = "XZ-" + s.slice(0, 4) + "-" + s.slice(4, 8) + "-" + s.slice(8);
  if (!atuais.includes(hash(c))) novos.push(c);
}
const todos = atuais.concat(novos.map(hash));
fs.writeFileSync(arq, "// Gerado por tools/gerar_codigos.mjs. Só hashes SHA-256: os códigos não ficam no repositório.\nexport const HASHES: string[] = " + JSON.stringify(todos, null, 0).replace(/","/g, '",\n"') + ";\n");
const csv = "codigo,link,comprador,data\n" + novos.map(c => `${c},https://xzero30d.netlify.app/app/?c=${c},,`).join("\n") + "\n";
fs.writeFileSync(`codigos-${LOTE}.csv`, csv);
console.log(novos.length, "códigos novos; total", todos.length);
