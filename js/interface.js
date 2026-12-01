const Interface = {
  alfabeto: "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split(""),
  letraAtiva: null,
  elementos: {},

  iniciar() {
    this.elementos = {
      formularioBusca: document.getElementById("formulario-busca"),
      campoBusca: document.getElementById("campo-busca"),
      listaLetras: document.getElementById("lista-letras"),
      blocoRecentes: document.getElementById("pesquisas-recentes"),
      listaRecentes: document.getElementById("lista-recentes"),
      statusLista: document.getElementById("status-lista"),
      listaTermos: document.getElementById("lista-termos")
    };
    this.montarFiltroLetras();
    this.configurarBusca();
    this.configurarCliqueNosCards();
    this.mostrarRecentes();
    this.atualizarLista();
  },

  criarElemento(tag, classe, texto) {
    const elemento = document.createElement(tag);
    if (classe) {
      elemento.className = classe;
    }
    if (texto !== undefined) {
      elemento.textContent = texto;
    }
    return elemento;
  },

  montarFiltroLetras() {
    const disponiveis = Conteudo.letrasDisponiveis();
    const letras = ["Todas"].concat(this.alfabeto);
    letras.forEach((letra) => {
      const item = document.createElement("li");
      const botao = this.criarElemento("button", "botao-letra", letra);
      botao.type = "button";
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
      this.elementos.listaTermos.focus();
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
    const textoBusca = this.elementos.campoBusca.value.trim();
    const lista = this.elementos.listaTermos;
    lista.replaceChildren();
    termos.forEach((termo, posicao) => lista.appendChild(this.criarCardTermo(termo, posicao)));

    if (termos.length === 0) {
      this.elementos.statusLista.textContent = `Nenhum termo encontrado para '${textoBusca}'.`;
    } else if (textoBusca || this.letraAtiva) {
      const plural = termos.length === 1 ? "termo encontrado" : "termos encontrados";
      this.elementos.statusLista.textContent = `${termos.length} ${plural}.`;
    } else {
      this.elementos.statusLista.textContent = "";
    }
  },

  criarCardTermo(termo, posicao) {
    const item = this.criarElemento("li", "card-termo");
    item.style.setProperty("--ordem", posicao);

    const titulo = this.criarElemento("h3", "card-nome");
    const link = this.criarElemento("a", "card-abrir", termo.nome);
    link.href = `#termo-${termo.id}`;
    link.dataset.termo = termo.id;
    titulo.appendChild(link);
    item.appendChild(titulo);

    item.appendChild(this.criarElemento("p", "card-resumo", termo.conceitos[0].resumo));

    if (termo.video) {
      item.appendChild(this.criarElemento("span", "selo-libras", "LIBRAS"));
    }
    return item;
  },

  configurarCliqueNosCards() {
    this.elementos.listaTermos.addEventListener("click", (evento) => {
      if (evento.target.closest("button")) {
        return;
      }
      const card = evento.target.closest(".card-termo");
      if (!card) {
        return;
      }
      evento.preventDefault();
      const link = card.querySelector(".card-abrir");
      this.abrirTermo(link.dataset.termo, link);
    });
  },

  abrirTermo(id, elementoOrigem) {
    const textoBusca = this.elementos.campoBusca.value.trim();
    if (textoBusca) {
      Pesquisa.registrarPesquisa(textoBusca);
      this.mostrarRecentes();
    }
    this.elementoQueAbriu = elementoOrigem || null;
    history.replaceState(null, "", `#termo-${id}`);
  },

  mostrarRecentes() {
    const recentes = Pesquisa.listarRecentes();
    const lista = this.elementos.listaRecentes;
    lista.replaceChildren();
    recentes.forEach((pesquisa) => {
      const item = document.createElement("li");
      const chip = this.criarElemento("button", "chip-recente", pesquisa.termoBuscado);
      chip.type = "button";
      chip.addEventListener("click", () => this.buscarComTexto(pesquisa.termoBuscado));
      item.appendChild(chip);
      lista.appendChild(item);
    });
    this.elementos.blocoRecentes.hidden = recentes.length === 0;
  }
};
