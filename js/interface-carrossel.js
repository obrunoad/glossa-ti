const InterfaceCarrossel = {
  tempoDaCapa: 0.5,
  passos: 0,
  jaIniciado: false,
  indiceAtivo: 0,
  pausadoPeloUsuario: false,
  pausadoPorInteracao: false,
  termos: [],
  cartoes: [],
  aoEscolherTermo: null,
  estaBloqueado: null,
  elementos: {},

  iniciar(eventos) {
    this.aoEscolherTermo = eventos.aoEscolherTermo;
    this.estaBloqueado = eventos.estaBloqueado;
    this.elementos = {
      carrossel: document.getElementById("carrossel"),
      anel: document.getElementById("carrossel-faixa"),
      anterior: document.getElementById("carrossel-anterior"),
      pausar: document.getElementById("carrossel-pausar"),
      proximo: document.getElementById("carrossel-proximo")
    };
    this.termos = Conteudo.termosComVideo();
    this.elementos.anel.style.setProperty("--quantidade", this.termos.length);
    this.montar();
    this.configurar();
    this.irParaPasso(0);
  },

  montar() {
    const total = this.termos.length;
    this.cartoes = this.termos.map((termo, indice) => {
      const item = InterfaceDom.criarElemento("li", "cartao-carrossel");
      item.style.setProperty("--indice", indice);
      item.setAttribute("role", "group");
      item.setAttribute("aria-roledescription", "slide");
      item.setAttribute("aria-label", `${indice + 1} de ${total}: ${termo.nome}`);

      const botao = InterfaceDom.criarBotao("cartao-carrossel-abrir");
      botao.dataset.termo = termo.id;
      botao.tabIndex = -1;
      const video = document.createElement("video");
      video.className = "video-carrossel";
      video.muted = true;
      video.playsInline = true;
      video.preload = "metadata";
      video.setAttribute("muted", "");
      video.setAttribute("playsinline", "");
      video.setAttribute("aria-hidden", "true");
      video.tabIndex = -1;
      video.src = `${termo.video}#t=${this.tempoDaCapa}`;
      video.addEventListener("ended", () => this.aoTerminarVideo(indice));
      botao.append(video, InterfaceDom.criarElemento("span", "cartao-carrossel-nome", termo.nome));

      item.appendChild(botao);
      this.elementos.anel.appendChild(item);
      return { item, botao, video };
    });
  },

  configurar() {
    const { carrossel, anel, anterior, pausar, proximo } = this.elementos;
    anterior.addEventListener("click", () => this.irParaPasso(this.passos - 1));
    proximo.addEventListener("click", () => this.irParaPasso(this.passos + 1));
    pausar.addEventListener("click", () => this.alternarPausa());

    anel.addEventListener("click", (evento) => {
      const botao = evento.target.closest(".cartao-carrossel-abrir");
      if (botao) {
        this.aoEscolherTermo(botao.dataset.termo, botao);
      }
    });

    carrossel.addEventListener("keydown", (evento) => {
      if (evento.key !== "ArrowLeft" && evento.key !== "ArrowRight") {
        return;
      }
      evento.preventDefault();
      const passo = evento.key === "ArrowRight" ? 1 : -1;
      const focoEstavaNoCartao = Boolean(document.activeElement.closest(".cartao-carrossel"));
      this.irParaPasso(this.passos + passo);
      if (focoEstavaNoCartao) {
        this.cartoes[this.indiceAtivo].botao.focus({ preventScroll: true });
      }
    });

    carrossel.addEventListener("mouseenter", () => this.definirInteracao(true));
    carrossel.addEventListener("mouseleave", () => this.definirInteracao(carrossel.contains(document.activeElement)));
    carrossel.addEventListener("focusin", () => this.definirInteracao(true));
    carrossel.addEventListener("focusout", (evento) => {
      if (!carrossel.contains(evento.relatedTarget) && !carrossel.matches(":hover")) {
        this.definirInteracao(false);
      }
    });

    window.matchMedia("(prefers-reduced-motion: reduce)").addEventListener("change", () => this.atualizarReproducao());
  },

  definirInteracao(emInteracao) {
    this.pausadoPorInteracao = emInteracao;
    this.atualizarReproducao();
  },

  podeTocarSozinho() {
    return (
      !Acessibilidade.animacoesReduzidas() &&
      !this.pausadoPeloUsuario &&
      !this.pausadoPorInteracao &&
      !this.estaBloqueado()
    );
  },

  distanciaDaFrente(posicao) {
    const total = this.cartoes.length;
    const diferenca = Math.abs(posicao - this.indiceAtivo) % total;
    return Math.min(diferenca, total - diferenca);
  },

  irParaPasso(passo) {
    const total = this.cartoes.length;
    if (total === 0) {
      return;
    }
    const indiceAnterior = this.indiceAtivo;
    this.passos = passo;
    this.indiceAtivo = ((passo % total) + total) % total;
    this.elementos.anel.style.setProperty("--passos", this.passos);

    this.cartoes.forEach((cartao, posicao) => {
      const ativo = posicao === this.indiceAtivo;
      cartao.item.classList.toggle("esta-ativo", ativo);
      cartao.item.dataset.distancia = this.distanciaDaFrente(posicao);
      cartao.botao.tabIndex = ativo ? 0 : -1;
    });

    const cartaoQueSaiu = this.cartoes[indiceAnterior];
    if (indiceAnterior !== this.indiceAtivo && cartaoQueSaiu) {
      cartaoQueSaiu.video.pause();
      cartaoQueSaiu.video.currentTime = this.tempoDaCapa;
    }
    const cartaoDaFrente = this.cartoes[this.indiceAtivo];
    if (indiceAnterior !== this.indiceAtivo || !this.jaIniciado || cartaoDaFrente.video.ended) {
      cartaoDaFrente.video.currentTime = 0;
    }
    this.jaIniciado = true;
    this.atualizarReproducao();
  },

  atualizarReproducao() {
    const cartao = this.cartoes[this.indiceAtivo];
    if (!cartao) {
      return;
    }
    if (this.podeTocarSozinho()) {
      const reproducao = cartao.video.play();
      if (reproducao) {
        reproducao.catch(() => {});
      }
    } else {
      cartao.video.pause();
    }
  },

  aoTerminarVideo(indice) {
    if (indice === this.indiceAtivo && this.podeTocarSozinho()) {
      this.irParaPasso(this.passos + 1);
    }
  },

  alternarPausa() {
    this.pausadoPeloUsuario = !this.pausadoPeloUsuario;
    this.elementos.pausar.setAttribute("aria-pressed", String(this.pausadoPeloUsuario));
    this.elementos.pausar.textContent = this.pausadoPeloUsuario ? "Retomar" : "Pausar";
    this.atualizarReproducao();
  }
};
