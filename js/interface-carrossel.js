const InterfaceCarrossel = {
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
      faixa: document.getElementById("carrossel-faixa"),
      anterior: document.getElementById("carrossel-anterior"),
      pausar: document.getElementById("carrossel-pausar"),
      proximo: document.getElementById("carrossel-proximo")
    };
    this.termos = Conteudo.termosComVideo();
    this.montar();
    this.configurar();
    this.ativar(0, false);
  },

  montar() {
    const total = this.termos.length;
    this.cartoes = this.termos.map((termo, indice) => {
      const item = InterfaceDom.criarElemento("li", "cartao-carrossel");
      item.setAttribute("role", "group");
      item.setAttribute("aria-roledescription", "slide");
      item.setAttribute("aria-label", `${indice + 1} de ${total}: ${termo.nome}`);

      const botao = InterfaceDom.criarBotao("cartao-carrossel-abrir");
      botao.dataset.termo = termo.id;
      const video = document.createElement("video");
      video.className = "video-carrossel";
      video.muted = true;
      video.playsInline = true;
      video.preload = "none";
      video.setAttribute("muted", "");
      video.setAttribute("playsinline", "");
      video.setAttribute("aria-hidden", "true");
      video.tabIndex = -1;
      video.src = termo.video;
      video.addEventListener("ended", () => this.aoTerminarVideo(indice));
      botao.append(video, InterfaceDom.criarElemento("span", "cartao-carrossel-nome", termo.nome));

      item.appendChild(botao);
      this.elementos.faixa.appendChild(item);
      return { item, botao, video };
    });
  },

  configurar() {
    const { carrossel, faixa, anterior, pausar, proximo } = this.elementos;
    anterior.addEventListener("click", () => this.ativar(this.indiceAtivo - 1, true));
    proximo.addEventListener("click", () => this.ativar(this.indiceAtivo + 1, true));
    pausar.addEventListener("click", () => this.alternarPausa());

    faixa.addEventListener("click", (evento) => {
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
      this.ativar(this.indiceAtivo + passo, true);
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

  ativar(indice, rolar) {
    const total = this.cartoes.length;
    if (total === 0) {
      return;
    }
    this.indiceAtivo = (indice + total) % total;
    this.cartoes.forEach((cartao, posicao) => {
      const ativo = posicao === this.indiceAtivo;
      cartao.item.classList.toggle("esta-ativo", ativo);
      if (ativo) {
        cartao.video.preload = Acessibilidade.animacoesReduzidas() ? "metadata" : "auto";
      } else {
        cartao.video.pause();
        cartao.video.preload = "none";
        if (cartao.video.currentTime > 0) {
          cartao.video.currentTime = 0;
        }
      }
    });
    if (rolar) {
      this.rolarAteAtivo();
    }
    this.atualizarReproducao();
  },

  rolarAteAtivo() {
    const cartao = this.cartoes[this.indiceAtivo].item;
    this.elementos.faixa.scrollTo({
      left: cartao.offsetLeft,
      behavior: Acessibilidade.animacoesReduzidas() ? "auto" : "smooth"
    });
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
      this.ativar(indice + 1, true);
    }
  },

  alternarPausa() {
    this.pausadoPeloUsuario = !this.pausadoPeloUsuario;
    this.elementos.pausar.setAttribute("aria-pressed", String(this.pausadoPeloUsuario));
    this.elementos.pausar.textContent = this.pausadoPeloUsuario ? "Retomar" : "Pausar";
    this.atualizarReproducao();
  }
};
