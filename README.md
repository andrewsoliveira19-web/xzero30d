# XZERO 30D

Página de vendas + app do desafio XZERO 30D (método XZERO CAOS / Sistema Mestre de Prescrição).

- `site/index.html` — página de vendas
- `site/app/` — app (PWA, funciona offline)
- `fonte/` — código-fonte usado para gerar os arquivos de `site/`

Publicado no Netlify (projeto `xzero30d`). Cada envio para a branch `main` atualiza o site.

## Códigos de acesso

Cada comprador recebe um código pessoal (`XZ-XXXX-XXXX-XXXX`), que vale para até 2 aparelhos.

- Link do comprador: `https://xzero30d.netlify.app/app/?c=CODIGO`
- A ativação passa pela função `netlify/functions/ativar.mts` (Netlify Blobs guarda os aparelhos de cada código).
- O repositório guarda só os hashes (`netlify/codigos.mts`). Os códigos em texto ficam fora do GitHub.
- Gerar mais: `node tools/gerar_codigos.mjs 100 lote2` (cria `codigos-lote2.csv`, que não sobe para o GitHub).
