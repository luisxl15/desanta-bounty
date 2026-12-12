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
      desc: "Ports nativos e gratuitos de jogos para Android. Código aberto, sem emulação.",
      marca: "Ports Nativos de Jogos para Android",
      navProj: "Projetos", navComo: "Como funciona", navApoiar: "Apoiar", navFaq: "Perguntas",
      heroEye: "Ports nativos para Android",
      galTit: "Conheça os ports.", galYT: "Ver o progresso no YouTube",
      galC: "Já disponível para baixar, de graça.", galJ: "Jogável e em desenvolvimento.", galA: "Em desenvolvimento.",
      pausar: "Pausar", continuar: "Continuar", baixarNav: "Baixar",
      bigNativo: "Nativo.",
      introTxt: "Cada port é <b>recompilado para o processador do celular</b>, com os gráficos convertidos para Vulkan. Nada de emulador: <b>o jogo roda direto no Android</b>, leve e fluido. Você usa <b>a sua própria cópia</b> do jogo, e tanto o APK quanto o código ficam <b>abertos no GitHub, de graça</b>.",
      gradTit: "Grátis. Para sempre.",
      slogan: "Jogos de console. Nativos no seu Android.",
      pill: "100% GRATUITO • CÓDIGO ABERTO • SEM EMULAÇÃO",
      sub: "Jogos de PS Vita e Xbox 360 recompilados para rodar <b>nativos</b> no Android. Todos os ports são gratuitos e de código aberto.",
      verPorts: "Ver os ports", verYT: "Acompanhar no YouTube",
      sLanc: "Ports lançados", sDev: "Em desenvolvimento", sDown: "Downloads", gratis: "Grátis", sPreco: "Para sempre",
      projEye: "Os ports", projTit: "Jogos rodando nativos no Android",
      projSub: "Os lançados já podem ser baixados de graça no GitHub. Os outros estão em desenvolvimento, e o progresso sai no YouTube.",
      comoEye: "Como funciona", comoTit: "Recompilado, não emulado",
      f1t: "Nativo, sem emulador", f1p: "O código do jogo é recompilado para o processador do celular e os gráficos viram Vulkan. Por isso roda leve e fluido.",
      f2t: "Você usa o seu jogo", f2p: "Nenhum arquivo do jogo é distribuído. O instalador do app usa a sua própria cópia: o PKG e a licença.",
      f3t: "Grátis e aberto", f3p: "O APK e o código-fonte ficam no GitHub, de graça. Ninguém precisa pagar nada para jogar.",
      aviso: "<b>Baixe só pelo GitHub oficial.</b> APKs de outros sites ou de links encurtados podem conter vírus. Os links certos estão nos cartões acima.",
      apoEye: "Apoio opcional", apoTit: "Gostou? Você pode ajudar, se quiser",
      apoSub: "Os ports são e continuarão gratuitos, e apoiar não libera nada exclusivo. Se quiser ajudar a manter o desenvolvimento dos próximos jogos, qualquer valor ajuda.",
      metaTit: "Meta atual", metaDe: "de {0}", metaProg: "{0}% da meta • {1} apoiadores", metaProg1: "{0}% da meta • 1 apoiador", metaOk: "Meta alcançada! Obrigado!",
      apoiarLP: "Apoiar via LivePix", apoiarKF: "Apoiar via Ko-fi",
      dicaTag: "Quer ajudar um jogo específico? Escreva a tag dele na mensagem: {0}",
      feedTit: "Obrigado a quem apoiou", feedVazio: "Ninguém apoiou ainda. Os ports continuam grátis do mesmo jeito!", verTodos: "Ver todos os apoios (transparência)",
      anon: "Anônimo", geral: "Geral",
      faqEye: "Perguntas", faqTit: "Dúvidas frequentes",
      faq: [
        ["Os ports são pagos?", "Não. Todos são gratuitos. O apoio é opcional e não dá acesso a nada exclusivo."],
        ["Preciso ter o jogo original?", "Sim. Nada do jogo vem no app: você usa a sua cópia (o PKG americano do PS Vita e o work.bin da sua licença). O instalador do app faz o resto."],
        ["Funciona no meu celular?", "Os ports lançados pedem Android 9 ou mais novo, processador de 64 bits (arm64) e Vulkan 1.1. Funcionam em GPUs Adreno, Mali, Xclipse e PowerVR."],
        ["É emulador?", "Não. O código do jogo é recompilado para rodar direto no processador do celular, sem camada de emulação."],
        ["Onde baixo com segurança?", "Só nos repositórios oficiais no GitHub, pelo botão \"Baixar APK\" de cada cartão. Desconfie de APKs em outros sites."],
        ["Para que serve o apoio?", "Para manter o desenvolvimento dos ports em andamento e dos próximos. Todos os apoios aparecem publicamente em Transparência."]
      ],
      rodape: "DeSanta Bounty • Projeto independente e gratuito • Código aberto no GitHub • Nenhum arquivo de jogo é distribuído.",
      mTit: "Transparência • Todos os apoios", mSync: "Última atualização dos apoios (LivePix e Ko-fi): {0}", mNada: "Nenhum apoio registrado ainda.",
      thData: "Data", thApo: "Apoiador", thProj: "Projeto", thOrig: "Origem", thMsg: "Mensagem", thValor: "Valor",
      via: "via {0}", manual: "Manual", fechar: "Fechar",
      copiada: "Tag {0} copiada!", copiadaCole: "Tag {0} copiada — cole na mensagem do apoio",
      repoDe: "Repositório de {0}",
      baixar: "Baixar APK", instalar: "Como instalar", acompanhar: "Acompanhar no YouTube", codigo: "Ver o código",
      downloads: "{0} downloads", etapas: "{0} de {1} etapas prontas", requer: "Requer",
      stCompleto: "LANÇADO", stJogavel: "JOGÁVEL • EM DESENVOLVIMENTO", stAndamento: "EM DESENVOLVIMENTO",
      barCompleto: "COMPLETO", barJogavel: "JOGÁVEL • EM DESENVOLVIMENTO", barAndamento: "EM DESENVOLVIMENTO"
    },
    en: {
      htmlLang: "en",
      desc: "Free native game ports for Android. Open source, no emulation.",
      marca: "Native Game Ports for Android",
      navProj: "Projects", navComo: "How it works", navApoiar: "Support", navFaq: "FAQ",
      heroEye: "Native ports for Android",
      galTit: "Meet the ports.", galYT: "Watch the progress on YouTube",
      galC: "Available now, free to download.", galJ: "Playable and in development.", galA: "In development.",
      pausar: "Pause", continuar: "Play", baixarNav: "Download",
      bigNativo: "Native.",
      introTxt: "Every port is <b>recompiled for the phone's processor</b>, with graphics converted to Vulkan. No emulator: <b>the game runs directly on Android</b>, light and smooth. You use <b>your own copy</b> of the game, and both the APK and the code are <b>open on GitHub, for free</b>.",
      gradTit: "Free. Forever.",
      slogan: "Console games. Native on your Android.",
      pill: "100% FREE • OPEN SOURCE • NO EMULATION",
      sub: "PS Vita and Xbox 360 games recompiled to run <b>natively</b> on Android. Every port is free and open source.",
      verPorts: "See the ports", verYT: "Follow on YouTube",
      sLanc: "Released ports", sDev: "In development", sDown: "Downloads", gratis: "Free", sPreco: "Forever",
      projEye: "The ports", projTit: "Games running natively on Android",
      projSub: "Released ports can be downloaded for free on GitHub. The others are in development, with progress posted on YouTube.",
      comoEye: "How it works", comoTit: "Recompiled, not emulated",
      f1t: "Native, no emulator", f1p: "The game's code is recompiled for the phone's processor and the graphics become Vulkan. That's why it runs light and smooth.",
      f2t: "You use your own game", f2p: "No game files are distributed. The app's installer uses your own copy: the PKG and the license.",
      f3t: "Free and open", f3p: "The APK and the source code live on GitHub, for free. Nobody has to pay anything to play.",
      aviso: "<b>Only download from the official GitHub.</b> APKs from other sites or shortened links may contain malware. The right links are on the cards above.",
      apoEye: "Optional support", apoTit: "Enjoying it? You can help, if you want",
      apoSub: "The ports are and will stay free, and supporting doesn't unlock anything exclusive. If you'd like to help keep the next games in development, any amount helps.",
      metaTit: "Current goal", metaDe: "of {0}", metaProg: "{0}% of the goal • {1} supporters", metaProg1: "{0}% of the goal • 1 supporter", metaOk: "Goal reached! Thank you!",
      apoiarLP: "Support via LivePix", apoiarKF: "Support via Ko-fi",
      dicaTag: "Want to help a specific game? Write its tag in the message: {0}",
      feedTit: "Thanks to our supporters", feedVazio: "No support yet. The ports stay free either way!", verTodos: "See all support (transparency)",
      anon: "Anonymous", geral: "General",
      faqEye: "Questions", faqTit: "Frequently asked questions",
      faq: [
        ["Do the ports cost anything?", "No. They are all free. Support is optional and doesn't give access to anything exclusive."],
        ["Do I need the original game?", "Yes. Nothing from the game ships with the app: you use your own copy (the US PS Vita PKG and your license's work.bin). The app's installer does the rest."],
        ["Will it work on my phone?", "Released ports need Android 9 or newer, a 64-bit processor (arm64) and Vulkan 1.1. They work on Adreno, Mali, Xclipse and PowerVR GPUs."],
        ["Is it an emulator?", "No. The game's code is recompiled to run directly on the phone's processor, with no emulation layer."],
        ["Where can I download safely?", "Only from the official GitHub repositories, using the \"Download APK\" button on each card. Be wary of APKs on other sites."],
        ["What is support used for?", "To keep developing the ports in progress and the next ones. All support is listed publicly under Transparency."]
      ],
      rodape: "DeSanta Bounty • Independent and free project • Open source on GitHub • No game files are distributed.",
      mTit: "Transparency • All support", mSync: "Last support update (LivePix and Ko-fi): {0}", mNada: "No support recorded yet.",
      thData: "Date", thApo: "Supporter", thProj: "Project", thOrig: "Source", thMsg: "Message", thValor: "Amount",
      via: "via {0}", manual: "Manual", fechar: "Close",
      copiada: "Tag {0} copied!", copiadaCole: "Tag {0} copied — paste it into your support message",
      repoDe: "{0} repository",
      baixar: "Download APK", instalar: "How to install", acompanhar: "Follow on YouTube", codigo: "View the code",
      downloads: "{0} downloads", etapas: "{0} of {1} steps done", requer: "Requires",
      stCompleto: "RELEASED", stJogavel: "PLAYABLE • IN DEVELOPMENT", stAndamento: "IN DEVELOPMENT",
      barCompleto: "COMPLETE", barJogavel: "PLAYABLE • IN DEVELOPMENT", barAndamento: "IN DEVELOPMENT"
    },
    es: {
      htmlLang: "es",
      desc: "Ports nativos y gratuitos de juegos para Android. Código abierto, sin emulación.",
      marca: "Ports Nativos de Juegos para Android",
      navProj: "Proyectos", navComo: "Cómo funciona", navApoiar: "Apoyar", navFaq: "Preguntas",
      heroEye: "Ports nativos para Android",
      galTit: "Conoce los ports.", galYT: "Ver el progreso en YouTube",
      galC: "Ya disponible para descargar, gratis.", galJ: "Jugable y en desarrollo.", galA: "En desarrollo.",
      pausar: "Pausar", continuar: "Reanudar", baixarNav: "Descargar",
      bigNativo: "Nativo.",
      introTxt: "Cada port se <b>recompila para el procesador del móvil</b>, con los gráficos convertidos a Vulkan. Sin emulador: <b>el juego corre directo en Android</b>, ligero y fluido. Usas <b>tu propia copia</b> del juego, y tanto el APK como el código están <b>abiertos en GitHub, gratis</b>.",
      gradTit: "Gratis. Para siempre.",
      slogan: "Juegos de consola. Nativos en tu Android.",
      pill: "100% GRATIS • CÓDIGO ABIERTO • SIN EMULACIÓN",
      sub: "Juegos de PS Vita y Xbox 360 recompilados para funcionar <b>nativos</b> en Android. Todos los ports son gratuitos y de código abierto.",
      verPorts: "Ver los ports", verYT: "Seguir en YouTube",
      sLanc: "Ports lanzados", sDev: "En desarrollo", sDown: "Descargas", gratis: "Gratis", sPreco: "Para siempre",
      projEye: "Los ports", projTit: "Juegos funcionando nativos en Android",
      projSub: "Los lanzados ya se pueden descargar gratis en GitHub. Los demás están en desarrollo, y el progreso se publica en YouTube.",
      comoEye: "Cómo funciona", comoTit: "Recompilado, no emulado",
      f1t: "Nativo, sin emulador", f1p: "El código del juego se recompila para el procesador del móvil y los gráficos pasan a Vulkan. Por eso va ligero y fluido.",
      f2t: "Usas tu propio juego", f2p: "No se distribuye ningún archivo del juego. El instalador de la app usa tu propia copia: el PKG y la licencia.",
      f3t: "Gratis y abierto", f3p: "El APK y el código fuente están en GitHub, gratis. Nadie tiene que pagar nada para jugar.",
      aviso: "<b>Descarga solo desde el GitHub oficial.</b> Los APK de otros sitios o enlaces acortados pueden tener virus. Los enlaces correctos están en las tarjetas de arriba.",
      apoEye: "Apoyo opcional", apoTit: "¿Te gusta? Puedes ayudar, si quieres",
      apoSub: "Los ports son y seguirán siendo gratuitos, y apoyar no desbloquea nada exclusivo. Si quieres ayudar a mantener el desarrollo de los próximos juegos, cualquier cantidad ayuda.",
      metaTit: "Meta actual", metaDe: "de {0}", metaProg: "{0}% de la meta • {1} colaboradores", metaProg1: "{0}% de la meta • 1 colaborador", metaOk: "¡Meta alcanzada! ¡Gracias!",
      apoiarLP: "Apoyar vía LivePix", apoiarKF: "Apoyar vía Ko-fi",
      dicaTag: "¿Quieres ayudar a un juego en concreto? Escribe su etiqueta en el mensaje: {0}",
      feedTit: "Gracias a quienes apoyaron", feedVazio: "Aún no hay apoyos. ¡Los ports siguen gratis igual!", verTodos: "Ver todos los apoyos (transparencia)",
      anon: "Anónimo", geral: "General",
      faqEye: "Preguntas", faqTit: "Preguntas frecuentes",
      faq: [
        ["¿Los ports son de pago?", "No. Todos son gratuitos. El apoyo es opcional y no da acceso a nada exclusivo."],
        ["¿Necesito el juego original?", "Sí. Nada del juego viene en la app: usas tu propia copia (el PKG estadounidense de PS Vita y el work.bin de tu licencia). El instalador de la app hace el resto."],
        ["¿Funciona en mi móvil?", "Los ports lanzados piden Android 9 o superior, procesador de 64 bits (arm64) y Vulkan 1.1. Funcionan en GPUs Adreno, Mali, Xclipse y PowerVR."],
        ["¿Es un emulador?", "No. El código del juego se recompila para funcionar directamente en el procesador del móvil, sin capa de emulación."],
        ["¿Dónde descargo de forma segura?", "Solo en los repositorios oficiales de GitHub, con el botón \"Descargar APK\" de cada tarjeta. Desconfía de APK en otros sitios."],
        ["¿Para qué sirve el apoyo?", "Para mantener el desarrollo de los ports en curso y de los próximos. Todos los apoyos aparecen públicamente en Transparencia."]
      ],
      rodape: "DeSanta Bounty • Proyecto independiente y gratuito • Código abierto en GitHub • No se distribuye ningún archivo de juego.",
      mTit: "Transparencia • Todos los apoyos", mSync: "Última actualización de apoyos (LivePix y Ko-fi): {0}", mNada: "Aún no hay apoyos registrados.",
      thData: "Fecha", thApo: "Colaborador", thProj: "Proyecto", thOrig: "Origen", thMsg: "Mensaje", thValor: "Valor",
      via: "vía {0}", manual: "Manual", fechar: "Cerrar",
      copiada: "¡Etiqueta {0} copiada!", copiadaCole: "Etiqueta {0} copiada — pégala en el mensaje del apoyo",
      repoDe: "Repositorio de {0}",
      baixar: "Descargar APK", instalar: "Cómo instalar", acompanhar: "Seguir en YouTube", codigo: "Ver el código",
      downloads: "{0} descargas", etapas: "{0} de {1} etapas listas", requer: "Requiere",
      stCompleto: "LANZADO", stJogavel: "JUGABLE • EN DESARROLLO", stAndamento: "EN DESARROLLO",
      barCompleto: "COMPLETO", barJogavel: "JUGABLE • EN DESARROLLO", barAndamento: "EN DESARROLLO"
    }
  };
  const t = (k, ...a) => {
    const v = TXT[lang][k] ?? TXT.pt[k] ?? k;
    return typeof v === "string" ? a.reduce((s, x, i) => s.replace("{" + i + "}", x), v) : v;
  };
  // texto do projeto: string (só português) ou { pt, en, es }; o que faltar cai no português
  const tr = (v, l = lang) => (v && typeof v === "object" ? v[l] || v.pt || v.en || v.es || "" : v ?? "");

  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const r2 = (v) => Math.round(v * 100) / 100;
  const num = (v) => Number(v).toLocaleString(LOCALE[lang]);
  const brl = (v) => "R$ " + (Number.isInteger(r2(v))
    ? r2(v).toLocaleString(LOCALE[lang])
    : r2(v).toLocaleString(LOCALE[lang], { minimumFractionDigits: 2, maximumFractionDigits: 2 }));
  const pctTxt = (p) => (p >= 100 ? "100" : p.toLocaleString(LOCALE[lang], { maximumFractionDigits: 1 }));

  const ICO = {
    check: '<svg viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M2.5 6.3l2.3 2.2 4.7-5"/></svg>',
    down: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M8 2v8M4.5 6.8 8 10.3l3.5-3.5M2.5 13.5h11"/></svg>',
    book: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><path d="M2.5 3.2c1.8-.7 3.6-.7 5.5.4 1.9-1.1 3.7-1.1 5.5-.4v9.6c-1.8-.7-3.6-.7-5.5.4-1.9-1.1-3.7-1.1-5.5-.4zM8 3.6v9.6"/></svg>',
    info: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4"><circle cx="8" cy="8" r="6.2"/><path d="M8 7.2v3.8M8 5h.01" stroke-linecap="round"/></svg>',
    arrow: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M5 12 11 4M6 4h5v5"/></svg>',
    yt: '<svg viewBox="0 0 16 16"><path fill="#ff3d3d" d="M15.3 4.2a2 2 0 0 0-1.4-1.4C12.7 2.5 8 2.5 8 2.5s-4.7 0-5.9.3A2 2 0 0 0 .7 4.2C.4 5.4.4 8 .4 8s0 2.6.3 3.8a2 2 0 0 0 1.4 1.4c1.2.3 5.9.3 5.9.3s4.7 0 5.9-.3a2 2 0 0 0 1.4-1.4c.3-1.2.3-3.8.3-3.8s0-2.6-.3-3.8z"/><path fill="#fff" d="M6.4 10.4 10.3 8 6.4 5.6z"/></svg>'
  };
  const STATUS_NOME = { completo: "Lançado (completo)", jogavel: "Em desenvolvimento / jogável", andamento: "Em desenvolvimento" };
  const selo = (s) => s === "completo" ? ICO.check + t("stCompleto") : "<i></i>" + t(s === "jogavel" ? "stJogavel" : "stAndamento");
  const rotuloBarra = (s) => t(s === "completo" ? "barCompleto" : s === "jogavel" ? "barJogavel" : "barAndamento");
  // dono/nome de um link do GitHub
  const ghRepo = (url) => (String(url || "").match(/github\.com\/([^/]+\/[^/#?]+)/i) || [])[1]?.replace(/\.git$/, "") || null;

  // aceita o formato antigo (marcos [valor, texto] e meta por jogo) e devolve o novo
  function normalizar(D) {
    if (D.meta == null) D.meta = 250;
    delete D.botaoKofi;
    (D.projetos || []).forEach((p) => {
      delete p.meta;
      p.specs = Array.isArray(p.specs) ? p.specs : [];
      p.marcos = (p.marcos || []).map((m) => Array.isArray(m)
        ? { texto: m[1] ?? "", feito: p.status === "completo" }
        : { texto: m.texto ?? "", feito: !!m.feito });
    });
    return D;
  }

  // p = projeto; D = configuração (para o link do canal)
  function cardHTML(p, D = {}) {
    const st = ["completo", "jogavel"].includes(p.status) ? p.status : "andamento";
    const marcos = (p.marcos || []).filter((m) => tr(m.texto).trim());
    const feitos = marcos.filter((m) => st === "completo" || m.feito).length;
    const repo = ghRepo(p.repo);
    const video = p.video || D.youtube || "";
    const link = (inner) => p.repo ? `<a href="${esc(p.repo)}" target="_blank" rel="noopener">${inner}</a>` : inner;
    const req = tr(p.requisitos);
    const botoes = [];
    if (st === "completo" && repo) {
      botoes.push(`<a class="btn btn-dl" href="https://github.com/${esc(repo)}/releases/latest" target="_blank" rel="noopener">${ICO.down}${esc(t("baixar"))}</a>`);
      botoes.push(`<a class="btn" href="https://github.com/${esc(repo)}#readme" target="_blank" rel="noopener">${ICO.book}${esc(t("instalar"))}</a>`);
    } else {
      if (video) botoes.push(`<a class="btn btn-yt" href="${esc(video)}" target="_blank" rel="noopener">${ICO.yt}${esc(t("acompanhar"))}</a>`);
      if (p.repo) botoes.push(`<a class="btn" href="${esc(p.repo)}" target="_blank" rel="noopener">${ICO.arrow}${esc(t("codigo"))}</a>`);
    }
    return `<article class="card ${esc(p.id)}" style="--c:${esc(p.cor || "#4d78f0")}">
      <div class="shot">
        <div class="ph">${esc(p.titulo)}</div>
        ${p.repo ? `<a class="shot-link" href="${esc(p.repo)}" target="_blank" rel="noopener" aria-label="${esc(t("repoDe", p.titulo))}">` : ""}${p.imagem ? `<img src="${esc(p.imagem)}" alt="${esc(p.titulo)}" loading="lazy" onerror="this.remove()">` : ""}${p.repo ? "</a>" : ""}
        <span class="st ${st}">${selo(st)}</span>
        ${repo && st === "completo" ? `<span class="ver" data-ver="${esc(repo)}"></span>` : ""}
      </div>
      <div class="linha1">${p.plataforma ? `<span class="plat">${esc(p.plataforma)} <b>→</b> Android</span>` : ""}${repo ? `<span class="dl" data-dl="${esc(repo)}"></span>` : ""}</div>
      <h3>${link(esc(p.titulo))}</h3>
      <p>${esc(tr(p.descricao))}</p>
      ${p.specs.length ? `<ul class="specs">${p.specs.map((s) => `<li>${esc(s)}</li>`).join("")}</ul>` : ""}
      <div class="sbar ${st}"><i></i><span>${st === "completo" ? ICO.check : ""}${esc(rotuloBarra(st))}</span></div>
      ${st !== "completo" && marcos.length ? `<div class="etapas-t">${esc(t("etapas", feitos, marcos.length))}</div>` : ""}
      ${st !== "completo" ? `<ul class="ms">${marcos.map((m) => `<li class="${m.feito ? "ok" : ""}"><span>${esc(tr(m.texto))}</span></li>`).join("")}</ul>` : ""}
      ${req ? `<div class="req">${ICO.info}<span><b>${esc(t("requer"))}:</b> ${esc(req)}</span></div>` : ""}
      <div class="cta ${botoes.length === 1 ? "um" : ""}">${botoes.join("")}</div>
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
    t, tr, esc, num, brl, pctTxt, ICO, STATUS_NOME, normalizar, cardHTML, ghRepo, anon, contar, apoiosValidos, soma, animarBarras, T
  };
})();
