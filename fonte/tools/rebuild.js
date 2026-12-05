// Atualiza site/ a partir de fonte/, trocando o conteúdo antigo pelo novo dentro dos arquivos já montados.
// Uso: node fonte/tools/rebuild.js <pasta-com-as-versoes-antigas>
const fs = require('fs'), path = require('path');
const raiz = path.join(__dirname, '..', '..'), F = f => fs.readFileSync(path.join(raiz, 'fonte', f), 'utf8');
const antigo = process.argv[2], A = f => fs.readFileSync(path.join(antigo, f), 'utf8');
function troca(html, velho, novo, nome) { const i = html.indexOf(velho); if (i < 0) throw new Error('não achei ' + nome); return html.slice(0, i) + novo + html.slice(i + velho.length); }
let app = fs.readFileSync(path.join(raiz, 'site/app/index.html'), 'utf8');
for (const f of ['data.js', 'app.js', 'rig.js', 'app.css']) app = troca(app, A(f), F(f), f);
fs.writeFileSync(path.join(raiz, 'site/app/index.html'), app);
let L = F('landing.html');
L = L.replace('%%FONTS%%', () => F('fonts.css')).replace('%%RIG%%', () => F('rig.js')).replace('%%DATA%%', () => F('data.js'));
fs.writeFileSync(path.join(raiz, 'site/index.html'), L);
console.log('ok app', app.length, 'landing', L.length);
