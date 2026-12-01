const InterfaceEstante = {
  alfabeto: "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split(""),
  livrosPorPrateleira: 5,
  passoDaLombada: 5,
  letrasDeNomeLongo: 14,
  animacaoDoBalanco: "balancar-livro",
  letraAtiva: null,
  idDoLivroMarcado: null,
  aoEscolherLivro: null,
  elementos: {},

  iniciar(aoEscolherLivro) {
    this.aoEscolherLivro = aoEscolherLivro;
    this.elementos = {
      formularioBusca: document.getElementById("formulario-busca"),
      campoBusca: document.getElementById("campo-busca"),
      listaLetras: document.getElementById("lista-letras"),
      blocoRecentes: document.getElementById("pesquisas-recentes"),
      listaRecentes: document.getElementById("lista-recentes"),
      statusLista: document.getElementById("status-lista"),
      prateleiras: document.getElementById("lista-termos")
    };
    this.posicaoNaEstante = new Map(Conteudo.listarTermos().map((termo, posicao) => [termo.id, posicao]));
    this.montarFiltroLetras();
    this.configurarBusca();
    this.configurarEstante();
    this.mostrarRecentes();
    this.atualizarLista();
  },

  textoBuscado() {
    return this.elementos.campoBusca.value.trim();
  },

  registrarPesquisaAtual() {
    const textoBusca = this.textoBuscado();
    if (textoBusca) {
      Pesquisa.registrarPesquisa(textoBusca);
      this.mostrarRecentes();
    }
  },

  elementoDeFocoPadrao() {
    return this.elementos.prateleiras;
  },

  montarFiltroLetras() {
    const disponiveis = Conteudo.letrasDisponiveis();
    const letras = ["Todas"].concat(this.alfabeto);
    letras.forEach((letra) => {
      const item = document.createElement("li");
      const botao = InterfaceDom.criarBotao("botao-letra", letra);
      botao.dataset.letra = letra;
      botao.setAttribute("aria-pressed", String(letra === "Todas"));
      if (letra !== "Todas" && !disponiveis.includes(letra)) {
        botao.disabled = true;
        botao.setAttribute("aria-label", `${letra}, sem termos`);
      }
      botao.addEventListener("click", () => this.selecionarLetra(letra));
      item.appendChild(botao);
      this.elementos.listaLetras.appendChild(item);
    });
  },

  selecionarLetra(letra) {
    this.letraAtiva = letra === "Todas" ? null : letra;
    this.elementos.campoBusca.value = "";
    this.marcarLetraAtiva();
    this.atualizarLista();
  },

  marcarLetraAtiva() {
    const letraMarcada = this.letraAtiva || "Todas";
    this.elementos.listaLetras.querySelectorAll(".botao-letra").forEach((botao) => {
      botao.setAttribute("aria-pressed", String(botao.dataset.letra === letraMarcada));
    });
  },

  configurarBusca() {
    this.elementos.campoBusca.addEventListener("input", () => {
      this.letraAtiva = null;
      this.marcarLetraAtiva();
      this.atualizarLista();
    });
    this.elementos.formularioBusca.addEventListener("submit", (evento) => {
      evento.preventDefault();
      const primeiroLivro = this.elementos.prateleiras.querySelector(".livro");
      (primeiroLivro || this.elementos.prateleiras).focus();
    });
  },

  buscarComTexto(texto) {
    this.elementos.campoBusca.value = texto;
    this.letraAtiva = null;
    this.marcarLetraAtiva();
    this.atualizarLista();
  },

  termosVisiveis() {
    if (this.letraAtiva) {
      return Conteudo.filtrarPorLetra(this.letraAtiva);
    }
    return Pesquisa.buscar(this.elementos.campoBusca.value);
  },

  atualizarLista() {
    const termos = this.termosVisiveis();
    const textoBusca = this.textoBuscado();
    this.montarEstante(termos);

    if (termos.length === 0) {
      this.elementos.statusLista.textContent = `Nenhum termo encontrado para '${textoBusca}'.`;
    } else if (textoBusca || this.letraAtiva) {
      const plural = termos.length === 1 ? "termo encontrado" : "termos encontrados";
      this.elementos.statusLista.textContent = `${termos.length} ${plural}.`;
    } else {
      this.elementos.statusLista.textContent = "";
    }
  },

  montarEstante(termos) {
    const estante = this.elementos.prateleiras;
    estante.replaceChildren();
    for (let inicio = 0; inicio < termos.length; inicio += this.livrosPorPrateleira) {
      const prateleira = InterfaceDom.criarElemento("div", "prateleira");
      const pilha = InterfaceDom.criarElemento("ul", "pilha");
      termos.slice(inicio, inicio + this.livrosPorPrateleira).forEach((termo, posicaoNaPilha) => {
        const item = document.createElement("li");
        item.appendChild(this.criarLivro(termo, inicio + posicaoNaPilha));
        pilha.appendChild(item);
      });
      prateleira.appendChild(pilha);
      estante.appendChild(prateleira);
    }
  },

  criarLivro(termo, ordem) {
    const posicao = this.posicaoNaEstante.get(termo.id);
    const lombada = LOMBADAS[(posicao * this.passoDaLombada) % LOMBADAS.length];
    const espelhado = Math.floor(posicao / LOMBADAS.length) % 2 === 1;
    const etiqueta = lombada.etiqueta;
    const esquerdaDaEtiqueta = espelhado ? 100 - etiqueta.esquerda - etiqueta.largura : etiqueta.esquerda;
    const centroDaEtiqueta = esquerdaDaEtiqueta + etiqueta.largura / 2;

    const classes = ["livro"];
    if (espelhado) {
      classes.push("livro-espelhado");
    }
    if (Conteudo.normalizar(termo.nome).replace(/[^a-z0-9]/g, "").length > this.letrasDeNomeLongo) {
      classes.push("livro-nome-longo");
    }
    if (centroDaEtiqueta > 50) {
      classes.push("livro-selo-antes");
    }
    const livro = InterfaceDom.criarBotao(classes.join(" "));
    livro.dataset.termo = termo.id;
    livro.style.setProperty("--proporcao", lombada.proporcao);
    livro.style.setProperty("--recuo", `${(posicao * 7) % 15}px`);
    livro.style.setProperty("--ordem", ordem);
    livro.style.setProperty("--etiqueta-centro", `${centroDaEtiqueta}%`);
    livro.style.setProperty("--etiqueta-topo", `${etiqueta.topo}%`);
    livro.style.setProperty("--etiqueta-altura", `${etiqueta.altura}%`);
    livro.style.setProperty("--etiqueta-largura", etiqueta.largura);
    if (this.idDoLivroMarcado === termo.id) {
      livro.setAttribute("aria-current", "true");
    }

    const imagem = document.createElement("img");
    imagem.className = "livro-imagem";
    imagem.src = lombada.imagem;
    imagem.alt = "";
    imagem.loading = "lazy";
    imagem.decoding = "async";
    livro.appendChild(imagem);

    const areaDaEtiqueta = InterfaceDom.criarElemento("span", "livro-etiqueta-area");
    const rotulo = InterfaceDom.criarElemento("span", "livro-rotulo", termo.nome);
    if (termo.video) {
      const selo = InterfaceDom.criarElemento("span", "selo-libras");
      selo.append(InterfaceDom.criarElemento("span", "somente-leitor", ", com vídeo em "), "LIBRAS");
      rotulo.appendChild(selo);
    }
    areaDaEtiqueta.appendChild(rotulo);
    livro.appendChild(areaDaEtiqueta);
    return livro;
  },

  configurarEstante() {
    const estante = this.elementos.prateleiras;
    estante.addEventListener("click", (evento) => {
      const livro = evento.target.closest(".livro");
      if (livro) {
        this.aoEscolherLivro(livro.dataset.termo, livro);
      }
    });
    estante.addEventListener("animationend", (evento) => {
      if (evento.animationName === this.animacaoDoBalanco) {
        evento.target.classList.remove("esta-balancando");
      }
    });
  },

  livroDoTermo(id) {
    return this.elementos.prateleiras.querySelector(`.livro[data-termo="${id}"]`);
  },

  ehLivro(elemento) {
    return Boolean(elemento && elemento.classList.contains("livro"));
  },

  marcarLivro(id, balancar) {
    this.elementos.prateleiras.querySelectorAll(".livro[aria-current]").forEach((livro) => {
      livro.removeAttribute("aria-current");
    });
    this.idDoLivroMarcado = id;
    const livro = this.livroDoTermo(id);
    if (!livro) {
      return null;
    }
    livro.setAttribute("aria-current", "true");
    if (balancar) {
      InterfaceDom.reiniciarClasse(livro, "esta-balancando");
    }
    return livro;
  },

  esperarBalanco(livro, aoTerminar) {
    const emAndamento =
      livro &&
      livro.getAnimations &&
      livro.getAnimations().some((animacao) => animacao.animationName === this.animacaoDoBalanco);
    if (!emAndamento) {
      aoTerminar();
      return;
    }
    let concluido = false;
    const concluir = () => {
      if (!concluido) {
        concluido = true;
        livro.removeEventListener("animationend", aoTerminarAnimacao);
        aoTerminar();
      }
    };
    const aoTerminarAnimacao = (evento) => {
      if (evento.animationName === this.animacaoDoBalanco) {
        concluir();
      }
    };
    livro.addEventListener("animationend", aoTerminarAnimacao);
    setTimeout(concluir, 800);
  },

  mostrarRecentes() {
    const recentes = Pesquisa.listarRecentes();
    const lista = this.elementos.listaRecentes;
    lista.replaceChildren();
    recentes.forEach((pesquisa) => {
      const item = document.createElement("li");
      const chip = InterfaceDom.criarBotao("chip-recente", pesquisa.termoBuscado);
      chip.addEventListener("click", () => this.buscarComTexto(pesquisa.termoBuscado));
      item.appendChild(chip);
      lista.appendChild(item);
    });
    this.elementos.blocoRecentes.hidden = recentes.length === 0;
  }
};
