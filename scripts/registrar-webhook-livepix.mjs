// Registra a URL do Worker como webhook no LivePix (só precisa rodar uma vez).
// Uso (PowerShell):
//   $env:LIVEPIX_CLIENT_ID="..."; $env:LIVEPIX_CLIENT_SECRET="..."
//   node scripts/registrar-webhook-livepix.mjs https://desanta-bounty-webhook.SEU.workers.dev/livepix
const [url] = process.argv.slice(2);
const id = process.env.LIVEPIX_CLIENT_ID, segredo = process.env.LIVEPIX_CLIENT_SECRET;
if (!url || !id || !segredo) {
  console.error("Uso: defina LIVEPIX_CLIENT_ID e LIVEPIX_CLIENT_SECRET e passe a URL do Worker terminando em /livepix");
  process.exit(1);
}

const tk = await fetch("https://oauth.livepix.gg/oauth2/token", {
  method: "POST",
  headers: { "content-type": "application/x-www-form-urlencoded" },
  body: new URLSearchParams({ grant_type: "client_credentials", client_id: id, client_secret: segredo, scope: "webhooks" })
});
if (!tk.ok) { console.error("token:", tk.status, await tk.text()); process.exit(1); }
const { access_token } = await tk.json();
const h = { authorization: "Bearer " + access_token, "content-type": "application/json" };

const lista = await (await fetch("https://api.livepix.gg/v2/webhooks", { headers: h })).json();
if ((lista.data || []).some((w) => w.url === url)) {
  console.log("Esse webhook já está registrado.");
  process.exit(0);
}
const r = await fetch("https://api.livepix.gg/v2/webhooks", { method: "POST", headers: h, body: JSON.stringify({ url }) });
console.log(r.ok ? "Webhook registrado:" : "Falhou:", r.status, await r.text());
