(() => {
  const DSB = window.DSB;
  const D = DSB.normalizar(window.DESANTA);
  const A = window.DESANTA_APOIOS || { atualizado: null, apoios: [] };
  const $ = (s) => document.querySelector(s);
  const { t, tr, esc, num, brl, pctTxt, anon, contar, cardHTML, ghRepo, soma, animarBarras, T } = DSB;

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

  // ---------- topo ----------
  const lancados = D.projetos.filter((p) => p.status === "completo").length;
  $("#sLanc").textContent = lancados;
  $("#sDev").textContent = D.projetos.length - lancados;

  // ---------- cartões ----------
  $("#cards").innerHTML = D.projetos.map((p) => cardHTML(p, D)).join("");
  document.querySelectorAll("#cards .card").forEach((c, i) => c.style.setProperty("--i", i));

  // ---------- galeria de destaques (desliza para o lado) ----------
  const telas = D.projetos.filter((p) => p.imagem);
  const trilho = $("#trilho"), pontos = $("#pontos"), play = $("#play");
  if (telas.length) {
    const frase = (p) => t(p.status === "completo" ? "galC" : p.status === "jogavel" ? "galJ" : "galA");
    trilho.innerHTML = telas.map((p, i) => `<figure class="gtile" style="--c:${esc(p.cor || "#2997ff")}">
        <img src="${esc(p.imagem)}" alt="${esc(p.titulo)}"${i ? ' loading="lazy"' : ""}>
        <figcaption><b>${esc(p.titulo)}.</b> ${esc(frase(p))}</figcaption></figure>`).join("");
    pontos.innerHTML = telas.map((p, i) => `<button type="button" data-tela="${i}" aria-label="${esc(p.titulo)}"><i></i></button>`).join("");
    const tiles = [...trilho.children];
    let atual = 0, tocando = !matchMedia("(prefers-reduced-motion: reduce)").matches, timer = 0;
    const marcar = (i) => {
      atual = i;
      pontos.querySelectorAll("button").forEach((b, k) => b.classList.toggle("on", k === i));
      tiles.forEach((tl, k) => tl.classList.toggle("on", k === i));
    };
    const ir = (i) => {
      const tl = tiles[(i + tiles.length) % tiles.length];
      trilho.scrollTo({ left: tl.offsetLeft - (trilho.clientWidth - tl.clientWidth) / 2, behavior: "smooth" });
    };
    const agendar = () => { clearTimeout(timer); if (tocando) timer = setTimeout(() => ir(atual + 1), 5000); };
    // qual tela está no centro
    trilho.addEventListener("scroll", () => {
      const meio = trilho.scrollLeft + trilho.clientWidth / 2;
      let melhor = 0, dist = Infinity;
      tiles.forEach((tl, k) => { const d = Math.abs(tl.offsetLeft + tl.clientWidth / 2 - meio); if (d < dist) { dist = d; melhor = k; } });
      if (melhor !== atual) marcar(melhor);
      agendar();
    }, { passive: true });
    pontos.addEventListener("click", (e) => { const b = e.target.closest("[data-tela]"); if (b) ir(+b.dataset.tela); });
    tiles.forEach((tl, k) => tl.addEventListener("click", () => k !== atual && ir(k)));
    const rotulo = () => { play.classList.toggle("parado", !tocando); play.setAttribute("aria-label", t(tocando ? "pausar" : "continuar")); };
    play.addEventListener("click", () => { tocando = !tocando; rotulo(); agendar(); });
    // só anda sozinha enquanto está na tela
    new IntersectionObserver(([en]) => { if (en.isIntersecting) agendar(); else clearTimeout(timer); }, { threshold: 0.4 }).observe(trilho);
    marcar(0); rotulo();
  } else $("#destaques").remove();

  // ---------- seções surgem ao rolar ----------
  if ("IntersectionObserver" in window && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const alvos = document.querySelectorAll(".gal-h, .gal-trilho, .sec-h, .intro, .stats, .card, .feat, .aviso, .box, .faq");
    const io = new IntersectionObserver((ents) => ents.forEach((en) => {
      if (!en.isIntersecting) return;
      const el = en.target; el.classList.add("vis"); io.unobserve(el);
      setTimeout(() => { el.classList.remove("rv", "vis"); el.style.transitionDelay = ""; }, 1600);
    }), { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    alvos.forEach((el) => {
      const r = el.getBoundingClientRect();
      if (r.top < innerHeight) return;            // o que já está na tela não some
      el.classList.add("rv");
      const irmaos = [...el.parentElement.children].filter((x) => x.matches(".card, .feat, .box"));
      if (irmaos.length > 1) el.style.transitionDelay = (irmaos.indexOf(el) % 3) * 0.12 + "s";
      io.observe(el);
    });
  }

  // versão e downloads direto das releases do GitHub (guardados por 30 min)
  async function releases(repo) {
    const chave = "dsb_rel2_" + repo;
    try {
      const c = JSON.parse(sessionStorage.getItem(chave) || "null");
      if (c && Date.now() - c.em < 30 * 60e3) return c;
    } catch {}
    const r = await fetch(`https://api.github.com/repos/${repo}/releases?per_page=100`, { headers: { Accept: "application/vnd.github+json" } });
    if (!r.ok) throw new Error(r.status);
    const lista = (await r.json()).filter((x) => !x.draft);
    const ultima = lista.find((x) => !x.prerelease) || lista[0];
    const info = {
      em: Date.now(),
      versao: ultima ? ultima.tag_name : "",
      // só os APKs: os pacotes de dados baixados pelo instalador não contam
      downloads: lista.reduce((s, x) => s + x.assets.filter((b) => /\.apk$/i.test(b.name)).reduce((a, b) => a + (b.download_count || 0), 0), 0)
    };
    try { sessionStorage.setItem(chave, JSON.stringify(info)); } catch {}
    return info;
  }
  const repos = [...new Set(D.projetos.map((p) => ghRepo(p.repo)).filter(Boolean))];
  Promise.allSettled(repos.map(releases)).then((res) => {
    let total = 0, algum = false;
    res.forEach((r, i) => {
      if (r.status !== "fulfilled") return;
      algum = true; total += r.value.downloads;
      document.querySelectorAll(`[data-ver="${repos[i]}"]`).forEach((el) => { el.textContent = r.value.versao; el.classList.add("on"); });
      document.querySelectorAll(`[data-dl="${repos[i]}"]`).forEach((el) => {
        if (r.value.downloads) { el.innerHTML = DSB.ICO.down + esc(t("downloads", num(r.value.downloads))); el.classList.add("on"); }
      });
    });
    const compacto = new Intl.NumberFormat(DSB.locale(), { notation: "compact", maximumFractionDigits: 0 });
    $("#sDown").textContent = algum ? compacto.format(total) + (total >= 1000 ? "+" : "") : "—";
  });

  // ---------- apoio (opcional) ----------
  const apoios = DSB.apoiosValidos(D, A);
  const total = soma(apoios);
  const pessoas = contar(apoios);
  const meta = +D.meta || 0;
  const pct = meta > 0 ? Math.min(100, (total / meta) * 100) : 0;
  $("#mTotal").textContent = brl(total);
  $("#mDe").textContent = meta > 0 ? t("metaDe", brl(meta)) : "";
  $("#mBar").dataset.w = pct > 0 ? Math.max(pct, 2) : 0;
  $("#mProg").textContent = meta > 0 && total >= meta ? t("metaOk") : t(pessoas === 1 ? "metaProg1" : "metaProg", pctTxt(pct), pessoas);
  const tags = D.projetos.filter((p) => p.tag).map((p) => `<button class="tg" type="button" data-tag="${esc(p.tag)}" title="${esc(p.titulo)}">${esc(p.tag)}</button>`);
  $("#dicaTag").innerHTML = esc(t("dicaTag", "{0}")).replace("{0}", tags.join(" "));
  animarBarras();

  const nome = (a) => (anon(a.nome) ? t("anon") : a.nome);
  const recentes = [...apoios].sort((a, b) => String(b.data || "").localeCompare(String(a.data || "")));
  const inicial = (a) => esc((nome(a).trim()[0] || "?").toUpperCase());
  const linha = (a) => `<div><i class="av">${inicial(a)}</i><span><b>${esc(nome(a))}</b> — ${brl(+a.valor || 0)} → ${esc(a.tag || t("geral"))}${a.mensagem ? ` • "${esc(a.mensagem)}"` : ""}</span></div>`;
  $("#feed").innerHTML = recentes.length ? recentes.slice(0, 6).map(linha).join("") : `<div class="empty">${esc(t("feedVazio"))}</div>`;

  // ---------- perguntas ----------
  $("#faqLista").innerHTML = t("faq").map(([q, r], i) =>
    `<details class="glass"${i === 0 ? " open" : ""}><summary>${esc(q)}</summary><p>${esc(r)}</p></details>`).join("");

  // ---------- transparência ----------
  const data = (s) => { const d = new Date(s); return isNaN(d) ? esc(s || "") : d.toLocaleDateString(DSB.locale()); };
  const origem = (f) => soma(apoios.filter((a) => a.fonte === f));
  function abrirTodos() {
    $("#mSync").textContent = A.atualizado ? t("mSync", new Date(A.atualizado).toLocaleString(DSB.locale())) : t("mNada");
    $("#mSum").innerHTML =
      `<div><b>${brl(total)} / ${brl(meta)}</b><span>${esc(t("metaTit"))}</span></div>` +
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
      if (acao.dataset.acao === "todos") { e.preventDefault(); abrirTodos(); }
      if (acao.dataset.acao === "fechar") fechar();
      return;
    }
    if (e.target === $("#modal")) return fechar();
    const b = e.target.closest("[data-go],[data-tag]");
    if (!b) return;
    const tag = b.dataset.tag;
    if (!b.dataset.go) { await copiar(tag); return toast(t("copiada", tag)); }
    window.open(b.dataset.go === "kf" ? linkKF : linkLP, "_blank", "noopener");
  });
  document.addEventListener("keydown", (e) => e.key === "Escape" && fechar());
})();
