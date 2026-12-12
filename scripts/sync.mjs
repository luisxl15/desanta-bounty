// Sincroniza os apoios do LivePix (API) e do Ko-fi (via Worker) em apoios.js.
// Roda no GitHub Actions; também dá para rodar local: node scripts/sync.mjs
//
// Variáveis de ambiente (todas opcionais; sem elas a fonte é pulada):
//   LIVEPIX_CLIENT_ID, LIVEPIX_CLIENT_SECRET  -> app criado em dashboard.livepix.gg
//   WORKER_URL, SYNC_SECRET                    -> Worker que recebe os webhooks do Ko-fi
import fs from "node:fs";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const raiz = fileURLToPath(new URL("..", import.meta.url));
const ARQ_CFG = raiz + "data.js";
const ARQ_APOIOS = raiz + "apoios.js";

function carregar(arquivo, chave) {
  const ctx = { window: {} };
  vm.runInNewContext(fs.readFileSync(arquivo, "utf8"), ctx, { filename: arquivo });
  return ctx.window[chave];
}

const CFG = carregar(ARQ_CFG, "DESANTA");
const estado = fs.existsSync(ARQ_APOIOS) ? carregar(ARQ_APOIOS, "DESANTA_APOIOS") : null;
const INICIO = CFG.inicio ? Date.parse(CFG.inicio) : 0;
const valeData = (d) => !INICIO || Date.parse(d) >= INICIO;
// apoios anteriores ao início saem da lista (os manuais ficam sempre)
const apoios = new Map((estado?.apoios || []).filter((a) => a.fonte === "manual" || valeData(a.data)).map((a) => [a.id, a]));
const antes = (estado?.apoios || []).length;

