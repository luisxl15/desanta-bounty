(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const { esc, brl, cardHTML, apoiosValidos, soma, STATUS_NOME, normalizar, tr, setLang } = window.DSB;
  const LINGUAS = { pt: "Português", en: "English", es: "Español" };
  let lingua = "pt";       // idioma dos textos em edição (e da prévia)
  // textos traduzíveis: string (só português) ou { pt, en, es }
  const lerT = (v) => (v && typeof v === "object" ? v[lingua] ?? "" : lingua === "pt" ? v ?? "" : "");
  function gravarT(obj, k, val) {
    const v = obj[k] && typeof obj[k] === "object" ? obj[k] : { pt: obj[k] ?? "" };
    v[lingua] = val; obj[k] = v;
  }
  const dica = (v) => (lingua === "pt" ? "" : tr(v, "pt"));
  const ico = () => `<span class="tr-ico">${lingua.toUpperCase()}</span>`;

  // repositório: <dono>.github.io/<repo>/admin -> dono/repo
  const REPO = location.hostname.endsWith(".github.io")
    ? location.hostname.split(".")[0] + "/" + location.pathname.split("/").filter(Boolean)[0]
    : "luisxl15/desanta-bounty";
  const LOCAL = /^(localhost|127\.0\.0\.1)$/.test(location.hostname) || location.protocol === "file:";
  const CHAVE_TOKEN = "dsb_token";
  const PALETA = ["#2fcf73", "#22b5d6", "#4d78f0", "#f07a3a", "#b46cf0", "#f0c33a", "#ef4f7d", "#9aa6bd"];

  let gh = null;           // cliente da API (null no modo local)
  let D = null;            // dados em edição
  let original = "";       // data.js como está publicado
  let dataSha = null;      // versão do data.js carregada
  let sel = 0;             // índice do jogo aberto, ou "cfg"
  let imagens = {};        // id -> { base64, url, img, zoom, x, y }
  const A = window.DESANTA_APOIOS || { apoios: [] };

  $("#repoNome").textContent = REPO;
  if (LOCAL) $("#modoLocal").hidden = false;

  // ---------- util ----------
  const toast = (m) => {
    const t = $("#toast"); t.textContent = m; t.classList.add("on");
    clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove("on"), 3000);
  };
  const modal = (html) => { $("#modalCorpo").innerHTML = html; $("#modal").hidden = false; };
  const fecharModal = () => ($("#modal").hidden = true);
  $("#modal").addEventListener("click", (e) => { if (e.target.id === "modal" || e.target.closest("[data-fechar]")) fecharModal(); });

  const slug = (s) => String(s || "").normalize("NFD").replace(/[̀-ͯ]/g, "")
    .toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 30) || "jogo";
  const tagLimpa = (s) => "#" + String(s || "").toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 20);
  const semVersao = (c) => String(c || "").split("?")[0];
  const urlImagem = (p) => imagens[p.id]?.url || (p.imagem ? "../" + p.imagem : "");

  function serializar(dados) {
    const limpo = { ...dados, projetos: dados.projetos.map(({ _novo, ...p }) => p) };
    return "// Configuração do DeSanta Bounty. Editada pelo painel (/admin). Se editar à mão, mantenha o formato JSON.\n" +
      "window.DESANTA = " + JSON.stringify(limpo, null, 2) + ";\n";
  }
  function interpretar(texto) {
    const i = texto.indexOf("{"), f = texto.lastIndexOf("}");
    if (i < 0 || f < i) throw new Error("data.js em formato inesperado");
    return JSON.parse(texto.slice(i, f + 1));
  }
  const pendentes = () => {
    const n = Object.keys(imagens).length;
    return serializar(D) !== original || n > 0;
  };

  // ---------- entrar ----------
  async function entrar(token, lembrar) {
    const erro = $("#erroLogin"); erro.hidden = true;
    const botao = $("#formLogin button"); botao.disabled = true; botao.textContent = "Entrando…";
    try {
      const cli = GH(token, REPO);
      const [eu, repo] = await Promise.all([cli.usuario(), cli.repoInfo()]);
      if (repo.permissions && !repo.permissions.push) throw Object.assign(new Error("sem-escrita"), { status: 403 });
      const arq = await cli.lerArquivo("data.js");
      gh = cli;
      (lembrar ? localStorage : sessionStorage).setItem(CHAVE_TOKEN, token);
      if (!lembrar) localStorage.removeItem(CHAVE_TOKEN);
      carregar(arq.texto, arq.sha);
      $("#quem").innerHTML = `<img src="${esc(eu.avatar_url)}" alt="">${esc(eu.login)}`;
      $("#quem").hidden = false; $("#sair").hidden = false;
      verPublicacao();
    } catch (e) {
      localStorage.removeItem(CHAVE_TOKEN); sessionStorage.removeItem(CHAVE_TOKEN);
      erro.textContent = e.status === 401 ? "Token inválido ou expirado."
        : e.status === 403 || e.status === 404 ? `Esse token não tem acesso de escrita ao repositório ${REPO}. Confira o passo 3 e 4 de "Como criar o token".`
        : "Não foi possível entrar: " + e.message;
      erro.hidden = false;
    } finally {
      botao.disabled = false; botao.textContent = "Entrar";
    }
  }
  $("#formLogin").addEventListener("submit", (e) => {
    e.preventDefault();
    entrar($("#token").value.trim(), $("#lembrar").checked);
  });
  $("#modoLocal").addEventListener("click", () => {
    gh = null;
    carregar(serializar(window.DESANTA), null);
    $("#quem").textContent = "modo local"; $("#quem").hidden = false;
    toast("Modo local: nada será publicado.");
  });
  $("#sair").addEventListener("click", () => {
    if (pendentes() && !confirm("Há alterações não publicadas. Sair mesmo assim?")) return;
    localStorage.removeItem(CHAVE_TOKEN); sessionStorage.removeItem(CHAVE_TOKEN);
    location.reload();
  });

  function carregar(texto, sha) {
    D = normalizar(interpretar(texto));
    D.projetos = D.projetos || [];
    original = serializar(D);
    dataSha = sha;
    imagens = {};
    sel = D.projetos.length ? 0 : "cfg";
    $("#telaLogin").hidden = true;
    $("#telaPainel").hidden = false;
    tudo();
  }

  // ---------- desenho ----------
  function tudo() { lista(); editor(); previa(); barra(); }

  function lista() {
    $("#lista").innerHTML = D.projetos.map((p, i) => `
      <li class="${i === sel ? "sel" : ""}" data-i="${i}">
        ${urlImagem(p) ? `<img class="th" src="${esc(urlImagem(p))}" alt="">` : `<span class="th"></span>`}
        <span class="nm"><b>${esc(p.titulo || "Sem título")}</b><small><i class="dot2" style="display:inline-block;background:${esc(p.cor)}"></i> ${esc(p.tag)} • ${esc(STATUS_NOME[p.status] || "")}</small></span>
        <span class="ord">
          <button type="button" data-mover="-1" ${i === 0 ? "disabled" : ""} aria-label="Subir">▲</button>
          <button type="button" data-mover="1" ${i === D.projetos.length - 1 ? "disabled" : ""} aria-label="Descer">▼</button>
        </span>
      </li>`).join("");
    $("#abrirCfg").classList.toggle("sel", sel === "cfg");
  }

  $("#lista").addEventListener("click", (e) => {
    const li = e.target.closest("li"); if (!li) return;
    const i = +li.dataset.i;
    const mover = e.target.closest("[data-mover]");
    if (mover) {
      const j = i + +mover.dataset.mover;
      [D.projetos[i], D.projetos[j]] = [D.projetos[j], D.projetos[i]];
      if (sel === i) sel = j; else if (sel === j) sel = i;
      tudo(); return;
    }
    sel = i; tudo();
  });
  $("#abrirCfg").addEventListener("click", () => { sel = "cfg"; tudo(); });
  $("#novo").addEventListener("click", () => {
    const usadas = new Set(D.projetos.map((p) => p.cor));
    D.projetos.push({
      id: "novo-" + Date.now().toString(36), _novo: true,
      titulo: "Novo jogo", plataforma: "PS Vita", tag: "#NOVO", status: "andamento",
      tipo: "Port Nativo • Recompilação de Código / Android ARM64",
      descricao: "", imagem: "", cor: PALETA.find((c) => !usadas.has(c)) || PALETA[0],
      repo: "", video: "", specs: [],
      marcos: [{ texto: "", feito: false }, { texto: "", feito: false }, { texto: "", feito: false }]
    });
    sel = D.projetos.length - 1; tudo();
    $("#f-titulo")?.select();
  });

  // ---------- editor de jogo ----------
  function editor() {
    if (sel === "cfg") return editorCfg();
    const p = D.projetos[sel];
    if (!p) { $("#editor").innerHTML = `<h2>Nenhum jogo</h2><p class="sub2">Clique em "+ Novo jogo" para começar.</p>`; return; }
    const im = imagens[p.id];
    $("#editor").innerHTML = `
      <h2>${esc(p.titulo || "Sem título")}</h2>
      <p class="sub2">As mudanças aparecem na prévia na hora; no site, só depois de “Publicar no site”.</p>
      ${barraLinguas()}

      <div class="g2">
        <label class="fld"><span>Nome do jogo</span><input id="f-titulo" type="text" data-k="titulo" value="${esc(p.titulo)}" maxlength="60"></label>
        <label class="fld"><span>Tag na mensagem (LivePix e Ko-fi)</span><input type="text" data-k="tag" value="${esc(p.tag)}" maxlength="21" autocomplete="off">
          <small>Só letras e números. É o que o apoiador escreve na mensagem.</small></label>
      </div>

      <div class="fld"><span>Status</span>
        <div class="pills">${Object.entries(STATUS_NOME).map(([k, n]) =>
          `<label><input type="radio" name="status" value="${k}" ${p.status === k ? "checked" : ""}><span>${n}</span></label>`).join("")}</div>
      </div>

      <div class="g2">
        <label class="fld"><span>Plataforma original</span><input type="text" data-k="plataforma" value="${esc(p.plataforma || "")}" placeholder="PS Vita, Xbox 360…" maxlength="20" list="plats">
          <datalist id="plats"><option value="PS Vita"><option value="Xbox 360"><option value="PSP"><option value="PS3"></datalist>
          <small>Aparece como "PS Vita → Android" no cartão.</small></label>
        <label class="fld"><span>Especificações (separe por vírgula)</span><input type="text" data-specs value="${esc((p.specs || []).join(", "))}" placeholder="Android 9+, arm64, Vulkan 1.1">
          <small>Viram etiquetas pequenas no cartão.</small></label>
      </div>
      <label class="fld"><span>O que a pessoa precisa ter${ico()}</span><input type="text" data-t="requisitos" value="${esc(lerT(p.requisitos))}" placeholder="${esc(dica(p.requisitos) || "ex.: o seu jogo (PKG americano) e o work.bin da sua licença")}" maxlength="120">
        <small>Aparece como "Requer: …" no cartão. Vazio = não aparece.</small></label>
      <label class="fld"><span>Descrição${ico()}</span><textarea data-t="descricao" rows="3" maxlength="220" placeholder="${esc(dica(p.descricao))}">${esc(lerT(p.descricao))}</textarea>
        <span class="cont" id="contDesc"></span></label>

      <div class="g2">
        <label class="fld"><span>Link do repositório no GitHub</span><input type="url" data-k="repo" value="${esc(p.repo)}" placeholder="https://github.com/…">
          <small>Jogo lançado: o site mostra "Baixar APK", a versão e os downloads direto das releases.</small></label>
        <label class="fld"><span>Vídeo do progresso (opcional)</span><input type="url" data-k="video" value="${esc(p.video || "")}" placeholder="https://www.youtube.com/watch?v=…">
          <small>Botão "Acompanhar no YouTube" dos jogos em desenvolvimento. Vazio = abre o canal.</small></label>
      </div>
      <div class="g2">
        <div class="fld"><span>Cor do cartão (barra COMPLETO / listras)</span>
          <div class="cores">${PALETA.map((c) => `<button type="button" data-cor="${c}" class="${p.cor === c ? "sel" : ""}" style="background:${c}" aria-label="Cor ${c}"></button>`).join("")}
            <input type="color" data-k="cor" value="${esc(p.cor || "#4d78f0")}" aria-label="Outra cor"></div></div>
      </div>

      <div class="sec">
        <h4>Imagem do cartão</h4>
        <div class="img-area">
          <div class="drop ${urlImagem(p) ? "tem" : ""}" id="drop" tabindex="0" role="button" aria-label="Trocar imagem">
            ${im ? `<canvas id="cv" width="882" height="420"></canvas>` : urlImagem(p) ? `<img src="${esc(urlImagem(p))}" alt="">` : ""}
            <span class="dtxt">Clique ou arraste uma captura aqui<br><small>Recortada em 294×140 (proporção do cartão)</small></span>
          </div>
          <input id="arquivo" type="file" accept="image/*" hidden>
          ${im ? `<div class="ajustes">
            <label>Zoom <input type="range" data-aj="zoom" min="1" max="3" step="0.01" value="${im.zoom}"></label>
            <label>Horizontal <input type="range" data-aj="x" min="0" max="100" step="0.5" value="${im.x}"></label>
            <label>Vertical <input type="range" data-aj="y" min="0" max="100" step="0.5" value="${im.y}"></label>
          </div>` : ""}
        </div>
      </div>

      <div class="sec">
        <h4>Etapas do port</h4>
        <div class="fld"><span>Marque as etapas prontas (ganham ✓ no cartão). Jogo "Completo" mostra todas com ✓.${ico()}</span>
          <div class="marcos" id="marcos">${(p.marcos || []).map((m, i) => `
            <div class="marco" data-m="${i}">
              <label class="feito"><input type="checkbox" data-mf="${i}" ${m.feito ? "checked" : ""}> Pronta</label>
              <input type="text" data-mt="${i}" value="${esc(lerT(m.texto))}" placeholder="${esc(dica(m.texto) || "Descreva a etapa")}" maxlength="80">
              <button class="x" type="button" data-rm="${i}" aria-label="Remover etapa">✕</button>
            </div>`).join("")}
          </div>
          <div><button class="btn mini" type="button" id="addMarco">+ Adicionar etapa</button></div>
        </div>
        <small style="font-size:11px;color:var(--mut)">Apoios com a tag ${esc(p.tag)}: ${esc(brl(soma(apoiosValidos(D, A).filter((a) => String(a.tag || "").toUpperCase() === p.tag))))} (somam na meta do bounty).</small>
      </div>

      <div class="rodape-ed">
        <small>Identificador: ${esc(p._novo ? slug(p.titulo) : p.id)}</small>
        <button class="btn perigo mini" type="button" id="remover">Remover jogo</button>
      </div>`;
    contDesc(p);
    if (im) desenharImagem(p.id);
  }

  function barraLinguas() {
    return `<div class="langs"><span>Idioma dos textos:</span>${Object.entries(LINGUAS).map(([l, n]) =>
      `<button type="button" data-lang="${l}" class="${l === lingua ? "sel" : ""}">${n}</button>`).join("")}
      <small>O site aparece no idioma do sistema de quem visita. Texto em inglês ou espanhol vazio = mostra o português.</small></div>`;
  }
  function contDesc(p) {
    const c = $("#contDesc"); if (!c) return;
    const n = lerT(p.descricao).length;
    c.textContent = n + " caracteres" + (n > 130 ? " • longa demais pode passar de 2 linhas no cartão" : "");
    c.classList.toggle("alto", n > 130);
  }

  $("#editor").addEventListener("input", (e) => {
    if (sel === "cfg") return entradaCfg(e);
    const p = D.projetos[sel]; const t = e.target;
    if (t.dataset.k) {
      let v = t.value;
      if (t.dataset.k === "tag") { v = tagLimpa(v); if (t.value !== v && document.activeElement === t) { const pos = t.selectionStart; t.value = v; t.setSelectionRange(pos, pos); } }
      p[t.dataset.k] = v;
      if (t.dataset.k === "titulo") $("#editor h2").textContent = v || "Sem título";
      if (t.dataset.k === "descricao") contDesc(p);
      if (t.dataset.k === "cor") document.querySelectorAll(".cores button").forEach((b) => b.classList.toggle("sel", b.dataset.cor === v));
    } else if (t.dataset.specs != null) {
      p.specs = t.value.split(",").map((x) => x.trim()).filter(Boolean);
    } else if (t.dataset.t) { gravarT(p, t.dataset.t, t.value); if (t.dataset.t === "descricao") contDesc(p); }
    else if (t.name === "status") p.status = t.value;
    else if (t.dataset.mf != null) p.marcos[+t.dataset.mf].feito = t.checked;
    else if (t.dataset.mt != null) gravarT(p.marcos[+t.dataset.mt], "texto", t.value);
    else if (t.dataset.aj) { imagens[p.id][t.dataset.aj] = +t.value; desenharImagem(p.id); }
    lista(); previa(); barra();
  });
  $("#editor").addEventListener("click", (e) => {
    const lg = e.target.closest("[data-lang]");
    if (lg) { lingua = lg.dataset.lang; editor(); previa(); return; }
    if (sel === "cfg") return;
    const p = D.projetos[sel];
    const cor = e.target.closest("[data-cor]");
    if (cor) { p.cor = cor.dataset.cor; editor(); lista(); previa(); barra(); return; }
    if (e.target.closest("#addMarco")) {
      p.marcos.push({ texto: "", feito: false }); editor(); previa(); barra();
      $(`[data-mt="${p.marcos.length - 1}"]`)?.focus(); return;
    }
    const rm = e.target.closest("[data-rm]");
    if (rm) { p.marcos.splice(+rm.dataset.rm, 1); editor(); previa(); barra(); return; }
    if (e.target.closest("#remover")) {
      if (!confirm(`Remover "${p.titulo}" do site?\nApoios já feitos com a tag ${p.tag} continuam contando na meta do bounty.`)) return;
      D.projetos.splice(sel, 1); delete imagens[p.id];
      sel = D.projetos.length ? Math.min(sel, D.projetos.length - 1) : "cfg"; tudo(); return;
    }
    if (e.target.closest("#drop")) $("#arquivo").click();
  });
  $("#editor").addEventListener("keydown", (e) => {
    if (e.target.id === "drop" && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); $("#arquivo").click(); }
  });
  $("#editor").addEventListener("change", (e) => { if (e.target.id === "arquivo" && e.target.files[0]) lerImagem(e.target.files[0]); });
  $("#editor").addEventListener("dragover", (e) => { const d = e.target.closest("#drop"); if (d) { e.preventDefault(); d.classList.add("on"); } });
  $("#editor").addEventListener("dragleave", (e) => e.target.closest("#drop")?.classList.remove("on"));
  $("#editor").addEventListener("drop", (e) => {
    const d = e.target.closest("#drop"); if (!d) return;
    e.preventDefault(); d.classList.remove("on");
    const f = [...e.dataTransfer.files].find((f) => f.type.startsWith("image/")); if (f) lerImagem(f);
  });

  // ---------- imagem ----------
  function lerImagem(arquivo) {
    const p = D.projetos[sel];
    const url = URL.createObjectURL(arquivo);
    const img = new Image();
    img.onload = () => {
      imagens[p.id] = { img, zoom: 1, x: 50, y: 50, url: "", base64: "" };
      editor(); desenharImagem(p.id); lista(); previa(); barra();
    };
    img.onerror = () => toast("Não consegui abrir essa imagem.");
    img.src = url;
  }
  function desenharImagem(id) {
    const im = imagens[id]; if (!im) return;
    const W = 882, H = 420;
    const c = $("#cv") || Object.assign(document.createElement("canvas"), { width: W, height: H });
    const ctx = c.getContext("2d");
    const { naturalWidth: iw, naturalHeight: ih } = im.img;
    const escala = Math.max(W / iw, H / ih) * im.zoom;
    const sw = W / escala, sh = H / escala;
    const sx = (iw - sw) * (im.x / 100), sy = (ih - sh) * (im.y / 100);
    ctx.imageSmoothingQuality = "high";
    ctx.drawImage(im.img, sx, sy, sw, sh, 0, 0, W, H);
    im.url = c.toDataURL("image/jpeg", 0.88);
    im.base64 = im.url.split(",")[1];
    const pv = document.querySelector("#previa .shot img"); if (pv && sel !== "cfg" && D.projetos[sel]?.id === id) pv.src = im.url;
    const th = document.querySelector("#lista li.sel .th"); if (th && th.tagName === "IMG") th.src = im.url;
  }

  // ---------- configurações ----------
  function editorCfg() {
    const dataInicio = D.inicio ? D.inicio.slice(0, 10) : "";
    $("#editor").innerHTML = `
      <h2>Configurações gerais</h2>
      <p class="sub2">Meta do bounty, contas de apoio, links e regras de contagem.</p>
      <div class="g2">
        <label class="fld"><span>Meta do bounty (R$)</span><input type="number" min="1" step="1" data-c="meta" value="${esc(D.meta)}"><small>Uma meta só, somando todos os apoios.</small></label>
        <div class="fld"><span>Arrecadado até agora</span><input type="text" value="${esc(brl(soma(apoiosValidos(D, A))))}" disabled></div>
      </div>
      <div class="g2">
        <label class="fld"><span>Usuário do LivePix</span><input type="text" data-c="livepix" value="${esc(D.livepix)}"><small>livepix.gg/<b>${esc(D.livepix)}</b></small></label>
        <label class="fld"><span>Usuário do Ko-fi</span><input type="text" data-c="kofi" value="${esc(D.kofi)}"><small>ko-fi.com/<b>${esc(D.kofi)}</b></small></label>
      </div>
      <label class="fld"><span>Link do GitHub (botão "GitHub" e "Repositório")</span><input type="url" data-c="github" value="${esc(D.github)}"></label>
      <label class="fld"><span>Canal do YouTube (botão "YouTube" e "Acompanhe o progresso")</span><input type="url" data-c="youtube" value="${esc(D.youtube || "")}" placeholder="https://www.youtube.com/@…"><small>Vazio = os botões do YouTube somem do site.</small></label>
      <div class="sec"><h4>Contagem</h4>
        <div class="g2">
          <label class="fld"><span>Contar apoios a partir de</span><input type="date" data-c="inicio" value="${esc(dataInicio)}"><small>Apoios anteriores a essa data não aparecem no site.</small></label>
          <label class="fld"><span>"Projetos Ativos" no topo</span><input type="number" min="0" data-c="projetosAtivos" value="${D.projetosAtivos ?? ""}" placeholder="automático (${D.projetos.length})"><small>Vazio = número de jogos cadastrados.</small></label>
        </div>
      </div>
      <div class="sec"><h4>Câmbio de reserva (Ko-fi em moeda estrangeira)</h4>
        <div class="g3">${["USD", "EUR", "GBP"].map((m) => `<label class="fld"><span>1 ${m} = R$</span><input type="number" step="0.01" min="0" data-cambio="${m}" value="${esc(D.cambio?.[m] ?? "")}"></label>`).join("")}</div>
        <small style="font-size:11px;color:var(--mut)">Usado só quando a cotação do dia não puder ser consultada.</small>
      </div>`;
  }
  function entradaCfg(e) {
    const t = e.target;
    if (t.dataset.c) {
      const k = t.dataset.c;
      if (k === "meta") D.meta = Math.max(0, Math.round(+t.value || 0));
      else if (k === "projetosAtivos") D.projetosAtivos = t.value === "" ? null : Math.max(0, Math.round(+t.value));
      else if (k === "inicio") D.inicio = t.value ? t.value + "T00:00:00-03:00" : null;
      else D[k] = t.value.trim();
      const small = t.parentElement.querySelector("small b"); if (small) small.textContent = t.value.trim();
    } else if (t.dataset.cambio) {
      D.cambio = D.cambio || {}; D.cambio[t.dataset.cambio] = +t.value || 0;
    }
    previa(); barra();
  }

  // ---------- prévia ----------
  function previa() {
    const p = sel === "cfg" ? D.projetos[0] : D.projetos[sel];
    if (!p) { $("#previa").innerHTML = ""; return; }
    setLang(lingua);
    $("#previa").innerHTML = cardHTML({ ...p, imagem: urlImagem(p) }, D);
    $("#pnota").textContent = (sel === "cfg" ? "Prévia do primeiro jogo da lista" : "Prévia") + ` em ${LINGUAS[lingua]}.`;
  }
  $("#previa").addEventListener("click", (e) => { if (e.target.closest("a,button")) e.preventDefault(); });

  // ---------- publicar ----------
  function barra() {
    const tem = pendentes();
    $("#pub").hidden = !tem;
    if (tem) $("#pubTxt").textContent = "Você tem alterações não publicadas.";
  }
  function validar() {
    const erros = [], tags = new Set();
    D.projetos.forEach((p) => {
      const nome = p.titulo || "(sem título)";
      if (!p.titulo.trim()) erros.push("Um jogo está sem nome.");
      if (!/^#[A-Z0-9]{2,20}$/.test(p.tag)) erros.push(`${nome}: a tag precisa de 2 a 20 letras ou números.`);
      if (tags.has(p.tag)) erros.push(`${nome}: a tag ${p.tag} já está em outro jogo.`);
      tags.add(p.tag);
      if (p.repo && !/^https?:\/\//.test(p.repo)) erros.push(`${nome}: o link do repositório precisa começar com https://`);
    });
    if (!(D.meta > 0)) erros.push("A meta do bounty precisa ser maior que zero (Configurações gerais).");
    return erros;
  }
  $("#descartar").addEventListener("click", () => {
    if (!confirm("Descartar todas as alterações não publicadas?")) return;
    carregar(original, dataSha);
  });
  $("#publicar").addEventListener("click", publicar);

  async function publicar() {
    const erros = validar();
    if (erros.length) return modal(`<h3>Corrija antes de publicar</h3><p>${erros.map(esc).join("<br>")}</p>`);

    // ids definitivos dos jogos novos e caminhos das imagens
    const usados = new Set(D.projetos.filter((p) => !p._novo).map((p) => p.id));
    const versao = Date.now().toString(36);
    const arquivos = [];
    for (const p of D.projetos) {
      if (p._novo) {
        let id = slug(p.titulo), k = 2;
        while (usados.has(id)) id = slug(p.titulo) + "-" + k++;
        if (imagens[p.id]) { imagens[id] = imagens[p.id]; delete imagens[p.id]; }
        p.id = id; usados.add(id); delete p._novo;
      }
      const im = imagens[p.id];
      if (im) {
        const caminho = `assets/img/${p.id}.jpg`;
        arquivos.push({ caminho, base64: im.base64 });
        p.imagem = `${caminho}?v=${versao}`;
      }
    }
    const texto = serializar(D);
    arquivos.unshift({ caminho: "data.js", texto });

    if (!gh) {
      modal(`<h3>Modo local</h3><p>Seria publicado um commit com ${arquivos.length} arquivo(s):</p>
        <pre>${arquivos.map((a) => esc(a.caminho) + (a.base64 ? ` (imagem, ${Math.round(a.base64.length * 0.75 / 1024)} KB)` : "")).join("\n")}</pre>
        <pre>${esc(texto)}</pre>`);
      original = texto; imagens = {}; tudo(); return;
    }

    const btn = $("#publicar"); btn.disabled = true; btn.textContent = "Publicando…";
    try {
      const atual = await gh.lerArquivo("data.js");
      if (dataSha && atual.sha !== dataSha) {
        throw Object.assign(new Error("O data.js mudou no GitHub depois que você abriu o painel (outra aba ou edição manual). Copie o que mudou, recarregue a página e refaça."), { conflito: true });
      }
      const nomes = D.projetos.map((p) => p.titulo).join(", ");
      const commit = await gh.publicar(arquivos, "Painel: atualiza jogos e meta\n\n" + nomes);
      const novo = await gh.lerArquivo("data.js");
      original = texto; dataSha = novo.sha; imagens = {};
      tudo();
      modal(`<h3>Publicado ✓</h3>
        <p>O site está sendo atualizado e as mudanças aparecem em cerca de 1 minuto em
        <a href="../" target="_blank" rel="noopener">${esc(location.origin + location.pathname.replace(/admin\/?.*$/, ""))}</a>.</p>
        <p><a href="https://github.com/${REPO}/commit/${commit.sha}" target="_blank" rel="noopener">Ver o commit</a> •
        <a href="https://github.com/${REPO}/actions" target="_blank" rel="noopener">Acompanhar a publicação</a></p>`);
      setTimeout(verPublicacao, 8000);
    } catch (e) {
      modal(`<h3>Não foi possível publicar</h3><p>${esc(e.conflito ? e.message : e.status === 401 ? "O token expirou ou foi revogado. Saia e entre de novo." : e.status === 403 ? "O token não tem permissão de escrita (Contents: Read and write)." : e.message)}</p>`);
    } finally {
      btn.disabled = false; btn.textContent = "Publicar no site";
    }
  }

  // status da última publicação (precisa de Actions: Read-only; se não tiver, some calado)
  async function verPublicacao() {
    if (!gh) return;
    try {
      const r = await gh.ultimaExecucao(); if (!r) return;
      const quando = new Date(r.updated_at).toLocaleString("pt-BR");
      const estado = r.status !== "completed" ? "publicando…" : r.conclusion === "success" ? "ok" : "falhou";
      $("#pnota").innerHTML = `Última publicação: <b>${estado}</b> (${esc(quando)}) • <a href="${esc(r.html_url)}" target="_blank" rel="noopener" style="color:#8cc4ff">detalhes</a>`;
      if (r.status !== "completed") setTimeout(verPublicacao, 8000);
    } catch {}
  }

  window.addEventListener("beforeunload", (e) => { if (D && pendentes()) { e.preventDefault(); e.returnValue = ""; } });

  // entra sozinho se o token estiver lembrado
  const salvo = localStorage.getItem(CHAVE_TOKEN) || sessionStorage.getItem(CHAVE_TOKEN);
  if (salvo) { $("#token").value = salvo; entrar(salvo, !!localStorage.getItem(CHAVE_TOKEN)); }
})();
