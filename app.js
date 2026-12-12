(() => {
  const DSB = window.DSB;
  const D = DSB.normalizar(window.DESANTA);
  const A = window.DESANTA_APOIOS || { atualizado: null, apoios: [] };
  const $ = (s) => document.querySelector(s);
  const { t, esc, brl, pctTxt, anon, contar, cardHTML, soma, animarBarras, T } = DSB;

  // ?demo mostra os números da arte de referência (só para conferir o visual).
  const DEMO = new URLSearchParams(location.search).has("demo") ? {
    projetos: 5, total: 870, apoiadores: 48,
    feed: [
      { nome: "Pedro", valor: 20, tag: "#GOLDENABYSS", mensagem: "Tomara que rode liso!" },
      { nome: "Lucas M.", valor: 30, tag: "#GOW12", mensagem: "Zerei de novo graças ao port!" },
      { nome: "Anônimo", valor: 15, tag: "#HOMECOURT" },
      { nome: "Guilherme", valor: 25, tag: "#GOLDENABYSS" },
      { nome: "Felipe S.", valor: 10, tag: "#HOMECOURT" }
    ]
  } : null;

  // ---------- textos no idioma do sistema ----------
  document.documentElement.lang = t("htmlLang");
  document.querySelectorAll("[data-i18n]").forEach((el) => (el.textContent = t(el.dataset.i18n)));
  document.querySelectorAll("[data-i18n-html]").forEach((el) => (el.innerHTML = t(el.dataset.i18nHtml)));
  document.querySelectorAll("[data-i18n-label]").forEach((el) => el.setAttribute("aria-label", t(el.dataset.i18nLabel)));
  document.querySelector('meta[name="description"]')?.setAttribute("content", t("desc"));

  const linkLP = "https://livepix.gg/" + encodeURIComponent(D.livepix);
  const linkKF = "https://ko-fi.com/" + encodeURIComponent(D.kofi);
  document.querySelectorAll(".lnk-repo").forEach((a) => (a.href = D.github));
  document.querySelectorAll(".lnk-yt").forEach((a) => (D.youtube ? (a.href = D.youtube) : a.remove()));

  // ---------- números ----------
  const apoios = DSB.apoiosValidos(D, A);
  const total = DEMO ? DEMO.total : soma(apoios);
  const pessoas = DEMO ? DEMO.apoiadores : contar(apoios);
  $("#sProj").textContent = DEMO ? DEMO.projetos : (D.projetosAtivos ?? D.projetos.length);
  $("#sTotal").textContent = brl(total);
  $("#sApo").textContent = pessoas;

  // meta única do bounty
  const meta = +D.meta || 0;
  const pct = meta > 0 ? Math.min(100, (total / meta) * 100) : 0;
  $("#mTotal").textContent = brl(total);
  $("#mDe").textContent = meta > 0 ? t("metaDe", brl(meta)) : "";
  $("#mBar").dataset.w = pct > 0 ? Math.max(pct, 2) : 0;
  $("#mProg").textContent = meta > 0 && total >= meta ? t("metaOk") : t(pessoas === 1 ? "metaProg1" : "metaProg", pctTxt(pct), pessoas);

  // tags no passo 3 (ordem alfabética, como na referência)
  const tags = D.projetos.map((p) => p.tag).sort();
  $("#howTags").textContent = t("como3", tags.join(", "));

  // ---------- cartões ----------
  $("#cards").innerHTML = D.projetos.map((p) => cardHTML(p)).join("");
  document.querySelectorAll("#cards .card").forEach((c, i) => c.style.setProperty("--i", i));
  animarBarras();

  // ---------- últimos apoios ----------
  const nome = (a) => (anon(a.nome) ? t("anon") : a.nome);
  const recentes = [...apoios].sort((a, b) => String(b.data || "").localeCompare(String(a.data || "")));
  const inicial = (a) => esc((nome(a).trim()[0] || "?").toUpperCase());
  const linha = (a) => `<div><i class="av">${inicial(a)}</i><span><b>${esc(nome(a))}</b> — ${brl(+a.valor || 0)} → ${esc(a.tag || t("geral"))}${a.mensagem ? ` • "${esc(a.mensagem)}"` : ""}</span></div>`;
  const feed = DEMO ? DEMO.feed : recentes.slice(0, 5);
  $("#feed").innerHTML = feed.length ? feed.map(linha).join("") : `<div class="empty">${esc(t("feedVazio"))}</div>`;

  // ---------- transparência ----------
  const data = (s) => { const d = new Date(s); return isNaN(d) ? esc(s || "") : d.toLocaleDateString(DSB.locale()); };
  const origem = (f) => soma(apoios.filter((a) => a.fonte === f));
  function abrirTodos() {
    $("#mSync").textContent = A.atualizado ? t("mSync", new Date(A.atualizado).toLocaleString(DSB.locale())) : t("mNada");
    $("#mSum").innerHTML =
      `<div><b>${brl(soma(apoios))} / ${brl(meta)}</b><span>${esc(t("metaTit"))}</span></div>` +
      D.projetos.map((p) => `<div><b>${brl(soma(apoios.filter((a) => T(a.tag) === T(p.tag))))}</b><span>${esc(p.titulo)} (${esc(p.tag)})</span></div>`).join("") +
      `<div><b>${brl(origem("livepix"))}</b><span>${esc(t("via", "LivePix"))}</span></div>` +
      `<div><b>${brl(origem("kofi"))}</b><span>${esc(t("via", "Ko-fi"))}</span></div>`;
    $("#mRows").innerHTML = recentes.length ? recentes.map((a) => `<tr>
        <td>${data(a.data)}</td><td>${esc(nome(a))}</td><td>${esc(a.tag || t("geral"))}</td>
        <td>${a.fonte === "kofi" ? "Ko-fi" : a.fonte === "manual" ? esc(t("manual")) : "LivePix"}</td>
        <td class="msg">${esc(a.mensagem || "")}</td>
        <td class="r">${brl(+a.valor || 0)}${a.moeda && a.moeda !== "BRL" ? `<br><small style="color:#8f9ab0">${esc(a.original)} ${esc(a.moeda)}</small>` : ""}</td>
      </tr>`).join("") : `<tr><td colspan="6" class="empty">${esc(t("mNada"))}</td></tr>`;
    $("#modal").hidden = false;
  }
  const fechar = () => ($("#modal").hidden = true);

  // ---------- interações ----------
  const toast = (m) => {
    const el = $("#toast"); el.textContent = m; el.classList.add("on");
    clearTimeout(toast.t); toast.t = setTimeout(() => el.classList.remove("on"), 2600);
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
    const b = e.target.closest("[data-go],[data-tag]");
    if (!b) return;
    const tag = b.dataset.tag;
    if (!b.dataset.go) { await copiar(tag); return toast(t("copiada", tag)); }
    // abre já no clique (evita bloqueio de pop-up); com tag, copia p/ colar na mensagem
    window.open(b.dataset.go === "kf" ? linkKF : linkLP, "_blank", "noopener");
    if (tag) { await copiar(tag); toast(t("copiadaCole", tag)); }
  });
  document.addEventListener("keydown", (e) => e.key === "Escape" && fechar());
})();
