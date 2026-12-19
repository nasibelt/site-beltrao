# Site Beltrão Engenharia de Estruturas

Site estático: só HTML, CSS e um pouco de JavaScript. Não precisa de servidor.
Para ver, dê dois cliques em `index.html`.

## Pastas

| Pasta / arquivo | O que tem |
|---|---|
| `index.html`, `sobre.html`, `servicos.html`, `obras.html`, `artigos.html`, `programas.html`, `downloads.html`, `contato.html` | As páginas |
| `artigos/` | Um arquivo por artigo (`modelo-texto.html` e `modelo-poesia.html` são modelos) |
| `programas/` | Uma página por programa (`modelo-programa.html` é o modelo) |
| `downloads/` | Os arquivos dos programas para baixar |
| `imagens/` | Logo (`logo.png`, recortado do logo original). Os originais `logo-original.jpg` e `.cdr` ficam só neste computador, fora do GitHub |
| `imagens/obras/` | Fotos das obras |
| `css/estilo.css` | Cores e aparência (as cores ficam no topo do arquivo) |
| `js/site.js` | Menu do celular, filtros e ampliação de fotos |

Para editar, use um editor de texto simples, como o Bloco de Notas ou, melhor, o VS Code.
Salve sempre em UTF-8.

## Acrescentar uma obra

1. Coloque a foto em `imagens/obras/`, com nome sem espaços nem acentos, ex.: `ed-aurora.jpg`.
   Fotos com uns 1200 px de largura são suficientes.
2. Abra `obras.html`. Logo antes da lista há um bloco modelo entre `<!--` e `-->`.
   Copie o trecho `<figure> ... </figure>`, cole na posição desejada e troque foto, nome, cidade e descrição.
3. Em `data-categoria`, use `comercial`, `edificio` ou `residencia`.

## Publicar um artigo

1. Em `artigos/`, copie `modelo-texto.html` (ou `modelo-poesia.html`) com um nome novo, ex.: `artigos/numero-de-ouro.html`.
2. Troque título, data, categoria e o texto.
   Na poesia, cada estrofe fica num `<p class="poema">` e as quebras de linha ficam como digitadas.
3. Em `artigos.html`, copie o bloco modelo `<article> ... </article>` para o topo da lista e ajuste.
   Categorias: `engenharia`, `matematica`, `historia`, `poesia`, `outros`.
4. Apague os dois cartões marcados “Modelo – apagar” quando publicar o primeiro artigo de verdade.
   Os arquivos modelo podem ficar na pasta, para servir de base.

Para criar uma categoria nova, acrescente um botão em `artigos.html`
(`<button type="button" data-filtro="filosofia" aria-pressed="false">Filosofia</button>`)
e use `data-categoria="filosofia"` nos artigos.

## Acrescentar um programa em Programas

A aba Programas apresenta os programas de uso interno do escritório (sem download) e o Septk, o único distribuído.

1. Em `programas/`, copie `modelo-programa.html` com o nome do programa, ex.: `programas/vigamix.html`. O aviso de uso interno já vem no modelo.
2. Preencha a descrição e o manual. O símbolo vai em `imagens/programas/nome.svg` (ou .png) e as figuras do manual em `imagens/programas/nome/`.
3. Em `programas.html`, copie o bloco modelo do cartão para a lista e ajuste.

## Acrescentar um programa em Downloads

1. Coloque o arquivo em `downloads/` (de preferência `.zip`, até 25 MB por arquivo).
2. Em `downloads.html`, copie o bloco modelo e ajuste nome, descrição, versão, data e o nome do arquivo.
3. Apague o cartão “Modelo – apagar”.

Programas com mais de 25 MB (como o instalador do Septk) não vão na pasta `downloads/`: publique-os como **Release** no GitHub (repositório → Releases → Draft a new release, anexe o instalador) e, no botão Baixar, use o endereço do arquivo do Release, no formato `https://github.com/nasibelt/site-beltrao/releases/download/TAG/NOME-DO-ARQUIVO`.

## Instagram

Em `contato.html` há um bloco pronto do Instagram, escondido. Troque `SEU_PERFIL` pelo perfil e apague `oculto` em `class="oculto"`.

Ao ativar o Instagram ou incluir um formulário no site, atualize também a política de privacidade (`privacidade.html`): o que é coletado e a data da última atualização.

## Publicar na internet (Cloudflare Pages, gratuito)

1. Crie uma conta em https://dash.cloudflare.com.
2. Vá em **Workers & Pages → Create → Pages → Upload assets** (enviar arquivos).
3. Dê um nome ao projeto (ex.: `beltrao`) e arraste **o conteúdo desta pasta** (o `index.html` precisa ficar na raiz).
   Não envie este `LEIA-ME.md` nem os arquivos `imagens/logo-original.*`.
4. O site fica em `https://beltrao.pages.dev`. Confira tudo.
5. Em **Custom domains**, acrescente `www.beltrao.com.br`. A Cloudflare mostra um registro **CNAME**.
6. No Registro.br, em **beltrao.com.br → DNS → Editar zona**, crie o registro:
   `www` → CNAME → `beltrao.pages.dev`.
   Remova antes o registro antigo do `www` que aponta para o Google Sites (`ghs.googlehosted.com`).
7. Em algumas horas o www passa a abrir o site novo, com HTTPS automático.
   Para que `beltrao.com.br` (sem www) também funcione, crie no Registro.br um redirecionamento para `www.beltrao.com.br`
   ou transfira o DNS para a Cloudflare.

Para atualizar depois: entre no projeto na Cloudflare, **Create deployment** e envie a pasta de novo.

## Estatísticas

- Visitas: em [dash.cloudflare.com](https://dash.cloudflare.com), menu Analytics > Web analytics, site beltrao.com.br.
- Páginas novas precisam do mesmo código da Cloudflare logo antes de `</body>` (copie a linha `<!-- Cloudflare Web Analytics -->…` de qualquer página).
- Downloads do Septk: no GitHub, em Releases, o contador de cada arquivo do release (ou `gh api repos/nasibelt/site-beltrao/releases/tags/septk-1.0.0`).
