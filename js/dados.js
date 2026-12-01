const CANAL_LIBRAS = {
  nome: "glossario phb (IFSC)",
  url: "https://www.youtube.com/@glossariophb100"
};

const TERMOS = [
  {
    id: "algoritmo",
    nome: "Algoritmo",
    video: "videos/algoritmo.mp4",
    videoOrigem: "https://www.youtube.com/watch?v=0xcTC9jTltg",
    conceitos: [
      {
        resumo: "Uma sequência de passos para resolver um problema, como uma receita de bolo.",
        explicacao: "Um algoritmo descreve, em ordem, o que precisa ser feito para chegar a um resultado. Na computação, ele é escrito em uma linguagem de {programacao|programação} para que o computador consiga seguir as instruções. Os passos precisam ser claros e ter um fim.",
        exemplo: "O passo a passo que um aplicativo segue para colocar uma lista de nomes em ordem alfabética é um algoritmo."
      }
    ],
    fontes: [
      { titulo: "MDN Web Docs: Algoritmo", url: "https://developer.mozilla.org/pt-BR/docs/Glossary/Algorithm" }
    ]
  },
  {
    id: "api",
    nome: "API",
    video: null,
    videoOrigem: null,
    conceitos: [
      {
        resumo: "Uma ponte que permite que dois programas conversem entre si.",
        explicacao: "API significa Interface de Programação de Aplicações. Ela define como um {software} pode pedir informações ou serviços a outro, sem precisar saber como o outro funciona por dentro. Muitas APIs funcionam pela {internet}, consultando um {servidor}.",
        exemplo: "Quando um site de viagens mostra a previsão do tempo, ele busca esses dados pela API de um serviço de meteorologia."
      }
    ],
    fontes: [
      { titulo: "MDN Web Docs: API", url: "https://developer.mozilla.org/pt-BR/docs/Glossary/API" }
    ]
  },
  {
    id: "backup",
    nome: "Backup",
    video: null,
    videoOrigem: null,
    conceitos: [
      {
        resumo: "Uma cópia de segurança dos seus arquivos, para não perdê-los.",
        explicacao: "Fazer backup é copiar dados para outro lugar, como um HD externo ou a nuvem. Se o computador estragar ou um arquivo for apagado por engano, a cópia permite recuperar as informações. O ideal é fazer backups com frequência.",
        exemplo: "Antes de formatar o computador, Ana fez um backup das fotos em um pen drive."
      }
    ],
    fontes: [
      { titulo: "Wikipédia: Cópia de segurança", url: "https://pt.wikipedia.org/wiki/Cópia_de_segurança" }
    ]
  },
  {
    id: "banco-de-dados",
    nome: "Banco de dados",
    video: "videos/banco-de-dados.mp4",
    videoOrigem: "https://www.youtube.com/watch?v=Lm9ZFuHlx3Y",
    conceitos: [
      {
        resumo: "Um lugar organizado para guardar informações.",
        explicacao: "Um banco de dados armazena informações de forma estruturada, para que possam ser encontradas, alteradas e consultadas com rapidez. Normalmente ele fica em um {servidor} e é acessado por outros programas.",
        exemplo: "A biblioteca do campus guarda em um banco de dados todos os livros e quem pegou cada um emprestado."
      }
    ],
    fontes: [
      { titulo: "Wikipédia: Banco de dados", url: "https://pt.wikipedia.org/wiki/Banco_de_dados" }
    ]
  },
  {
    id: "bug",
    nome: "Bug",
    video: null,
    videoOrigem: null,
    conceitos: [
      {
        resumo: "Um erro no programa que faz ele funcionar de um jeito errado.",
        explicacao: "Bug é uma falha no código de um {software} que gera um comportamento inesperado, como travar, mostrar um valor errado ou fechar sozinho. Encontrar e corrigir bugs faz parte do trabalho de {programacao|programação}.",
        exemplo: "Um bug no aplicativo do banco fazia o saldo aparecer duas vezes na tela."
      }
    ],
    fontes: [
      { titulo: "Wikipédia: Falha (tecnologia)", url: "https://pt.wikipedia.org/wiki/Falha_(tecnologia)" }
    ]
  },
  {
    id: "cache",
    nome: "Cache",
    video: null,
    videoOrigem: null,
    conceitos: [
      {
        resumo: "Memória rápida que guarda coisas usadas com frequência.",
        explicacao: "O cache guarda uma cópia temporária de dados para que não precisem ser buscados de novo. O {navegador}, por exemplo, guarda imagens dos sites visitados para carregar a página mais rápido na próxima visita. Ele usa a {memoria|memória} do aparelho.",
        exemplo: "Depois de limpar o cache do navegador, o site demorou um pouco mais para abrir."
      }
    ],
    fontes: [
      { titulo: "MDN Web Docs: Cache", url: "https://developer.mozilla.org/pt-BR/docs/Glossary/Cache" }
    ]
  },
  {
    id: "firewall",
    nome: "Firewall",
    video: null,
    videoOrigem: null,
    conceitos: [
      {
        resumo: "Um porteiro digital que bloqueia acessos perigosos.",
        explicacao: "O firewall analisa o que entra e sai de uma {rede} ou de um computador e bloqueia o que não segue as regras definidas. Ele pode ser um {software} instalado no computador ou um equipamento de {hardware}.",
        exemplo: "O firewall da escola impede que os computadores acessem sites suspeitos."
      }
    ],
    fontes: [
      { titulo: "Wikipédia: Firewall", url: "https://pt.wikipedia.org/wiki/Firewall" }
    ]
  },
  {
    id: "hardware",
    nome: "Hardware",
    video: "videos/hardware.mp4",
    videoOrigem: "https://www.youtube.com/watch?v=wPmXuglX2_Q",
    conceitos: [
      {
        resumo: "A parte física do computador, que você pode tocar.",
        explicacao: "Hardware é o conjunto de peças e equipamentos de um computador: teclado, tela, processador, {memoria|memória} e cabos. Ele trabalha junto com o {software}, que diz ao hardware o que fazer.",
        exemplo: "O técnico trocou o hardware do notebook colocando um disco mais rápido."
      }
    ],
    fontes: [
      { titulo: "Wikipédia: Hardware", url: "https://pt.wikipedia.org/wiki/Hardware" }
    ]
  },
  {
    id: "internet",
    nome: "Internet",
    video: null,
    videoOrigem: null,
    conceitos: [
      {
        resumo: "Uma rede gigante que conecta computadores do mundo todo.",
        explicacao: "A internet é formada por milhões de {rede|redes} ligadas entre si. Ela permite trocar mensagens, acessar sites e assistir vídeos. Para abrir um site, o {navegador} pede as informações a um {servidor}.",
        exemplo: "Sem internet, Pedro não conseguiu enviar o trabalho pelo sistema da faculdade."
      }
    ],
    fontes: [
      { titulo: "MDN Web Docs: Internet", url: "https://developer.mozilla.org/pt-BR/docs/Glossary/Internet" }
    ]
  },
  {
    id: "login",
    nome: "Login",
    video: null,
    videoOrigem: null,
    conceitos: [
      {
        resumo: "Entrar em um sistema mostrando quem você é.",
        explicacao: "Fazer login é se identificar para usar um sistema, normalmente com usuário e senha. Assim o sistema sabe quem está acessando e mostra apenas as informações daquela pessoa.",
        exemplo: "Para ver as notas, o estudante faz login no portal com a matrícula e a senha."
      }
    ],
    fontes: [
      { titulo: "Wikipédia: Login", url: "https://pt.wikipedia.org/wiki/Login" }
    ]
  },
  {
    id: "navegador",
    nome: "Navegador",
    video: "videos/navegador.mp4",
    videoOrigem: "https://www.youtube.com/watch?v=HbsAT2bEXtg",
    conceitos: [
      {
        resumo: "Programa usado para abrir sites.",
        explicacao: "O navegador é o {software} que busca as páginas na {internet} e as mostra na tela. Ele lê o {html}, aplica o {css} e executa o {javascript} de cada site. Chrome e Firefox são exemplos.",
        exemplo: "Abra o navegador e digite o endereço do site do IFSC."
      }
    ],
    fontes: [
      { titulo: "MDN Web Docs: Navegador", url: "https://developer.mozilla.org/pt-BR/docs/Glossary/Browser" }
    ]
  },
  {
    id: "servidor",
    nome: "Servidor",
    video: "videos/servidor.mp4",
    videoOrigem: "https://www.youtube.com/watch?v=9_jS-lVqDvw",
    conceitos: [
      {
        resumo: "Um computador que fica ligado o tempo todo entregando informações para outros.",
        explicacao: "Um servidor recebe pedidos de outros computadores pela {rede} e responde com o que foi pedido, como uma página, um arquivo ou dados de um {banco-de-dados|banco de dados}. A palavra também pode se referir ao {software} que faz esse trabalho.",
        exemplo: "Quando muitas pessoas acessam o site ao mesmo tempo, o servidor pode ficar lento."
      }
    ],
    fontes: [
      { titulo: "MDN Web Docs: Servidor", url: "https://developer.mozilla.org/pt-BR/docs/Glossary/Server" }
    ]
  },
  {
    id: "software",
    nome: "Software",
    video: "videos/software.mp4",
    videoOrigem: "https://www.youtube.com/watch?v=87OhUqs3hpc",
    conceitos: [
      {
        resumo: "Os programas que fazem o computador funcionar.",
        explicacao: "Software é o conjunto de instruções que diz ao {hardware} o que fazer. Sistemas operacionais, aplicativos e jogos são softwares. Eles são criados por meio da {programacao|programação}.",
        exemplo: "O editor de texto que você usa para escrever trabalhos é um software."
      }
    ],
    fontes: [
      { titulo: "Wikipédia: Software", url: "https://pt.wikipedia.org/wiki/Software" }
    ]
  },
  {
    id: "variavel",
    nome: "Variável",
    video: "videos/variavel.mp4",
    videoOrigem: "https://www.youtube.com/watch?v=YdB0u_IxIDY",
    conceitos: [
      {
        resumo: "Uma caixinha com nome que guarda um valor no programa.",
        explicacao: "Na {programacao|programação}, uma variável é um nome que aponta para um valor guardado na {memoria|memória}. Esse valor pode mudar enquanto o programa roda, por isso o nome variável.",
        exemplo: "Em um jogo, a variável pontos começa em zero e aumenta a cada acerto."
      }
    ],
    fontes: [
      { titulo: "MDN Web Docs: Variável", url: "https://developer.mozilla.org/pt-BR/docs/Glossary/Variable" }
    ]
  },
  {
    id: "wi-fi",
    nome: "Wi-Fi",
    video: null,
    videoOrigem: null,
    conceitos: [
      {
        resumo: "Conexão com a internet sem fio.",
        explicacao: "Wi-Fi é uma tecnologia que usa ondas de rádio para ligar aparelhos a uma {rede} sem cabos. Normalmente um roteador recebe a {internet} e a distribui pelo Wi-Fi para celulares e computadores próximos.",
        exemplo: "O celular se conectou ao Wi-Fi da biblioteca para baixar o material da aula."
      }
    ],
    fontes: [
      { titulo: "Wikipédia: Wi-Fi", url: "https://pt.wikipedia.org/wiki/Wi-Fi" }
    ]
  },
  {
    id: "html",
    nome: "HTML",
    video: "videos/html.mp4",
    videoOrigem: "https://www.youtube.com/watch?v=W4FPhzFIwSw",
    conceitos: [
      {
        resumo: "A linguagem que monta a estrutura de uma página na internet.",
        explicacao: "HTML significa Linguagem de Marcação de Hipertexto. Ele indica o que é título, parágrafo, imagem ou {link} em uma página. O {navegador} lê o HTML e mostra o conteúdo, e o {css} cuida da aparência.",
        exemplo: "Para criar um título na página, usamos a marcação h1 do HTML."
      }
    ],
    fontes: [
      { titulo: "MDN Web Docs: HTML", url: "https://developer.mozilla.org/pt-BR/docs/Glossary/HTML" }
    ]
  },
  {
    id: "css",
    nome: "CSS",
    video: "videos/css.mp4",
    videoOrigem: "https://www.youtube.com/watch?v=VhL_5wQE7sc",
    conceitos: [
      {
        resumo: "A linguagem que define a aparência de uma página: cores, tamanhos e posições.",
        explicacao: "CSS significa Folhas de Estilo em Cascata. Enquanto o {html} organiza o conteúdo, o CSS decide como ele aparece na tela: cor do texto, fonte, espaçamento e animações.",
        exemplo: "Com uma linha de CSS, todos os títulos do site ficaram verdes."
      }
    ],
    fontes: [
      { titulo: "MDN Web Docs: CSS", url: "https://developer.mozilla.org/pt-BR/docs/Glossary/CSS" }
    ]
  },
  {
    id: "javascript",
    nome: "JavaScript",
    video: "videos/javascript.mp4",
    videoOrigem: "https://www.youtube.com/watch?v=ng4b2Z0ZY5s",
    conceitos: [
      {
        resumo: "A linguagem que dá movimento e interação às páginas da internet.",
        explicacao: "JavaScript é uma linguagem de {programacao|programação} executada pelo {navegador}. Ela permite que a página responda a cliques, mostre mensagens e atualize informações sem recarregar. Trabalha junto com o {html} e o {css}.",
        exemplo: "Este glossário usa JavaScript para filtrar os termos enquanto você digita na busca."
      }
    ],
    fontes: [
      { titulo: "MDN Web Docs: JavaScript", url: "https://developer.mozilla.org/pt-BR/docs/Glossary/JavaScript" }
    ]
  },
  {
    id: "programacao",
    nome: "Programação",
    video: "videos/programacao.mp4",
    videoOrigem: "https://www.youtube.com/watch?v=XeY3jaUQJ4o",
    conceitos: [
      {
        resumo: "Escrever instruções para o computador executar.",
        explicacao: "Programar é transformar um {algoritmo} em código, usando uma linguagem como {javascript}. O resultado é um {software}. Programar também envolve testar o código e corrigir cada {bug}.",
        exemplo: "Na aula de programação, a turma criou uma calculadora simples."
      }
    ],
    fontes: [
      { titulo: "MDN Web Docs: Programação de computadores", url: "https://developer.mozilla.org/pt-BR/docs/Glossary/Computer_Programming" }
    ]
  },
  {
    id: "interface",
    nome: "Interface",
    video: "videos/interface.mp4",
    videoOrigem: "https://www.youtube.com/watch?v=Frylw7vSgzI",
    conceitos: [
      {
        resumo: "A parte do sistema que a pessoa vê e usa: telas, botões e menus.",
        explicacao: "A interface é o ponto de contato entre a pessoa e o {software}. Uma boa interface é fácil de entender e pode ser usada por pessoas com diferentes necessidades, inclusive pelo teclado ou por leitores de tela.",
        exemplo: "A nova interface do aplicativo deixou o botão de pagamento mais fácil de achar."
      }
    ],
    fontes: [
      { titulo: "Wikipédia: Interface do utilizador", url: "https://pt.wikipedia.org/wiki/Interface_do_utilizador" }
    ]
  },
  {
    id: "link",
    nome: "Link",
    video: "videos/link.mp4",
    videoOrigem: "https://www.youtube.com/watch?v=ZyBu83a8Qr4",
    conceitos: [
      {
        resumo: "Um atalho que leva de uma página ou arquivo para outro.",
        explicacao: "Um link, ou hiperligação, é um texto ou imagem que, ao ser clicado, abre outro endereço. Ele é criado com {html} e é o que liga as páginas da {internet} entre si.",
        exemplo: "Neste glossário, as palavras sublinhadas são links para outros termos."
      }
    ],
    fontes: [
      { titulo: "Wikipédia: Hiperligação", url: "https://pt.wikipedia.org/wiki/Hiperligação" }
    ]
  },
  {
    id: "rede",
    nome: "Rede",
    video: "videos/rede.mp4",
    videoOrigem: "https://www.youtube.com/watch?v=51kRPgmcnMs",
    conceitos: [
      {
        resumo: "Computadores ligados entre si para trocar informações.",
        explicacao: "Uma rede de computadores conecta aparelhos por cabos ou sem fio, como no {wi-fi}. Ela pode ser pequena, como a de uma casa, ou enorme, como a {internet}.",
        exemplo: "Os computadores do laboratório estão na mesma rede e compartilham a impressora."
      }
    ],
    fontes: [
      { titulo: "Wikipédia: Rede de computadores", url: "https://pt.wikipedia.org/wiki/Rede_de_computadores" }
    ]
  },
  {
    id: "memoria",
    nome: "Memória",
    video: "videos/memoria.mp4",
    videoOrigem: "https://www.youtube.com/watch?v=qA5ZsY9fZiM",
    conceitos: [
      {
        resumo: "A parte do computador que guarda dados e programas enquanto são usados.",
        explicacao: "A memória faz parte do {hardware}. A memória RAM guarda o que está em uso no momento e é apagada quando o computador desliga. Já o armazenamento, como o SSD, guarda os arquivos de forma permanente.",
        exemplo: "Com muitas abas abertas, o computador ficou lento porque a memória estava cheia."
      }
    ],
    fontes: [
      { titulo: "Wikipédia: Memória do computador", url: "https://pt.wikipedia.org/wiki/Memória_do_computador" }
    ]
  },
  {
    id: "linguagem-binaria",
    nome: "Linguagem binária",
    video: "videos/linguagem-binaria.mp4",
    videoOrigem: "https://www.youtube.com/watch?v=gUCymscXn3s",
    conceitos: [
      {
        resumo: "O jeito que o computador representa tudo usando apenas 0 e 1.",
        explicacao: "O computador trabalha com sinais elétricos ligados ou desligados, representados por 1 e 0. Textos, imagens e vídeos são guardados na {memoria|memória} como longas sequências desses dois números, no sistema binário.",
        exemplo: "Em binário, o número 5 é escrito como 101."
      }
    ],
    fontes: [
      { titulo: "Wikipédia: Sistema de numeração binário", url: "https://pt.wikipedia.org/wiki/Sistema_de_numeração_binário" }
    ]
  },
  {
    id: "laco-de-repeticao",
    nome: "Laço de repetição",
    video: "videos/laco-de-repeticao.mp4",
    videoOrigem: "https://www.youtube.com/watch?v=uy2qjK4SUNI",
    conceitos: [
      {
        resumo: "Uma instrução que repete um bloco de código várias vezes.",
        explicacao: "Na {programacao|programação}, o laço de repetição executa as mesmas instruções enquanto uma condição for verdadeira, ou um número definido de vezes. Assim não é preciso escrever o mesmo código repetidamente. Em {javascript}, os mais comuns são for e while.",
        exemplo: "Um laço de repetição pode mostrar na tela os números de 1 a 100 com apenas três linhas de código."
      }
    ],
    fontes: [
      { titulo: "MDN Web Docs: Laços e iterações", url: "https://developer.mozilla.org/pt-BR/docs/Web/JavaScript/Guide/Loops_and_iteration" }
    ]
  }
];
