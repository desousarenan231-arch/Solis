# SOLIS — versão web (iPhone / PWA)

Pacote pronto para publicar no **GitHub Pages**. Quem tem iPhone abre o link no
Safari e adiciona à Tela de Início: fica com ícone, tela cheia e na horizontal,
igual a um app. Android também abre pelo link, mas o APK continua sendo a
versão principal no Android.

## Leve para o Safari

O HTML original tinha ~21,5 MB com todas as imagens embutidas — pesado para o
Safari/iPhone abrir. Nesta versão web as imagens viraram arquivos separados em
`assets/` e carregam sob demanda (pelo sistema de preparar recursos do próprio
jogo), cada uma cacheada individualmente. O `index.html` inicial ficou com
cerca de 1 MB (bem menos com compressão do servidor).

## Antes de publicar (uma vez só)

1. Criar o repositório **público** `solis` na conta `desousarenan231-arch`
   (no plano grátis, GitHub Pages exige repositório público — o código e as
   imagens do jogo ficam visíveis para qualquer pessoa; aprovar isso antes).
2. Enviar os arquivos desta pasta (`github-pages/`) para a raiz do repositório
   em 4 envios (o conector do GitHub aceita no máximo 16 MiB de texto por
   envio; as imagens vão em pacotes base64 que o workflow descompacta):
   - Envio 1: `index.html`, `manifest.webmanifest`, `sw.js`,
     `assets-manifest.json`, `icons/*.png.b64`, `README.md` e
     `.github/workflows/pages.yml`
   - Envio 2: `assets-bundle-1.tar.b64`
   - Envio 3: `assets-bundle-2.tar.b64`
   - Envio 4: `assets-bundle-3.tar.b64`
3. No GitHub: **Settings → Pages → Build and deployment → Source: GitHub
   Actions** (só na primeira vez, se ainda não estiver assim).
4. O workflow roda a cada push na `main`, confere o hash de todas as imagens
   e publica o site.

## Link final

https://desousarenan231-arch.github.io/solis/

## Como jogar no iPhone

1. Abrir o link no **Safari** (não no Chrome).
2. Tocar em **Compartilhar** → **Adicionar à Tela de Início**.
3. Abrir pelo ícone **SOLIS** na tela inicial e virar o celular na horizontal.
4. A primeira abertura baixa só o jogo leve (~1 MB) e depois as imagens das
   salas conforme prepara/explora; o que já baixou fica em cache e pode abrir
   até sem internet, se o iOS mantiver o cache.

## Como atualizar o jogo

1. Regerar a pasta `solis-web/` com o novo HTML do jogo (script `build_web.py`).
2. Subir a versão do cache no `sw.js` (ex.: `solis-v1.2`) — é isso que faz o
   iPhone trocar o jogo antigo pelo novo em vez de ficar preso no cache.
3. Reenviar `index.html` + `sw.js` + `assets-manifest.json` e os pacotes
   `assets-bundle-*.tar.b64` que tiverem mudado.
4. O push na `main` republica sozinho. No iPhone, a atualização aparece na
   abertura seguinte à que baixar a versão nova em segundo plano.

## Arquivos

- `index.html` — o jogo (leve, sem imagens embutidas).
- `assets-bundle-*.tar.b64` — imagens do jogo em pacotes base64 (texto),
  extraídos para `_site/assets/` pelo workflow.
- `assets-manifest.json` — tamanho e SHA-256 de cada imagem (conferido no CI).
- `icons/*.png.b64` — ícones em base64, decodificados no workflow.
- `manifest.webmanifest`, `sw.js` — PWA (nome/ícone/tela cheia + cache offline).
- `.github/workflows/pages.yml` — monta `_site/` e publica no GitHub Pages.
