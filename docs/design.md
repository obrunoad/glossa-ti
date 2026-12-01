# Direção visual do Glossa TI

O site é a estante da biblioteca do campus. Os termos são livros, o termo aberto é um livro aberto e as cores vêm do IFSC São José: verde dos guarda-corpos, tijolo aparente e concreto. As imagens de referência ficam fora do repositório, em `ProjetoGlosario/Claude outputs/referencias/`, e servem só como guia de estilo. O texto delas não é usado.

## Princípios

1. Materiais foscos e iluminação uniforme. Sombras curtas e suaves.
2. Toda palavra visível é texto HTML, nunca imagem. O nome do termo precisa funcionar com leitor de tela, busca e A+/A−.
3. Movimento curto e com propósito: mostrar que algo foi escolhido ou abriu. Nada se move sozinho, exceto o carrossel.
4. Leitura antes de enfeite. Contraste AA (4.5:1) em todo texto.

## Proibido

Brilho, glow, neon, reflexo, gradientes chamativos, sombras longas, efeito 3D exagerado, emojis, ícones decorativos, texto pequeno em caixa alta acima de títulos, parágrafos em caixa alta, rodapé decorativo, menu de navegação e ícone de usuário.

## Cores

```
--verde-escuro: #1F4D2B    --verde: #2E7D3A          --verde-claro: #DCEBD6
--tijolo: #A9522A          --tijolo-escuro: #7E3B1D  --tijolo-claro: #F1C9AE
--concreto: #7D7B76        --concreto-claro: #ECEAE5
--madeira-clara: #9A6A45   --madeira: #7A4C2F        --madeira-escura: #4F2F1C
--papel: #FBF6EA           --papel-borda: #E3D6BA    --dourado: #C9A55A
--texto: #1C1C1A           --texto-suave: #5E5240    --foco: #F2B705
```

As lombadas dos livros alternam, pela ordem alfabética, entre verde-escuro, verde, tijolo, tijolo-escuro e concreto.

## Tipografia

- Títulos, nomes dos livros e nome do termo: `Georgia, "Times New Roman", serif`.
- Texto corrido e botões: `system-ui, "Segoe UI", Roboto, Arial, sans-serif`.
- Nomes dos livros em grafia normal, sem caixa alta, para facilitar a leitura de pessoas com dislexia.
- Escala base de 16px, com o A+/A− mudando o tamanho no `<html>` (100%, 112,5% e 125%).

## Cabeçalho

- Faixa com a foto `img/hero-ifsc.jpg` ao fundo (`background-size: cover`, posição central) e uma camada verde-escuro de 82% por cima, para garantir a legibilidade.
- Altura de cerca de 150px no computador e 130px no celular.
- À esquerda: "Glossa TI" em serifa branca (2.6rem) e, abaixo, a frase do site em branco com 85% de opacidade.
- À direita: a barra de acessibilidade com três botões de contorno branco fino, raio de 8px e fundo transparente. Ao passar o mouse, fundo branco com 15% de opacidade.
- No celular, a barra desce para baixo do título, numa linha.

## Estante

- Moldura de madeira de nogueira: bordas em `--madeira-escura`, laterais com gradiente horizontal da madeira e veios sutis feitos com `repeating-linear-gradient` de baixa opacidade.
- Fundo de cada prateleira mais escuro, com sombra interna no topo, como o fundo de um armário.
- Tábua de cada prateleira com 14 a 16px de altura, gradiente de `--madeira-clara` para `--madeira-escura` e sombra curta embaixo.
- No topo da estante, dentro da moldura, ficam a busca, o filtro A–Z e as pesquisas recentes, em fundo `--papel` com raio de 10px, como uma ficha de catálogo.

### Livro

