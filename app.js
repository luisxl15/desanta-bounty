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

  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const r2 = (v) => Math.round(v * 100) / 100;
  const brl = (v) => "R$ " + (Number.isInteger(r2(v))
    ? r2(v).toLocaleString("pt-BR")
    : r2(v).toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 }));
  const pctTxt = (p) => (p >= 100 ? "100" : p.toFixed(1));
  const anon = (n) => !n || /^an[oô]nimo$/i.test(String(n).trim());
  const contar = (lista) => {
    const nomes = new Set(); let anonimos = 0;
    lista.forEach((a) => (anon(a.nome) ? anonimos++ : nomes.add(String(a.nome).trim().toLowerCase())));
    return nomes.size + anonimos;
  };
  const T = (t) => String(t || "").toUpperCase();

  const linkLP = "https://livepix.gg/" + encodeURIComponent(D.livepix);
  const linkKF = "https://ko-fi.com/" + encodeURIComponent(D.kofi);
  document.querySelectorAll(".lnk-repo").forEach((a) => (a.href = D.github));
  $("#lpBtn").href = linkLP;

  // ---------- números ----------
  const INICIO = D.inicio ? Date.parse(D.inicio) : 0;
  const apoios = (A.apoios || []).filter((a) => a.fonte === "manual" || !INICIO || Date.parse(a.data) >= INICIO);
  const doProjeto = (tag) => apoios.filter((a) => T(a.tag) === T(tag));
  const total = DEMO ? DEMO.total : apoios.reduce((s, a) => s + (+a.valor || 0), 0);
  $("#sProj").textContent = DEMO ? DEMO.projetos : (D.projetosAtivos ?? D.projetos.length);
  $("#sTotal").textContent = brl(total);
  $("#sApo").textContent = DEMO ? DEMO.apoiadores : contar(apoios);

  // tags no passo 3, na ordem da referência (alfabética)
  const tags = D.projetos.map((p) => p.tag).sort();
  $("#howTags").textContent = "Use a tag correspondente (" + tags.join(", ") + ")";

  // ---------- ícones ----------
  const ICO = {
    check: '<svg viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M2.5 6.3l2.3 2.2 4.7-5"/></svg>',
    tag: '<svg viewBox="0 0 16 16" fill="currentColor"><path d="M1.5 2.5A1 1 0 0 1 2.5 1.5h4.6a1 1 0 0 1 .7.3l6.6 6.6a1 1 0 0 1 0 1.4l-4.6 4.6a1 1 0 0 1-1.4 0L1.8 7.8a1 1 0 0 1-.3-.7zM5 6.2a1.2 1.2 0 1 0 0-2.4 1.2 1.2 0 0 0 0 2.4z"/></svg>',
    copy: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.3"><rect x="5" y="5" width="9" height="9" rx="1.6"/><path d="M11 5V3.6A1.6 1.6 0 0 0 9.4 2H3.6A1.6 1.6 0 0 0 2 3.6v5.8A1.6 1.6 0 0 0 3.6 11H5"/></svg>',
    livepix: '<svg viewBox="0 0 16 16"><g fill="#3cd3bf"><rect x="5.6" y="0.9" width="4.8" height="4.8" rx="1.1" transform="rotate(45 8 3.3)"/><rect x="5.6" y="10.3" width="4.8" height="4.8" rx="1.1" transform="rotate(45 8 12.7)"/><rect x="0.9" y="5.6" width="4.8" height="4.8" rx="1.1" transform="rotate(45 3.3 8)"/><rect x="10.3" y="5.6" width="4.8" height="4.8" rx="1.1" transform="rotate(45 12.7 8)"/></g></svg>',
    kofi: '<svg viewBox="0 0 16 16"><path fill="#ff6b6b" d="M2 4h9.2a2.8 2.8 0 0 1 0 5.6h-.5A4.2 4.2 0 0 1 6.6 13H5.2A3.2 3.2 0 0 1 2 9.8zm9 1.6v2.4h.2a1.2 1.2 0 0 0 0-2.4z"/></svg>'
  };
  const STATUS = {
    completo: ICO.check + "COMPLETO",
    jogavel: "<i></i>EM ANDAMENTO / JOGÁVEL",
    andamento: "<i></i>EM ANDAMENTO"
  };

  // ---------- cartões ----------
  $("#cards").innerHTML = D.projetos.map((p) => {
    const lista = doProjeto(p.tag);
    const [v, n] = DEMO && DEMO.porTag[T(p.tag)]
      ? DEMO.porTag[T(p.tag)]
      : [lista.reduce((s, a) => s + (+a.valor || 0), 0), contar(lista)];
    const pct = Math.min(100, (v / p.meta) * 100);
    return `<article class="card glass ${esc(p.id)}">
      <div class="shot">
        <div class="ph">${esc(p.titulo)}</div>
        ${p.repo ? `<a class="shot-link" href="${esc(p.repo)}" target="_blank" rel="noopener" aria-label="Repositório de ${esc(p.titulo)}">` : ""}<img src="${esc(p.imagem)}" alt="${esc(p.titulo)}" loading="lazy" onerror="this.remove()">${p.repo ? "</a>" : ""}
        <span class="st ${esc(p.status)}">${STATUS[p.status] || STATUS.andamento}</span>
      </div>
      <span class="chip">${esc(p.tipo)}</span>
      <h3>${p.repo ? `<a href="${esc(p.repo)}" target="_blank" rel="noopener">${esc(p.titulo)}</a>` : esc(p.titulo)}</h3>
      <p>${esc(p.descricao)}</p>
      <div class="tagrow">
        <span class="tag">${ICO.tag}Tag no LivePix: ${esc(p.tag)}</span>
        <button class="copy" type="button" title="Copiar tag" aria-label="Copiar tag ${esc(p.tag)}" data-tag="${esc(p.tag)}">${ICO.copy}</button>
      </div>
      <div class="bar"><i data-w="${pct}"></i></div>
      <div class="prog">${brl(v)} de ${brl(p.meta)} (${pctTxt(pct)}%) <span>• ${n} apoiadores</span></div>
      <ul class="ms">${p.marcos.map(([m, t]) => `<li class="${v >= m ? "ok" : ""}"><span><b>${brl(m)}:</b> ${esc(t)}</span></li>`).join("")}</ul>
      <div class="cta">
        <button class="btn" type="button" data-go="lp" data-tag="${esc(p.tag)}">${ICO.livepix}Apoiar via LivePix (${esc(p.tag)})</button>
        ${D.botaoKofi ? `<button class="btn" type="button" data-go="kf" data-tag="${esc(p.tag)}">${ICO.kofi}Apoiar via Ko-fi (${esc(p.tag)})</button>` : ""}
      </div>
    </article>`;
  }).join("");
  requestAnimationFrame(() => setTimeout(() =>
    document.querySelectorAll(".bar i").forEach((i) => (i.style.width = i.dataset.w + "%")), 60));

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
