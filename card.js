// Desenho do cartão de projeto: usado pelo site e pela prévia do painel.
window.DSB = (() => {
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const r2 = (v) => Math.round(v * 100) / 100;
  const brl = (v) => "R$ " + (Number.isInteger(r2(v))
    ? r2(v).toLocaleString("pt-BR")
    : r2(v).toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 }));
  const pctTxt = (p) => (p >= 100 ? "100" : p.toFixed(1));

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
  const STATUS_NOME = { completo: "Completo", jogavel: "Em andamento / jogável", andamento: "Em andamento" };

  // p = projeto; v = valor arrecadado; n = apoiadores
  function cardHTML(p, v = 0, n = 0, botaoKofi = false) {
    const meta = +p.meta || 0;
    const pct = meta > 0 ? Math.min(100, (v / meta) * 100) : 0;
    const marcos = (p.marcos || []).filter((m) => m && m[0] !== "" && m[0] != null);
    const link = (inner, cls = "") => p.repo ? `<a ${cls} href="${esc(p.repo)}" target="_blank" rel="noopener">${inner}</a>` : inner;
    return `<article class="card glass ${esc(p.id)}" style="--c:${esc(p.cor || "#4d78f0")}">
      <div class="shot">
        <div class="ph">${esc(p.titulo)}</div>
        ${p.repo ? `<a class="shot-link" href="${esc(p.repo)}" target="_blank" rel="noopener" aria-label="Repositório de ${esc(p.titulo)}">` : ""}${p.imagem ? `<img src="${esc(p.imagem)}" alt="${esc(p.titulo)}" loading="lazy" onerror="this.remove()">` : ""}${p.repo ? "</a>" : ""}
        <span class="st ${esc(p.status)}">${STATUS[p.status] || STATUS.andamento}</span>
      </div>
      <span class="chip">${esc(p.tipo)}</span>
      <h3>${link(esc(p.titulo))}</h3>
      <p>${esc(p.descricao)}</p>
      <div class="tagrow">
        <span class="tag">${ICO.tag}Tag no LivePix: ${esc(p.tag)}</span>
        <button class="copy" type="button" title="Copiar tag" aria-label="Copiar tag ${esc(p.tag)}" data-tag="${esc(p.tag)}">${ICO.copy}</button>
      </div>
      <div class="bar"><i data-w="${pct}"></i></div>
      <div class="prog">${brl(v)} de ${brl(meta)} (${pctTxt(pct)}%) <span>• ${n} apoiadores</span></div>
      <ul class="ms">${marcos.map(([m, t]) => `<li class="${v >= m ? "ok" : ""}"><span><b>${brl(+m)}:</b> ${esc(t)}</span></li>`).join("")}</ul>
      <div class="cta">
        <button class="btn" type="button" data-go="lp" data-tag="${esc(p.tag)}">${ICO.livepix}Apoiar via LivePix (${esc(p.tag)})</button>
        ${botaoKofi ? `<button class="btn" type="button" data-go="kf" data-tag="${esc(p.tag)}">${ICO.kofi}Apoiar via Ko-fi (${esc(p.tag)})</button>` : ""}
      </div>
    </article>`;
  }

  const anon = (n) => !n || /^an[oô]nimo$/i.test(String(n).trim());
  function contar(lista) {
    const nomes = new Set(); let anonimos = 0;
    lista.forEach((a) => (anon(a.nome) ? anonimos++ : nomes.add(String(a.nome).trim().toLowerCase())));
    return nomes.size + anonimos;
  }
  // apoios válidos (respeita a data de início)
  function apoiosValidos(D, A) {
    const ini = D.inicio ? Date.parse(D.inicio) : 0;
    return ((A && A.apoios) || []).filter((a) => a.fonte === "manual" || !ini || Date.parse(a.data) >= ini);
  }
  const T = (t) => String(t || "").toUpperCase();
  function somaProjeto(apoios, tag) {
    const lista = apoios.filter((a) => T(a.tag) === T(tag));
    return [lista.reduce((s, a) => s + (+a.valor || 0), 0), contar(lista)];
  }
  function animarBarras(raiz = document) {
    requestAnimationFrame(() => setTimeout(() =>
      raiz.querySelectorAll(".bar i").forEach((i) => (i.style.width = i.dataset.w + "%")), 60));
  }

  return { esc, brl, pctTxt, ICO, STATUS, STATUS_NOME, cardHTML, anon, contar, apoiosValidos, somaProjeto, animarBarras, T };
})();