- Deitado, com cerca de 58px de altura no computador e 62px no celular. Largura entre 86% e 98% e recuo de 0 a 12px, variando pelo índice para a pilha parecer natural.
- Lombada em tecido fosco: cor da lombada mais uma trama sutil (gradiente repetido de 1px com 4% de opacidade), luz de 12% no topo e sombra de 20% na base.
- Duas faixas douradas finas (2px e 1px) perto de **cada** ponta da lombada.
- Etiqueta creme no centro: fundo `--papel`, borda de 1px `--dourado`, raio de 3px, nome em serifa `--texto` de 1rem.
- Selo "LIBRAS" depois da etiqueta: pílula `--dourado` com texto `--madeira-escura` em 0.65rem.
- Borda das páginas na ponta direita: faixa de 10px com listras creme horizontais e sombra interna.
- Raio de 4px no lado da lombada e de 2px no lado das páginas. Sombra de 3px 3px 0 com 25% de opacidade.

### Estados do livro

- Hover e foco: `translateX(12px)` e sombra um pouco maior.
- Escolhido (`aria-current="true"`): `translateX(22px)` e sombra de 8px 8px 16px com 35% de opacidade.
- Foco visível: anel de 3px `--foco`.
- Clique: classe `.esta-balancando` com animação de 450ms (pequena inclinação de −2° e depois +1,5°, até parar na posição de escolhido).

## Carrossel

- Cards de 200px de largura, fundo `--papel`, borda de 1px `--papel-borda`, raio de 12px e sombra de 0 4px 10px com 8% de opacidade.
- Vídeo no topo, em 16:9, com raio de 8px e margem interna de 10px. Abaixo, o nome do termo em serifa de 1rem.
- Card ativo: borda de 2px `--tijolo`.
- Os botões Anterior, Pausar e Próximo ficam pequenos, com contorno `--verde-escuro`, alinhados à direita do título da seção.

## Livro aberto (painel no computador, janela no celular)

- Capa verde-escuro visível em volta das páginas: borda de 10 a 12px, raio de 12px e sombra de 0 14px 28px com 18% de opacidade.
- Duas páginas `--papel` com textura sutil e uma sombra suave na dobra central (gradiente vertical escurecendo junto ao meio).
- Nas laterais externas, a borda das páginas empilhadas: duas ou três linhas finas `--papel-borda` deslocadas.
- Página esquerda: o vídeo em LIBRAS com raio de 8px ou o aviso "Tradução para LIBRAS em andamento" num quadro tracejado `--texto-suave`.
- Página direita: nome do termo em serifa `--verde-escuro` (2.2rem), resumo em 1.1rem com altura de linha 1.55, botões "Ouvir" (preenchido `--verde-escuro`) e "Ver explicação completa" (contorno), e as fontes em 0.85rem `--texto-suave` acima de uma linha fina.
- A explicação expandida, a avaliação e a sugestão continuam na página direita, com rolagem interna se o conteúdo passar da altura.
- No celular, a janela tem 92vw de largura máxima e as páginas ficam empilhadas (vídeo em cima, texto embaixo), com a divisória na horizontal. Fundo atrás escurecido com `rgba(25, 18, 10, 0.6)` e botão "Fechar" no canto superior direito.

## Movimento

- Durações de 200 a 450ms com `cubic-bezier(.2, .8, .2, 1)`.
- Entrada dos livros em cascata: atraso de `calc(var(--ordem) * 35ms)`, subindo 8px com opacidade.
- O livro aberto entra com opacidade de 0 a 1 e um leve `rotateY(-10deg)` até 0, em 450ms.
- A troca de termo faz um fade curto de 200ms.
- Com `prefers-reduced-motion: reduce` ou `.animacoes-pausadas`, todas as animações e transições ficam desligadas.

## Alto contraste

Fundo preto, texto branco e madeira e lombadas em cinza-escuro com borda branca. Etiquetas dos livros em fundo preto com texto branco. Links e foco em amarelo `#FFD400`. Sem texturas nem sombras.

## Layout

- Acima de 820px: grid com estante de 360px à esquerda (fixa ao rolar) e conteúdo à direita, com o carrossel em cima e o livro aberto embaixo. Largura máxima total de 1440px, centralizada.
- Até 820px: cabeçalho, carrossel, estante ocupando a largura toda e a janela de livro aberto ao tocar num livro.
- Alvos de toque de pelo menos 44px.
