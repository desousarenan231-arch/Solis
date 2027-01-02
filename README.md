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

## Atualização v29 Samurai Sombrio (2026-12-29, preparada localmente)

- Fonte: `Sombra_Vazia_v29_Samurai_Sombrio_1_vafp.html` (~29,3 MB) com branding
  SOLIS (título, h2 oculto, tela de carregamento igual à v1.1) e mídia
  externalizada byte a byte (231 imagens incl. 12 AVIF do boss, 8 áudios MP3
  da arena, 87 blocos svb-*): `index.html` ~1,0 MB (gzip ~342 KB).
- Assets: 327 arquivos (~21,5 MB); vs. publicado: 287 inalterados (mesmos
  nomes), 4 alterados, 36 novos, 6 removidos (ficam no repo, sem referência).
- Delta emendado no mesmo tar: parts 01–05 intactas no repo; parts 06–08
  novas/alteradas (o workflow existente faz um decode + tar só, então o delta
  vai dentro do mesmo arquivo tar, sobrescrevendo os 4 assets alterados).
- Cache do service worker: `solis-v1.2`.
- Publicação = 4 pushes (aprovações), nesta ordem:
  1. `parts/part-06.b64` (4.000.000 B)
  2. `parts/part-07.b64` (4.000.000 B)
  3. `parts/part-08.b64` (3.763.116 B)
  4. `index.html` + `sw.js` + `assets-manifest.json` + `README.md`
     (~1,05 MB) — dispara o workflow com o site completo.
- Link: https://desousarenan231-arch.github.io/Solis/

## Atualização v30 falas do boss (2026-12-30, preparada localmente)

- Fonte: `Sombra_Vazia_v30_falas_do_boss_0_dsdp.html` (~29,5 MB) com branding
  SOLIS (título, h2 oculto, tela de carregamento igual à publicada) e mídia
  externalizada byte a byte (231 imagens incl. 12 AVIF do boss, 14 áudios MP3
  — 8 da arena + 6 falas novas do boss —, 87 blocos svb-*): `index.html`
  1.003.958 B (gzip ~343 KB).
- Assets: 333 arquivos (21.589.755 B); vs. v29 publicada: 327 inalterados
  (mesmos nomes), 0 alterados, 6 novos (`assets/snd-v30-001..006.mp3`,
  135.630 B no total), 0 removidos.
- Delta emendado no mesmo tar: parts 01–07 intactas no repo; só
  `parts/part-08.b64` muda (3.958.360 B).
- Cache do service worker: `solis-v1.3`.
- Publicação = 2 pushes (aprovações), nesta ordem:
  1. `parts/part-08.b64` (3.958.360 B)
  2. `index.html` + `sw.js` + `assets-manifest.json` + `README.md`
     (~1,05 MB) — dispara o workflow com o site completo.
- Link: https://desousarenan231-arch.github.io/Solis/

## Correção falas do boss no iPhone (2026-12-30)
Cache solis-v1.4, index network-first, preload/retry do áudio do boss e legenda desacoplada do áudio. Assets inalterados.

## Atualização v1.7 (2027-01-02)
Mesma atualização do Android v1.7 publicada no iPhone/web: index novo + 357 assets (280 inalterados, 77 novos, 47 antigos sem referência), cache `solis-v1.7`. Link: https://desousarenan231-arch.github.io/Solis/

## Correção iPhone tela de ZIPs (2027-01-02)
Chefe testou no iPhone e caiu em "Escolher os ZIPs / Falta: assets_parte1.zip"
mesmo com 357/357 assets no ar. Causa: o carregador fazia uma única passada
de fetch sem retry, não guardava no IndexedDB o que baixava do servidor e
qualquer falha individual de rede/cache no Safari caía direto no seletor.
Correção: até 5 passadas com espera crescente, cache-bust nas retentativas,
timeout por arquivo, 3 downloads por vez, assets baixados guardados no
IndexedDB, service worker com match exato de URL e update forçado com
recarregamento único ao trocar de versão. Cache `solis-v1.8`. Assets
inalterados (357/357). Simulação local com 120 falhas de rede injetadas:
100%, jogo abriu, seletor de ZIPs nunca exibido. Teste em iPhone real
pendente — abrir no Safari (não dentro do WhatsApp).
