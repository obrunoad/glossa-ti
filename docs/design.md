# Direção visual do Glossa TI

O site é a estante da biblioteca do campus. Os termos são livros na estante, o termo escolhido abre num livro sobre a mesa e a busca fica num bloco de notas ao lado. As cores vêm do IFSC São José: verde dos guarda-corpos, tijolo aparente e concreto.

As ilustrações dos livros, do livro aberto e do bloco de notas são imagens recortadas com fundo transparente, em `img/`. **Todo texto continua sendo HTML** colocado por cima delas, para funcionar com leitor de tela, busca e A+/A−.

## Arquivos de imagem

| Arquivo | Uso |
|---|---|
| `img/cabecalho/campus-1.webp` a `campus-4.webp` | Fotos do campus que se alternam no cabeçalho |
| `img/livros/livro-02.webp`, `03`, `04`, `06`, `07`, `09`, `10`, `12` | As 8 lombadas da estante (dados em `js/lombadas.js`) |
| `img/livro-aberto-horizontal.webp` | Livro aberto no computador (proporção 1106 × 838) |
| `img/livro-aberto-vertical.webp` | Livro aberto na janela do celular (proporção 838 × 1106) |
| `img/bloco-notas.webp` | Bloco de notas da busca (proporção 826 × 1071) |

Os arquivos `img/hero-ifsc.jpg` e `img/livros/livro-01.webp`, `05`, `08` e `11` não são usados e devem ser apagados. Os quatro livros grossos foram descartados porque ocupam espaço demais e a etiqueta deles é pequena.

## Princípios

1. Materiais foscos e iluminação uniforme. Sombras curtas e suaves.
2. Toda palavra visível é HTML. Imagens decorativas têm `alt=""`.
3. Movimento curto e com propósito. Só o carrossel e as fotos do cabeçalho se movem sozinhos, e ambos param com `prefers-reduced-motion` ou com "Pausar animações".
4. Contraste AA (4.5:1) em todo texto.

## Proibido

Brilho, glow, neon, reflexo, gradientes chamativos, sombras longas, emojis, ícones decorativos, texto pequeno em caixa alta acima de títulos, parágrafos em caixa alta, rodapé decorativo, menu de navegação e ícone de usuário.

## Cores

```
--verde-escuro: #1F4D2B    --verde: #2E7D3A          --verde-claro: #DCEBD6
--tijolo: #A9522A          --tijolo-escuro: #7E3B1D
--concreto: #7D7B76        --concreto-claro: #ECEAE5
--madeira-clara: #9A6A45   --madeira: #7A4C2F        --madeira-escura: #4F2F1C
--papel: #FBF6EA           --papel-borda: #E3D6BA    --dourado: #C9A55A
--texto: #1C1C1A           --texto-suave: #5E5240    --foco: #F2B705
```

## Tipografia

- Títulos, nomes dos livros e nome do termo: `Georgia, "Times New Roman", serif`.
- Texto corrido e botões: `system-ui, "Segoe UI", Roboto, Arial, sans-serif`.
- Nomes em grafia normal, sem caixa alta.
- A+/A− muda o tamanho no `<html>`: 100%, 112,5% e 125%.

## Layout no computador (a partir de 1100px)

```
┌──────────────────────── cabeçalho com fotos do campus ────────────────────────┐
├── estante ──┬──────────────── carrossel 3D em anel ──────────────────────────┤
│ colada à    ├──────────────── livro aberto ────────────────┬── bloco de notas ─┤
│ esquerda,   │                                              │  busca, recentes  │
│ 100vh       │                                              │  e A–Z            │
```

