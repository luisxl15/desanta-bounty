(() => {
  const D = window.DESANTA;
  const A = window.DESANTA_APOIOS || { atualizado: null, apoios: [] };
  const $ = (s) => document.querySelector(s);

  // ?demo mostra os números da arte de referência (só para conferir o visual).
  const DEMO = new URLSearchParams(location.search).has("demo") ? {
    projetos: 5, total: 870, apoiadores: 48,
    porTag: { "#GOW12": [300, 24], "#GOLDENABYSS": [196, 16], "#HOMECOURT": [105, 9] },
    feed: [
      { nome: "Pedro", valor: 20, tag: "#GOLDENABYSS", mensagem: "Tomara que rode liso!" },
      { nome: "Lucas M.", valor: 30, tag: "#GOW12", mensagem: "Zerei de novo graças ao port!" },
      { nome: "Anônimo", valor: 15, tag: "#HOMECOURT" },
      { nome: "Guilherme", valor: 25, tag: "#GOLDENABYSS" },
      { nome: "Felipe S.", valor: 10, tag: "#HOMECOURT" }
    ]
  } : null;

  const { esc, brl, anon, contar, cardHTML, somaProjeto, animarBarras, T } = window.DSB;

  const linkLP = "https://livepix.gg/" + encodeURIComponent(D.livepix);
  const linkKF = "https://ko-fi.com/" + encodeURIComponent(D.kofi);
  document.querySelectorAll(".lnk-repo").forEach((a) => (a.href = D.github));
  $("#lpBtn").href = linkLP;

  // ---------- números ----------
  const apoios = window.DSB.apoiosValidos(D, A);
  const doProjeto = (tag) => apoios.filter((a) => T(a.tag) === T(tag));
  const total = DEMO ? DEMO.total : apoios.reduce((s, a) => s + (+a.valor || 0), 0);
  $("#sProj").textContent = DEMO ? DEMO.projetos : (D.projetosAtivos ?? D.projetos.length);
  $("#sTotal").textContent = brl(total);
  $("#sApo").textContent = DEMO ? DEMO.apoiadores : contar(apoios);

  // tags no passo 3, na ordem da referência (alfabética)
  const tags = D.projetos.map((p) => p.tag).sort();
  $("#howTags").textContent = "Use a tag correspondente (" + tags.join(", ") + ")";

  // ---------- cartões ----------
  $("#cards").innerHTML = D.projetos.map((p) => {
    const [v, n] = DEMO && DEMO.porTag[T(p.tag)] ? DEMO.porTag[T(p.tag)] : somaProjeto(apoios, p.tag);
    return cardHTML(p, v, n, D.botaoKofi);
  }).join("");
  animarBarras();

  // ---------- últimos apoios ----------
  const recentes = [...apoios].sort((a, b) => String(b.data || "").localeCompare(String(a.data || "")));
  const linha = (a) => `<div><b>${esc(anon(a.nome) ? "Anônimo" : a.nome)}</b> — ${brl(+a.valor || 0)} → ${esc(a.tag || "Geral")}${a.mensagem ? ` • "${esc(a.mensagem)}"` : ""}</div>`;
  const feed = DEMO ? DEMO.feed : recentes.slice(0, 5);
  $("#feed").innerHTML = feed.length ? feed.map(linha).join("") : `<div class="empty">Nenhum apoio ainda. Seja o primeiro!</div>`;

  // ---------- transparência ----------
  const dataBR = (s) => { const d = new Date(s); return isNaN(d) ? esc(s || "") : d.toLocaleDateString("pt-BR"); };
  function abrirTodos() {
    const origem = (f) => apoios.filter((a) => a.fonte === f).reduce((s, a) => s + (+a.valor || 0), 0);
    $("#mSync").textContent = A.atualizado
      ? "Última atualização dos apoios (LivePix e Ko-fi): " + new Date(A.atualizado).toLocaleString("pt-BR")
      : "Nenhum apoio registrado ainda.";
    $("#mSum").innerHTML =
      D.projetos.map((p) => {
        const v = doProjeto(p.tag).reduce((s, a) => s + (+a.valor || 0), 0);
        return `<div><b>${brl(v)} / ${brl(p.meta)}</b><span>${esc(p.titulo)} (${esc(p.tag)})</span></div>`;
      }).join("") +
      `<div><b>${brl(origem("livepix"))}</b><span>via LivePix</span></div>` +
      `<div><b>${brl(origem("kofi"))}</b><span>via Ko-fi</span></div>`;
    $("#mRows").innerHTML = recentes.length ? recentes.map((a) => `<tr>
        <td>${dataBR(a.data)}</td><td>${esc(anon(a.nome) ? "Anônimo" : a.nome)}</td><td>${esc(a.tag || "Geral")}</td>
        <td>${a.fonte === "kofi" ? "Ko-fi" : a.fonte === "manual" ? "Manual" : "LivePix"}</td>
        <td class="msg">${esc(a.mensagem || "")}</td>
        <td class="r">${brl(+a.valor || 0)}${a.moeda && a.moeda !== "BRL" ? `<br><small style="color:#8f9ab0">${esc(a.original)} ${esc(a.moeda)}</small>` : ""}</td>
      </tr>`).join("") : `<tr><td colspan="6" class="empty">Nenhum apoio registrado ainda.</td></tr>`;
    $("#modal").hidden = false;
  }
  const fechar = () => ($("#modal").hidden = true);

  // ---------- interações ----------
  const toast = (m) => {
    const t = $("#toast"); t.textContent = m; t.classList.add("on");
    clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove("on"), 2600);
  };
  async function copiar(txt) {
    try { await navigator.clipboard.writeText(txt); return true; } catch {
      const ta = Object.assign(document.createElement("textarea"), { value: txt });
      document.body.append(ta); ta.select();
      const ok = document.execCommand("copy"); ta.remove(); return ok;
    }
  }
  document.addEventListener("click", async (e) => {
    const acao = e.target.closest("[data-acao]");
    if (acao) {
      const a = acao.dataset.acao;
      if (a === "todos") { e.preventDefault(); abrirTodos(); }
      if (a === "fechar") fechar();
      if (a === "como") { e.preventDefault(); const b = $("#como"); b.scrollIntoView({ behavior: "smooth", block: "center" }); b.classList.add("flash"); setTimeout(() => b.classList.remove("flash"), 1400); }
      return;
    }
    if (e.target === $("#modal")) return fechar();
    const b = e.target.closest("[data-tag]");
    if (!b) return;
    const tag = b.dataset.tag;
    if (!b.dataset.go) { await copiar(tag); return toast("Tag " + tag + " copiada!"); }
    // abre já no clique (evita bloqueio de pop-up) e copia a tag p/ colar na mensagem
    window.open(b.dataset.go === "kf" ? linkKF : linkLP, "_blank", "noopener");
    await copiar(tag);
    toast("Tag " + tag + " copiada — cole na mensagem do apoio");
  });
  document.addEventListener("keydown", (e) => e.key === "Escape" && fechar());
})();
