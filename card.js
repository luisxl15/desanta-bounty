// Textos, idioma e desenho do cartão de projeto: usado pelo site e pela prévia do painel.
window.DSB = (() => {
  // ---------- idioma (o do sistema; ?lang=en|es|pt força um) ----------
  const LINGUAS = ["pt", "en", "es"];
  function detectar() {
    const pedidos = [new URLSearchParams(location.search).get("lang"), ...(navigator.languages || [navigator.language])];
    for (const l of pedidos) {
      const b = String(l || "").toLowerCase().slice(0, 2);
      if (LINGUAS.includes(b)) return b;
    }
    return "en";
  }
  let lang = detectar();
  const LOCALE = { pt: "pt-BR", en: "en-US", es: "es-ES" };

  const TXT = {
    pt: {
      htmlLang: "pt-BR",
      desc: "Financiamento comunitário de ports 100% nativos para Android ARM64.",
      marca: "Ports Nativos de Jogos para Android",
      navProj: "Projetos", navMeta: "Meta", navComo: "Como Funciona", navTransp: "Transparência", navRepo: "Repositório",
      pill: "DESANTA BOUNTY • ENGENHARIA DE PORTABILIDADE NATIVA",
      sub: "Financiamento comunitário de ports 100% nativos para Android ARM64. <br>Código aberto, otimização de baixo nível e apoio direto via LivePix e Ko-fi.",
      sProj: "Projetos Ativos", sTotal: "Arrecadados", sApo: "Apoiadores", sInst: "Instantâneo",
      metaTit: "Meta do Bounty", metaDe: "de {0}", metaProg: "{0}% da meta • {1} apoiadores", metaProg1: "{0}% da meta • 1 apoiador", metaOk: "Meta alcançada! Obrigado!",
      comoTit: "Como Apoiar", como1: "Escolha um projeto", como2: "Clique em \"Apoiar via LivePix\" ou \"Ko-fi\"",
      como3: "Use a tag correspondente ({0})", como4: "O Webhook atualiza o progresso instantaneamente",
      feedTit: "Últimos Apoios", feedVazio: "Nenhum apoio ainda. Seja o primeiro!", verTodos: "Ver todos os apoios",
      anon: "Anônimo", geral: "Geral",
      rodape: "DeSanta Bounty • Desenvolvido de forma independente • Código Aberto no GitHub • Transparência via LivePix e Ko-fi • Sem distribuição de arquivos proprietários.",
      mTit: "Transparência • Todos os apoios", mSync: "Última atualização dos apoios (LivePix e Ko-fi): {0}", mNada: "Nenhum apoio registrado ainda.",
      thData: "Data", thApo: "Apoiador", thProj: "Projeto", thOrig: "Origem", thMsg: "Mensagem", thValor: "Valor",
      via: "via {0}", manual: "Manual", fechar: "Fechar",
      copiada: "Tag {0} copiada!", copiadaCole: "Tag {0} copiada — cole na mensagem do apoio",
      tagMsg: "Tag na mensagem:", copiar: "Copiar tag", repoDe: "Repositório de {0}",
      ytProg: "Acompanhe o progresso no YouTube", apoiarLP: "Apoiar via LivePix", apoiarKF: "Apoiar via Ko-fi",
      stCompleto: "COMPLETO", stJogavel: "EM ANDAMENTO / JOGÁVEL", stAndamento: "EM ANDAMENTO",
      barCompleto: "COMPLETO", barJogavel: "JOGÁVEL • EM ANDAMENTO", barAndamento: "EM ANDAMENTO"
    },
    en: {
      htmlLang: "en",
      desc: "Community funding for 100% native Android ARM64 ports.",
      marca: "Native Game Ports for Android",
      navProj: "Projects", navMeta: "Goal", navComo: "How It Works", navTransp: "Transparency", navRepo: "Repository",
      pill: "DESANTA BOUNTY • NATIVE PORTING ENGINEERING",
      sub: "Community funding for 100% native Android ARM64 ports. <br>Open source, low-level optimization and direct support via LivePix and Ko-fi.",
      sProj: "Active Projects", sTotal: "Raised", sApo: "Supporters", sInst: "Instant",
      metaTit: "Bounty Goal", metaDe: "of {0}", metaProg: "{0}% of the goal • {1} supporters", metaProg1: "{0}% of the goal • 1 supporter", metaOk: "Goal reached! Thank you!",
      comoTit: "How to Support", como1: "Pick a project", como2: "Click \"Support via LivePix\" or \"Ko-fi\"",
      como3: "Use the matching tag ({0})", como4: "The webhook updates the progress instantly",
      feedTit: "Latest Support", feedVazio: "No support yet. Be the first!", verTodos: "See all support",
      anon: "Anonymous", geral: "General",
      rodape: "DeSanta Bounty • Independently developed • Open Source on GitHub • Transparency via LivePix and Ko-fi • No distribution of proprietary files.",
      mTit: "Transparency • All support", mSync: "Last support update (LivePix and Ko-fi): {0}", mNada: "No support recorded yet.",
      thData: "Date", thApo: "Supporter", thProj: "Project", thOrig: "Source", thMsg: "Message", thValor: "Amount",
      via: "via {0}", manual: "Manual", fechar: "Close",
      copiada: "Tag {0} copied!", copiadaCole: "Tag {0} copied — paste it into your support message",
      tagMsg: "Message tag:", copiar: "Copy tag", repoDe: "{0} repository",
      ytProg: "Follow the progress on YouTube", apoiarLP: "Support via LivePix", apoiarKF: "Support via Ko-fi",
      stCompleto: "COMPLETE", stJogavel: "IN PROGRESS / PLAYABLE", stAndamento: "IN PROGRESS",
      barCompleto: "COMPLETE", barJogavel: "PLAYABLE • IN PROGRESS", barAndamento: "IN PROGRESS"
    },
    es: {
      htmlLang: "es",
      desc: "Financiación comunitaria de ports 100% nativos para Android ARM64.",
      marca: "Ports Nativos de Juegos para Android",
      navProj: "Proyectos", navMeta: "Meta", navComo: "Cómo Funciona", navTransp: "Transparencia", navRepo: "Repositorio",
      pill: "DESANTA BOUNTY • INGENIERÍA DE PORTABILIDAD NATIVA",
      sub: "Financiación comunitaria de ports 100% nativos para Android ARM64. <br>Código abierto, optimización de bajo nivel y apoyo directo vía LivePix y Ko-fi.",
      sProj: "Proyectos Activos", sTotal: "Recaudado", sApo: "Colaboradores", sInst: "Instantáneo",
      metaTit: "Meta del Bounty", metaDe: "de {0}", metaProg: "{0}% de la meta • {1} colaboradores", metaProg1: "{0}% de la meta • 1 colaborador", metaOk: "¡Meta alcanzada! ¡Gracias!",
      comoTit: "Cómo Apoyar", como1: "Elige un proyecto", como2: "Haz clic en \"Apoyar vía LivePix\" o \"Ko-fi\"",
      como3: "Usa la etiqueta correspondiente ({0})", como4: "El webhook actualiza el progreso al instante",
      feedTit: "Últimos Apoyos", feedVazio: "Aún no hay apoyos. ¡Sé el primero!", verTodos: "Ver todos los apoyos",
      anon: "Anónimo", geral: "General",
      rodape: "DeSanta Bounty • Desarrollado de forma independiente • Código Abierto en GitHub • Transparencia vía LivePix y Ko-fi • Sin distribución de archivos propietarios.",
      mTit: "Transparencia • Todos los apoyos", mSync: "Última actualización de apoyos (LivePix y Ko-fi): {0}", mNada: "Aún no hay apoyos registrados.",
      thData: "Fecha", thApo: "Colaborador", thProj: "Proyecto", thOrig: "Origen", thMsg: "Mensaje", thValor: "Valor",
      via: "vía {0}", manual: "Manual", fechar: "Cerrar",
      copiada: "¡Etiqueta {0} copiada!", copiadaCole: "Etiqueta {0} copiada — pégala en el mensaje del apoyo",
      tagMsg: "Etiqueta en el mensaje:", copiar: "Copiar etiqueta", repoDe: "Repositorio de {0}",
      ytProg: "Sigue el progreso en YouTube", apoiarLP: "Apoyar vía LivePix", apoiarKF: "Apoyar vía Ko-fi",
      stCompleto: "COMPLETO", stJogavel: "EN DESARROLLO / JUGABLE", stAndamento: "EN DESARROLLO",
      barCompleto: "COMPLETO", barJogavel: "JUGABLE • EN DESARROLLO", barAndamento: "EN DESARROLLO"
    }
  };
  const t = (k, ...a) => a.reduce((s, v, i) => s.replace("{" + i + "}", v), TXT[lang][k] ?? TXT.pt[k] ?? k);
  // texto do projeto: string (só português) ou { pt, en, es }; o que faltar cai no português
  const tr = (v, l = lang) => (v && typeof v === "object" ? v[l] || v.pt || v.en || v.es || "" : v ?? "");

  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const r2 = (v) => Math.round(v * 100) / 100;
  const brl = (v) => "R$ " + (Number.isInteger(r2(v))
    ? r2(v).toLocaleString(LOCALE[lang])
    : r2(v).toLocaleString(LOCALE[lang], { minimumFractionDigits: 2, maximumFractionDigits: 2 }));
  const pctTxt = (p) => (p >= 100 ? "100" : p.toLocaleString(LOCALE[lang], { maximumFractionDigits: 1 }));

  const ICO = {
    check: '<svg viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M2.5 6.3l2.3 2.2 4.7-5"/></svg>',
    tag: '<svg viewBox="0 0 16 16" fill="currentColor"><path d="M1.5 2.5A1 1 0 0 1 2.5 1.5h4.6a1 1 0 0 1 .7.3l6.6 6.6a1 1 0 0 1 0 1.4l-4.6 4.6a1 1 0 0 1-1.4 0L1.8 7.8a1 1 0 0 1-.3-.7zM5 6.2a1.2 1.2 0 1 0 0-2.4 1.2 1.2 0 0 0 0 2.4z"/></svg>',
    copy: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.3"><rect x="5" y="5" width="9" height="9" rx="1.6"/><path d="M11 5V3.6A1.6 1.6 0 0 0 9.4 2H3.6A1.6 1.6 0 0 0 2 3.6v5.8A1.6 1.6 0 0 0 3.6 11H5"/></svg>',
    livepix: '<svg viewBox="0 0 16 16"><g fill="#3cd3bf"><rect x="5.6" y="0.9" width="4.8" height="4.8" rx="1.1" transform="rotate(45 8 3.3)"/><rect x="5.6" y="10.3" width="4.8" height="4.8" rx="1.1" transform="rotate(45 8 12.7)"/><rect x="0.9" y="5.6" width="4.8" height="4.8" rx="1.1" transform="rotate(45 3.3 8)"/><rect x="10.3" y="5.6" width="4.8" height="4.8" rx="1.1" transform="rotate(45 12.7 8)"/></g></svg>',
    kofi: '<svg viewBox="0 0 16 16"><path fill="#ff6b6b" d="M2 4h9.2a2.8 2.8 0 0 1 0 5.6h-.5A4.2 4.2 0 0 1 6.6 13H5.2A3.2 3.2 0 0 1 2 9.8zm9 1.6v2.4h.2a1.2 1.2 0 0 0 0-2.4z"/></svg>'
  };
  const STATUS_NOME = { completo: "Completo", jogavel: "Em andamento / jogável", andamento: "Em andamento" };
  const selo = (s) => s === "completo" ? ICO.check + t("stCompleto") : "<i></i>" + t(s === "jogavel" ? "stJogavel" : "stAndamento");
  const rotuloBarra = (s) => t(s === "completo" ? "barCompleto" : s === "jogavel" ? "barJogavel" : "barAndamento");

  // aceita o formato antigo (marcos [valor, texto] e meta por jogo) e devolve o novo
  function normalizar(D) {
    if (D.meta == null) D.meta = 1000;
    delete D.botaoKofi;
    (D.projetos || []).forEach((p) => {
      delete p.meta;
      p.marcos = (p.marcos || []).map((m) => Array.isArray(m)
        ? { texto: m[1] ?? "", feito: p.status === "completo" }
        : { texto: m.texto ?? "", feito: !!m.feito });
    });
    return D;
  }

  function cardHTML(p) {
    const st = ["completo", "jogavel"].includes(p.status) ? p.status : "andamento";
    const marcos = (p.marcos || []).filter((m) => tr(m.texto).trim());
    const link = (inner) => p.repo ? `<a href="${esc(p.repo)}" target="_blank" rel="noopener">${inner}</a>` : inner;
    return `<article class="card glass ${esc(p.id)}" style="--c:${esc(p.cor || "#4d78f0")}">
      <div class="shot">
        <div class="ph">${esc(p.titulo)}</div>
        ${p.repo ? `<a class="shot-link" href="${esc(p.repo)}" target="_blank" rel="noopener" aria-label="${esc(t("repoDe", p.titulo))}">` : ""}${p.imagem ? `<img src="${esc(p.imagem)}" alt="${esc(p.titulo)}" loading="lazy" onerror="this.remove()">` : ""}${p.repo ? "</a>" : ""}
        <span class="st ${st}">${selo(st)}</span>
      </div>
      <span class="chip">${esc(tr(p.tipo))}</span>
      <h3>${link(esc(p.titulo))}</h3>
      <p>${esc(tr(p.descricao))}</p>
      <div class="tagrow">
        <span class="tag">${ICO.tag}${esc(t("tagMsg"))} ${esc(p.tag)}</span>
        <button class="copy" type="button" title="${esc(t("copiar"))}" aria-label="${esc(t("copiar"))} ${esc(p.tag)}" data-tag="${esc(p.tag)}">${ICO.copy}</button>
      </div>
      <div class="sbar ${st}"><i></i><span>${st === "completo" ? ICO.check : ""}${esc(rotuloBarra(st))}</span></div>
      <ul class="ms">${marcos.map((m) => `<li class="${st === "completo" || m.feito ? "ok" : ""}"><span>${esc(tr(m.texto))}</span></li>`).join("")}</ul>
      <div class="cta">
        <button class="btn" type="button" data-go="lp" data-tag="${esc(p.tag)}">${ICO.livepix}${esc(t("apoiarLP"))}</button>
        <button class="btn" type="button" data-go="kf" data-tag="${esc(p.tag)}">${ICO.kofi}${esc(t("apoiarKF"))}</button>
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
  const T = (x) => String(x || "").toUpperCase();
  const soma = (lista) => lista.reduce((s, a) => s + (+a.valor || 0), 0);
  function animarBarras(raiz = document) {
    requestAnimationFrame(() => setTimeout(() =>
      raiz.querySelectorAll(".bar i[data-w]").forEach((i) => (i.style.width = i.dataset.w + "%")), 60));
  }

  return {
    get lang() { return lang; }, setLang: (l) => { if (LINGUAS.includes(l)) lang = l; }, LINGUAS, locale: () => LOCALE[lang],
    t, tr, esc, brl, pctTxt, ICO, STATUS_NOME, normalizar, cardHTML, anon, contar, apoiosValidos, soma, animarBarras, T
  };
})();