- Grid de três colunas: `380px minmax(0, 1fr) 320px`, sem margem externa. Linhas: carrossel, depois livro aberto e bloco de notas, e uma última linha vazia (`1fr`) que absorve a altura da estante, para não sobrar espaço entre os blocos da direita.
- **Estante:** começa logo abaixo do cabeçalho, colada na borda esquerda da janela, sem margem, ocupando a altura total da janela (100vh) em todas as linhas do grid, com `position: sticky; top: 0` e rolagem interna própria. Ela é a "barra de funcionalidades" do site.
- **Carrossel:** na área à direita da estante, ocupando as duas colunas de conteúdo (acima do livro aberto e do bloco de notas). Fica numa camada própria (`position: relative; z-index: 1`) para que os cards do fundo do anel não sejam encobertos pelos blocos de baixo.
- **Livro aberto:** no centro, com 24px de espaço em volta.
- **Bloco de notas:** à direita, `position: sticky; top: 16px`, com 16px de margem da borda direita.

## Layout intermediário (821px a 1099px)

Duas colunas: estante de 320px à esquerda, com a mesma regra do computador (logo abaixo do cabeçalho, 100vh, sticky e rolagem própria), e, à direita, empilhados sem espaço entre eles: o carrossel (cards de 180px), o bloco de notas compacto e o livro aberto.

## Layout no celular (até 820px)

Cabeçalho, carrossel 3D menor, bloco de notas compacto (só a busca e uma linha de letras com rolagem horizontal) e a estante ocupando a largura toda e a maior parte da tela. Ao tocar num livro, ele balança e o termo abre na janela (`<dialog>`) com o livro aberto vertical. Tocar fora ou o botão "Fechar" fecha a janela.

## Cabeçalho

- Altura de 170px no computador e 140px no celular.
- As quatro fotos `img/cabecalho/campus-*.webp` ficam empilhadas e se alternam por troca de opacidade (fade de 1,2s) a cada 7 segundos, em ordem.
- Com animações pausadas ou `prefers-reduced-motion`, fica só a primeira foto, sem troca.
- Por cima das fotos, uma camada `--verde-escuro` com 80% de opacidade.
- À esquerda: "Glossa TI" em serifa branca (2.6rem) e a frase do site em branco com 85% de opacidade.
- À direita: a barra de acessibilidade com botões de contorno branco fino e raio de 8px. No celular, ela desce para baixo do título.

## Carrossel 3D em anel

- Faixa à direita da estante (no celular, logo abaixo do cabeçalho), com 340px de altura no computador e no intermediário e 250px no celular. Fundo `--concreto-claro`.
- Os 17 termos com vídeo ficam dispostos num anel 3D:
  - O palco tem `perspective: 1400px`. O anel usa `transform-style: preserve-3d`.
  - Cada card fica em `rotateY(i × 360° / 17) translateZ(R)`, com R calculado pela largura do card: `R = (largura / 2) / tan(π / 17)`. Card de 220px no computador, 180px no intermediário e 150px no celular.
  - Para mostrar o card `n` na frente, o anel gira até `rotateY(−n × 360° / 17)`, com transição de 900ms em `cubic-bezier(.2, .8, .2, 1)`.
- O giro é no sentido horário visto de cima: o card da frente sai para a direita e o próximo chega pela esquerda.
- O card da frente fica com opacidade 1 e toca o vídeo uma vez (`muted`, `playsinline`, sem `loop`). Ao terminar (`ended`), o anel avança para o próximo. Depois do último, volta ao primeiro.
- Os outros cards mostram o primeiro quadro do vídeo como capa (`preload="metadata"` e `src` com `#t=0.5`), sem tocar. A opacidade cai com a distância da frente (até 0,35) e o brilho fica um pouco reduzido. Os cards do fundo ficam visíveis através do anel, porque o efeito de profundidade depende disso.
- Os nomes dos cards usam `backface-visibility: hidden` (com `transform-style: preserve-3d` no card e no botão), para que o texto dos cards de costas não apareça invertido. O esmaecimento por distância fica nos filhos do card (fundo, borda, vídeo e nome), porque `opacity` ou `filter` no próprio card achatariam o 3D e anulariam o `backface-visibility`.
- Visual do card: fundo `--papel`, borda de 1px `--papel-borda`, raio de 12px. Vídeo em 16:9 com raio de 8px e nome do termo em serifa embaixo. O card da frente ganha borda de 2px `--tijolo`.
- Controles "Anterior", "Pausar/Retomar" e "Próximo" alinhados à direita do título da faixa. Pausa com mouse em cima ou foco no carrossel. Setas ← → com foco no carrossel.
- Com animações pausadas ou `prefers-reduced-motion`: sem autoplay, e o giro é instantâneo (sem transição).
- Clicar num card abre o termo.

