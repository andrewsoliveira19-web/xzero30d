import { getStore } from "@netlify/blobs";
import type { Config } from "@netlify/functions";
import { createHash } from "node:crypto";
import { HASHES } from "../codigos.mts";

const VALIDOS = new Set(HASHES);
const MAX_APARELHOS = 2;
const norm = (c: string) => String(c || "").toUpperCase().replace(/[^A-Z0-9]/g, "");
const hash = (c: string) => createHash("sha256").update("xzero30d:" + norm(c)).digest("hex");
const json = (body: unknown, status = 200) => Response.json(body, { status, headers: { "cache-control": "no-store" } });

export default async (req: Request) => {
  let dados: { codigo?: string; aparelho?: string };
  try { dados = await req.json(); } catch { return json({ ok: false, motivo: "pedido" }, 400); }
  const aparelho = String(dados.aparelho || "").slice(0, 64);
  if (!dados.codigo || !aparelho) return json({ ok: false, motivo: "pedido" }, 400);
  const h = hash(dados.codigo);
  if (!VALIDOS.has(h)) return json({ ok: false, motivo: "invalido" });

  const store = getStore({ name: "ativacoes", consistency: "strong" });
  for (let tentativa = 0; tentativa < 3; tentativa++) {
    const atual = await store.getWithMetadata(h, { type: "json" });
    const lista: string[] = atual === null ? [] : (atual.data as { aparelhos: string[] }).aparelhos || [];
    if (lista.includes(aparelho)) return json({ ok: true });
    if (lista.length >= MAX_APARELHOS) return json({ ok: false, motivo: "limite" });
    const novo = { aparelhos: lista.concat([aparelho]), ultimo: new Date().toISOString() };
    const r = atual === null
      ? await store.setJSON(h, novo, { onlyIfNew: true })
      : await store.setJSON(h, novo, { onlyIfMatch: atual.etag });
    if (r.modified) return json({ ok: true });
  }
  return json({ ok: false, motivo: "ocupado" }, 503);
};

export const config: Config = { path: "/api/ativar", method: "POST" };
