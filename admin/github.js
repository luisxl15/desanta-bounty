// Acesso ao repositório pela API do GitHub (funciona no navegador e no Node 18+).
globalThis.GH = function (token, repo, branch = "main") {
  const base = "https://api.github.com/repos/" + repo;

  async function api(caminho, opt = {}) {
    const r = await fetch(caminho.startsWith("http") ? caminho : base + caminho, {
      ...opt,
      cache: "no-store",
      headers: {
        authorization: "Bearer " + token,
        accept: "application/vnd.github+json",
        "x-github-api-version": "2022-11-28",
        ...(opt.body ? { "content-type": "application/json" } : {})
      }
    });
    if (!r.ok) {
      let msg = "";
      try { msg = (await r.json()).message; } catch {}
      const e = new Error(msg || "HTTP " + r.status);
      e.status = r.status;
      throw e;
    }
    return r.status === 204 ? null : r.json();
  }

  const decodificar = (b64) =>
    new TextDecoder().decode(Uint8Array.from(atob(b64.replace(/\s/g, "")), (c) => c.charCodeAt(0)));

  return {
    repo,
    branch,
    api,
    usuario: () => api("https://api.github.com/user"),
    repoInfo: () => api(""),

    async lerArquivo(caminho) {
      const j = await api(`/contents/${caminho}?ref=${encodeURIComponent(branch)}`);
      return { sha: j.sha, texto: decodificar(j.content) };
    },

    // arquivos: [{ caminho, texto }] ou [{ caminho, base64 }] -> um único commit
    async publicar(arquivos, mensagem) {
      const blobs = [];
      for (const a of arquivos) {
        const corpo = a.base64 != null ? { content: a.base64, encoding: "base64" } : { content: a.texto, encoding: "utf-8" };
        const b = await api("/git/blobs", { method: "POST", body: JSON.stringify(corpo) });
        blobs.push({ path: a.caminho, mode: "100644", type: "blob", sha: b.sha });
      }
      // se o robô dos apoios publicar no meio, tenta de novo a partir do commit novo
      for (let tentativa = 1; ; tentativa++) {
        const ref = await api(`/git/ref/heads/${branch}`);
        const cabeca = ref.object.sha;
        const atual = await api(`/git/commits/${cabeca}`);
        const arvore = await api("/git/trees", { method: "POST", body: JSON.stringify({ base_tree: atual.tree.sha, tree: blobs }) });
        const novo = await api("/git/commits", { method: "POST", body: JSON.stringify({ message: mensagem, tree: arvore.sha, parents: [cabeca] }) });
        try {
          await api(`/git/refs/heads/${branch}`, { method: "PATCH", body: JSON.stringify({ sha: novo.sha }) });
          return novo;
        } catch (e) {
          if (e.status !== 422 || tentativa >= 3) throw e;
        }
      }
    },

    async ultimaExecucao() {
      const j = await api(`/actions/runs?per_page=1&branch=${encodeURIComponent(branch)}`);
      return (j.workflow_runs || [])[0] || null;
    }
  };
};