## Estante

- Moldura de madeira em CSS, como está hoje: bordas `--madeira-escura`, laterais com gradiente da madeira e veios sutis, fundo interno escuro e tábuas de prateleira com 14 a 16px.
- O título "Estante de termos" fica no topo, em serifa `#F3E6D3`.
- Os livros ficam empilhados em prateleiras de 5.

### Livro

- Cada livro é um `<button>` com:
  - `<img alt="">` da lombada, com largura de 100% da coluna da pilha (cerca de 300px no computador) e altura proporcional (`aspect-ratio` vindo de `proporcao` em `js/lombadas.js`);
  - uma **etiqueta HTML** posicionada por cima da etiqueta da imagem;
  - o selo "LIBRAS" quando o termo tem vídeo.
- **Escolha da lombada:** para o termo de índice `i` na ordem alfabética, use `LOMBADAS[(i * 5) % 8]`. Isso percorre as 8 lombadas sem repetir duas vizinhas.
- Quando `Math.floor(i / 8)` for ímpar, espelhe só a imagem (`transform: scaleX(-1)` no `<img>`) e espelhe também a posição da etiqueta: `esquerda = 100 − esquerda − largura`.
- Recuo horizontal de `(i * 7) % 15` px, para a pilha parecer natural.
- **Etiqueta HTML:**
  - mesmo centro e mesma altura da etiqueta da imagem (porcentagens de `js/lombadas.js`);
  - largura mínima igual à da etiqueta da imagem, podendo crescer até 62% da largura do livro para caber nomes longos, sempre centralizada no mesmo ponto;
  - fundo `--papel`, borda de 1px `--dourado`, raio de 4px, nome em serifa `--texto` de 0.95rem (0.82rem para nomes com mais de 14 letras), em uma linha.
- **Selo LIBRAS:** pílula `--dourado` com texto `--madeira-escura` em 0.62rem, logo depois da etiqueta, sem sair da lombada.

### Estados do livro

- Hover e foco: `translateX(14px)` e `filter: drop-shadow(4px 4px 6px rgba(0, 0, 0, .35))`.
- Escolhido (`aria-current="true"`): `translateX(26px)` e sombra um pouco maior.
- Foco visível: contorno de 3px `--foco` em volta do botão.
- Clique: `.esta-balancando`, animação de 450ms (−2°, +1,5° e para na posição de escolhido).

## Livro aberto (computador)

- Fundo: `img/livro-aberto-horizontal.webp`, `background-size: 100% 100%`, num contêiner com `aspect-ratio: 1106 / 838`, largura de 100% da coluna central e altura mínima de 520px.
- Por cima, duas áreas de conteúdo posicionadas em porcentagem do contêiner:
  - **Página esquerda:** esquerda 9%, topo 9%, largura 36%, altura 82%. Contém, alinhado ao topo da página, o vídeo em LIBRAS (raio de 6px) ou o aviso "Tradução para LIBRAS em andamento" num quadro tracejado `--texto-suave`. Logo abaixo, as fontes em 0.85rem.
  - **Página direita:** esquerda 55%, topo 9%, largura 35%, altura 82%. Contém o nome em serifa `--verde-escuro` (2rem), o resumo em 1.05rem, os botões "Ouvir" (preenchido `--verde-escuro`) e "Ver explicação completa" (contorno), a explicação expandida, a avaliação e a sugestão. Se o conteúdo passar da altura, a rolagem fica dentro da página (`overflow-y: auto`), com barra fina.
