// Worker da Cloudflare (plano gratuito) que recebe os webhooks do Ko-fi e do LivePix.
//   POST /kofi     <- Ko-fi (form-urlencoded, campo "data" com JSON)
//   POST /livepix  <- LivePix ({ userId, clientId, event, resource: { id, type } })
//   GET  /eventos  <- GitHub Actions lê os apoios do Ko-fi guardados aqui
// Cada webhook válido dispara o workflow do site (repository_dispatch "apoio").
//
// Variáveis: GITHUB_REPO, LIVEPIX_CLIENT_ID (vars). Segredos: KOFI_TOKEN, GITHUB_TOKEN, SYNC_SECRET.
// KV: APOIOS.

const ok = (txt = "ok", status = 200) => new Response(txt, { status });
const json = (obj) => new Response(JSON.stringify(obj), { headers: { "content-type": "application/json" } });

function iguais(a, b) {
  a = String(a || "").trim(); b = String(b || "").trim();
  if (!a || a.length !== b.length) return false;
  let d = 0;
  for (let i = 0; i < a.length; i++) d |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return d === 0;
}

async function dispararSite(env) {
  const r = await fetch(`https://api.github.com/repos/${env.GITHUB_REPO}/dispatches`, {
    method: "POST",
    headers: {
      authorization: "Bearer " + String(env.GITHUB_TOKEN || "").trim(),
      accept: "application/vnd.github+json",
      "content-type": "application/json",
      "user-agent": "desanta-bounty-worker"
    },
    body: JSON.stringify({ event_type: "apoio" })
  });
  if (!r.ok) console.log("dispatch falhou", r.status, "permissão exigida:", r.headers.get("x-accepted-github-permissions"), await r.text());
}

export default {
  async fetch(req, env, ctx) {
    const url = new URL(req.url);

    if (req.method === "POST" && url.pathname === "/kofi") {
      let d;
      try { d = JSON.parse((await req.formData()).get("data")); } catch { return ok("dados inválidos", 400); }
      if (!env.KOFI_TOKEN || !iguais(d.verification_token, env.KOFI_TOKEN)) return ok("token inválido", 403);
      const publico = !!d.is_public;
      // guarda só o necessário (o e-mail do apoiador nunca é salvo)
      const ev = {
        message_id: String(d.message_id || d.kofi_transaction_id || crypto.randomUUID()),
        timestamp: d.timestamp || new Date().toISOString(),
        type: String(d.type || ""),
        is_public: publico,
        from_name: publico ? String(d.from_name || "").slice(0, 40) : "",
        message: publico ? String(d.message || "").slice(0, 200) : "",
        amount: String(d.amount || "0"),
        currency: String(d.currency || "USD").toUpperCase()
      };
      // o botão de teste do Ko-fi manda "Jo Example" com e-mail @example.com: guarda à parte, fora do site
      const teste = /@example\.com$/i.test(String(d.email || "")) || String(d.url || "").includes("00000000-1111-2222-3333-444444444444");
      if (teste) {
        await env.APOIOS.put("teste:kofi", new Date().toISOString(), { metadata: ev, expirationTtl: 86400 });
        console.log("teste do Ko-fi recebido");
        return ok();
      }
      await env.APOIOS.put("kofi:" + ev.message_id, "1", { metadata: ev });
      ctx.waitUntil(dispararSite(env));
      return ok();
    }

    if (req.method === "POST" && url.pathname === "/livepix") {
      let b;
      try { b = await req.json(); } catch { return ok("dados inválidos", 400); }
      if (env.LIVEPIX_CLIENT_ID && !iguais(b.clientId, env.LIVEPIX_CLIENT_ID)) return ok("cliente inválido", 403);
      // o LivePix só manda o id; o Action busca os detalhes direto na API
      if (b?.resource?.type === "message") ctx.waitUntil(dispararSite(env));
      return ok();
    }

    if (req.method === "GET" && url.pathname === "/eventos") {
      if (!env.SYNC_SECRET || !iguais(req.headers.get("authorization"), "Bearer " + String(env.SYNC_SECRET).trim())) return ok("não autorizado", 401);
      const eventos = [];
      let cursor;
      do {
        const pg = await env.APOIOS.list({ prefix: "kofi:", cursor });
        for (const k of pg.keys) if (k.metadata) eventos.push(k.metadata);
        cursor = pg.list_complete ? undefined : pg.cursor;
      } while (cursor);
      return json({ eventos });
    }

    return ok("DeSanta Bounty • webhook ativo");
  }
};
