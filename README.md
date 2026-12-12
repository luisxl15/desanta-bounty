# DeSanta Bounty

Site de arrecadação comunitária para ports nativos de jogos para Android ARM64.
É hospedado no GitHub Pages e recebe apoios pelo **LivePix** e pelo **Ko-fi**. O progresso de cada projeto é atualizado sozinho.

## Arquivos

| Arquivo | Para quê |
|---|---|
| `data.js` | **O que você edita:** usuários do LivePix/Ko-fi, meta do bounty, projetos, etapas e status |
| `apoios.js` | Lista de apoios, **gerada automaticamente** (não precisa mexer) |
| `index.html`, `style.css`, `app.js` | A página |
| `assets/img/` | Logo e imagens dos cartões (proporção 294×140, ex.: 588×280) |
| `scripts/sync.mjs` | Busca os apoios no LivePix e no Ko-fi e grava em `apoios.js` |
| `worker/` | Recebe os webhooks do Ko-fi e do LivePix (Cloudflare, gratuito) |
| `.github/workflows/site.yml` | Sincroniza e publica o site |

### Como um apoio chega ao site

1. A pessoa clica em **Apoiar via LivePix (#TAG)**. A tag é copiada e a página do LivePix abre.
2. A pessoa cola a tag na mensagem e paga.
3. O LivePix avisa o Worker, que dispara o GitHub Actions. Sem Worker, o Actions confere o LivePix a cada ~10 min.
4. O `sync.mjs` lê a mensagem, acha a tag (`#GOW12`, `GOW12`, maiúscula ou minúscula) e soma ao projeto.
   Apoio sem tag vai para "Geral": conta no total arrecadado, mas não entra em nenhum projeto.
5. O site é republicado com a barra atualizada.

No Ko-fi é igual: a tag vai na mensagem do apoio. Valores em dólar ou euro são convertidos para reais pela cotação do dia.
Apoios marcados como privados no Ko-fi aparecem como "Anônimo" e sem mensagem.

## Publicar no GitHub Pages

1. Crie o repositório `desanta-bounty` (público) e envie esta pasta para a branch `main`.
2. Em **Settings → Pages → Build and deployment → Source**, escolha **GitHub Actions**.
3. Em **Actions**, rode o workflow **Apoios e publicação** (botão *Run workflow*).
   O site fica em `https://luisxl15.github.io/desanta-bounty/`.

## LivePix

1. Em `data.js`, troque `SEU_USUARIO_LIVEPIX` pelo seu usuário (o que vem depois de `livepix.gg/`).
2. Em [dashboard.livepix.gg](https://dashboard.livepix.gg) → **Configurações → API → Nova Aplicação**, crie um app
   com os escopos `messages:read` e `webhooks`. Anote o *Client ID* e o *Client Secret*.
3. No GitHub, em **Settings → Secrets and variables → Actions → Secrets**, crie:
   - `LIVEPIX_CLIENT_ID`
   - `LIVEPIX_CLIENT_SECRET`

Só com isso o site já atualiza a cada ~10 minutos.
Para a atualização ser instantânea, configure o Worker (abaixo) e registre o webhook uma vez:

```powershell
$env:LIVEPIX_CLIENT_ID="..."; $env:LIVEPIX_CLIENT_SECRET="..."
node scripts/registrar-webhook-livepix.mjs https://desanta-bounty-webhook.SEU-SUBDOMINIO.workers.dev/livepix
```

> No primeiro apoio real, confira se o valor saiu certo. A API do LivePix manda o valor em centavos
> (1000 = R$ 10,00) e o script divide por 100.

## Ko-fi (precisa do Worker)

O Ko-fi não tem API de consulta: ele só **envia** um webhook a cada apoio. Um site estático não recebe webhook,
por isso existe o Worker da Cloudflare (plano gratuito).

1. Em `data.js`, troque `SEU_USUARIO_KOFI` pelo seu usuário do Ko-fi.
2. Publique o Worker:
   ```powershell
   cd worker
   npx wrangler login
   npx wrangler kv namespace create APOIOS
   ```
   Cole o `id` mostrado no `wrangler.toml` e depois crie os segredos:
   ```powershell
   npx wrangler secret put KOFI_TOKEN
   npx wrangler secret put GITHUB_TOKEN
   npx wrangler deploy
   .\configurar-sync-secret.ps1   # cria o SYNC_SECRET no Worker e no GitHub
   ```
   - `KOFI_TOKEN`: em ko-fi.com → **Settings → API → Webhooks → Advanced → Verification Token**.
   - `GITHUB_TOKEN`: token *fine-grained* só para o repositório `desanta-bounty`, com permissão **Contents: Read and write**.
3. No Ko-fi (**Settings → API → Webhooks**), coloque a URL `https://desanta-bounty-webhook.SEU-SUBDOMINIO.workers.dev/kofi`.
4. No GitHub, crie o secret `SYNC_SECRET` (o mesmo valor) e, em **Variables**, a variável `WORKER_URL` com
   `https://desanta-bounty-webhook.SEU-SUBDOMINIO.workers.dev`.

O e-mail do apoiador que o Ko-fi envia nunca é guardado.

## Painel (adicionar e editar jogos)

Abra **https://luisxl15.github.io/desanta-bounty/admin/** e entre com um token do GitHub
(o próprio painel ensina a criar: *Contents: Read and write* só no repositório `desanta-bounty`).

No painel você:
- adiciona, edita, reordena e remove jogos;
- troca a imagem do cartão (arraste uma captura; dá para ajustar zoom e posição);
- muda status, tag, descrição, etapas, cor e link do repositório;
- escreve os textos em português, inglês e espanhol (o site usa o idioma do sistema de quem visita; `?lang=en` força um idioma);
- ajusta usuários do LivePix/Ko-fi, data de início da contagem e câmbio.

Tudo aparece numa prévia idêntica ao site; **Publicar no site** grava num commit e o site atualiza em ~1 minuto.

## Editar projetos à mão

Cada projeto em `data.js` tem:

- `tag`: a tag que a pessoa põe na mensagem (ex.: `#SFXT`)
- `status`: `completo`, `jogavel` ou `andamento`
- `meta` (na raiz): a meta única do bounty, que soma todos os apoios
- `plataforma` ("PS Vita", "Xbox 360"…), `specs` (etiquetas como "Android 9+"), `requisitos` (o que a pessoa precisa ter) e `video` (vídeo do progresso; vazio = canal do YouTube)
- jogo lançado com `repo` do GitHub: o site mostra "Baixar APK", a versão e os downloads de APK direto das releases
- `marcos`: etapas do port, `{ "texto": …, "feito": true/false }`; jogo `completo` mostra a barra COMPLETO e todas com ✓
- `tipo`, `descricao` e o `texto` das etapas aceitam `{ "pt": …, "en": …, "es": … }`
- `repo` (opcional): o título e a imagem do cartão abrem esse link


Para registrar um apoio à mão (Pix direto, por exemplo), acrescente em `apoios.js`:

```js
{ "id": "m_001", "nome": "Fulano", "valor": 25, "tag": "#GOW12", "mensagem": "", "fonte": "manual", "data": "2026-12-12" }
```

## Conferir o visual

Abra o site com `?demo` no final do endereço (ex.: `.../desanta-bounty/?demo`). Isso mostra os números da arte
de referência (R$ 870, 48 apoiadores…) só para comparar o visual. Sem `?demo`, o site mostra apenas os apoios reais.

## Observação

O GitHub desliga workflows agendados depois de 60 dias sem atividade no repositório.
Se isso acontecer, é só reativar em **Actions**. Com o Worker configurado, os webhooks continuam funcionando.
