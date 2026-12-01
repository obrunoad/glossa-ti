const InterfaceEstante = {
  alfabeto: "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split(""),
  livrosPorPrateleira: 5,
  largurasDosLivros: [94, 88, 91, 97, 86, 90, 95, 87, 98, 92],
  recuosDosLivros: [0, 8, 3, 0, 12, 5, 0, 6, 2, 10],
  quantidadeDeCoresDosLivros: 5,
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
    const variacao = posicao % this.largurasDosLivros.length;
    const corDoLivro = (posicao % this.quantidadeDeCoresDosLivros) + 1;
    const livro = InterfaceDom.criarBotao(`livro livro-cor-${corDoLivro}`);
    livro.dataset.termo = termo.id;
    livro.style.setProperty("--largura", `${this.largurasDosLivros[variacao]}%`);
    livro.style.setProperty("--recuo", `${this.recuosDosLivros[variacao]}px`);
    livro.style.setProperty("--ordem", ordem);
    if (this.idDoLivroMarcado === termo.id) {
      livro.setAttribute("aria-current", "true");
    }
    livro.appendChild(InterfaceDom.criarElemento("span", "livro-rotulo", termo.nome));
    if (termo.video) {
      const selo = InterfaceDom.criarElemento("span", "selo-libras");
      selo.append(InterfaceDom.criarElemento("span", "somente-leitor", ", com vídeo em "), "LIBRAS");
      livro.appendChild(selo);
    }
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