// ---------- tags ----------
const escRe = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const tags = CFG.projetos.map((p) => p.tag.replace(/^#/, "").toUpperCase());
function acharTag(texto) {
  if (!texto) return null;
  for (const t of tags) if (new RegExp(`(^|[^A-Z0-9])#?${escRe(t)}(?![A-Z0-9])`, "i").test(texto)) return "#" + t;
  return null;
}
function limparMensagem(texto, tag) {
  let s = String(texto || "");
  if (tag) s = s.replace(new RegExp(`#?${escRe(tag.slice(1))}(?![A-Z0-9])`, "gi"), "");
  s = s.replace(/\s+/g, " ").replace(/^[\s\-–—•:,.]+|[\s\-–—•:,]+$/g, "").trim();
  return s.length > 90 ? s.slice(0, 87).trimEnd() + "…" : s;
}

// ---------- câmbio ----------
const cotacoes = {};
async function paraBRL(valor, moeda) {
  moeda = String(moeda || "BRL").toUpperCase();
  if (moeda === "BRL") return valor;
  if (!(moeda in cotacoes)) {
    try {
      const r = await fetch(`https://open.er-api.com/v6/latest/${moeda}`);
      const j = await r.json();
      cotacoes[moeda] = j?.rates?.BRL || CFG.cambio?.[moeda];
    } catch {
      cotacoes[moeda] = CFG.cambio?.[moeda];
    }
  }
  if (!cotacoes[moeda]) throw new Error(`Sem cotação para ${moeda}: acrescente em cambio no data.js`);
  return Math.round(valor * cotacoes[moeda] * 100) / 100;
}

// ---------- LivePix ----------
async function livepix() {
  const id = process.env.LIVEPIX_CLIENT_ID, segredo = process.env.LIVEPIX_CLIENT_SECRET;
  if (!id || !segredo) return console.log("LivePix: sem credenciais, pulando.");
  const tk = await fetch("https://oauth.livepix.gg/oauth2/token", {
    method: "POST",
    headers: { "content-type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({ grant_type: "client_credentials", client_id: id, client_secret: segredo, scope: "messages:read" })
  });
  if (!tk.ok) throw new Error(`LivePix token: HTTP ${tk.status} ${await tk.text()}`);
  const { access_token } = await tk.json();

  let novos = 0, total = 0, primeiroAnterior = null;
  for (let pagina = 1; pagina <= 200; pagina++) {
    const r = await fetch(`https://api.livepix.gg/v2/messages?page=${pagina}&limit=100`, {
      headers: { authorization: "Bearer " + access_token }
    });
    if (!r.ok) throw new Error(`LivePix mensagens: HTTP ${r.status} ${await r.text()}`);
    const { data } = await r.json();
    if (!Array.isArray(data) || !data.length) break;
    if (data[0]?.id === primeiroAnterior) break; // a API repetiu a página: acabou
    primeiroAnterior = data[0]?.id;
    for (const m of data) {
      total++;
      const chave = "lp_" + m.id;
      if (apoios.has(chave) || !valeData(m.createdAt)) continue;
      const tag = acharTag(m.message);
      const original = (Number(m.amount) || 0) / 100; // a API usa centavos
      apoios.set(chave, {
        id: chave,
        nome: String(m.username || "").trim().slice(0, 40) || "Anônimo",
        valor: await paraBRL(original, m.currency),
        ...(m.currency && m.currency !== "BRL" ? { moeda: m.currency, original } : {}),
        tag,
        mensagem: m.flagged ? "" : limparMensagem(m.message, tag),
        fonte: "livepix",
        data: m.createdAt || new Date().toISOString()
      });
      novos++;
    }
  }
  console.log(`LivePix: ${total} mensagens lidas, ${novos} novas.`);
}

// ---------- Ko-fi (eventos guardados pelo Worker) ----------
async function kofi() {
  const url = process.env.WORKER_URL, segredo = process.env.SYNC_SECRET;
  if (!url || !segredo) return console.log("Ko-fi: Worker não configurado, pulando.");
  const r = await fetch(url.replace(/\/$/, "") + "/eventos", { headers: { authorization: "Bearer " + segredo } });
  if (!r.ok) throw new Error(`Worker: HTTP ${r.status} ${await r.text()}`);
  const { eventos } = await r.json();
  let novos = 0;
  for (const e of eventos || []) {
    const chave = "kf_" + e.message_id;
    if (apoios.has(chave) || !valeData(e.timestamp)) continue;
    const tag = acharTag(e.message);
    const original = Number(e.amount) || 0;
    apoios.set(chave, {
      id: chave,
      nome: e.is_public ? (String(e.from_name || "").trim().slice(0, 40) || "Anônimo") : "Anônimo",
      valor: await paraBRL(original, e.currency),
      ...(e.currency && e.currency !== "BRL" ? { moeda: e.currency, original } : {}),
      tag,
      mensagem: e.is_public ? limparMensagem(e.message, tag) : "",
      fonte: "kofi",
      data: e.timestamp || new Date().toISOString()
    });
    novos++;
  }
  console.log(`Ko-fi: ${(eventos || []).length} eventos, ${novos} novos.`);
}

// ---------- execução ----------
let falhou = false;
for (const fonte of [livepix, kofi]) {
  try { await fonte(); } catch (e) { falhou = true; console.error("ERRO:", e.message); }
}

if (apoios.size !== antes) {
  const lista = [...apoios.values()].sort((a, b) => String(b.data).localeCompare(String(a.data)));
  const saida = {
    atualizado: new Date().toISOString(),
    apoios: lista
  };
  fs.writeFileSync(ARQ_APOIOS,
    '// Gerado por scripts/sync.mjs. Apoios manuais podem ser acrescentados com id "m_..." e fonte "manual".\n' +
    "window.DESANTA_APOIOS = " + JSON.stringify(saida, null, 2) + ";\n");
  console.log(`apoios.js atualizado: ${antes} -> ${apoios.size} apoio(s).`);
} else {
  console.log("Nada novo.");
}
if (falhou) process.exitCode = 1;