- Troca de termo: fade de 200ms no conteúdo. A imagem do livro não muda.
- Entrada inicial: opacidade de 0 a 1 com `rotateY(−8deg)` até 0 em 450ms.

## Livro aberto (janela do celular)

- `<dialog>` com largura de `min(94vw, 520px)` e fundo `img/livro-aberto-vertical.webp` em `aspect-ratio: 838 / 1106` (`background-size: 100% 100%`).
- **Página de cima:** esquerda 7%, topo 7%, largura 86%, altura 41%, com o vídeo ou o aviso.
- **Página de baixo:** esquerda 7%, topo 55%, largura 86%, altura 36%, com o nome, o resumo, os botões, as fontes, a avaliação e a sugestão, com rolagem interna.
- Botão "Fechar" no canto superior direito, por fora da página, com fundo `--papel`.
- Fundo atrás escurecido: `rgba(25, 18, 10, .6)`.

## Bloco de notas

- Fundo `img/bloco-notas.webp`, `background-size: 100% 100%`, num contêiner com `aspect-ratio: 826 / 1071` e 320px de largura no computador.
- Área de conteúdo: esquerda 17%, direita 7%, topo 12%, base 5%, à direita da margem vermelha da folha.
- Conteúdo, nesta ordem:
  1. "Buscar termo" em serifa `--verde-escuro`.
  2. O campo de busca com fundo transparente e só uma linha inferior de 2px `--verde-escuro`, como quem escreve na folha.
  3. "Pesquisas recentes" e os chips como pequenas anotações sublinhadas.
  4. "Todas" e as 26 letras de A a Z em grade de 6 colunas, com botões de 38px, fundo `--papel`, borda de 1px `--papel-borda` e raio de 6px. As letras sem termos ficam desabilitadas e com 40% de opacidade, como no protótipo. A letra ativa fica com fundo `--verde-escuro` e texto branco.
- **No celular:** o bloco fica compacto, com cerca de 170px de altura, usando a mesma imagem com `background-size: 100% auto` e `background-position: top`. Mostra só a busca e uma linha com rolagem horizontal contendo "Todas" e as letras que têm termos.

## Movimento

- Durações de 200 a 450ms (carrossel: 900ms) com `cubic-bezier(.2, .8, .2, 1)`.
- Livros entram em cascata: atraso de `calc(var(--ordem) * 35ms)`, subindo 8px com opacidade.
- Tudo desligado com `prefers-reduced-motion: reduce` ou `.animacoes-pausadas`.

## Alto contraste (escuro com formas visíveis)

O objetivo é atender pessoas com baixa visão sem que a página vire um preto liso:

- Fundo da página `#000`, texto `#FFF`, links e foco `#FFD400`.
- Cabeçalho: sem fotos, fundo `#000` com borda inferior de 3px `#FFF`.
- Estante: fundo `#111`, bordas e prateleiras em `#FFF` com 2px.
- Livros: imagens em `filter: grayscale(1) brightness(.55)`, para as formas continuarem visíveis. Etiquetas HTML com fundo `#000`, texto `#FFF` e borda de 2px `#FFD400`.
- Livro aberto e janela: a imagem fica escondida e entram duas caixas `#000` com borda de 2px `#FFF` no mesmo lugar das páginas, separadas por uma linha `#FFF`.
- Bloco de notas: a imagem fica escondida e entra uma caixa `#000` com borda de 2px `#FFF`. Letras com borda `#FFF`; a ativa fica com fundo `#FFD400` e texto `#000`.
- Carrossel: cards `#000` com borda de 2px `#FFF`. O da frente tem borda `#FFD400`.
- Sem sombras, texturas nem transparências.

## Toque e teclado

- Alvos de toque de pelo menos 44px no celular.
- Tab percorre, nesta ordem: barra de acessibilidade, carrossel, estante, livro aberto e bloco de notas.
