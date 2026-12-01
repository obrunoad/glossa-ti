const Interface = {
  consultaTelaPequena: "(max-width: 820px)",
  aberturaPendente: 0,

  iniciar() {
    InterfaceCabecalho.iniciar();
    InterfaceEstante.iniciar((id, livro) => this.mostrarTermo(id, livro, { registrarBusca: true }));
    InterfaceTermo.iniciar({
      aoTrocarTermo: (id) => InterfaceEstante.marcarLivro(id, true),
      aoFechar: (idFechado, elementoQueAbriu) => this.aoFecharModal(idFechado, elementoQueAbriu)
    });
    InterfaceCarrossel.iniciar({
      aoEscolherTermo: (id, cartao) => this.mostrarTermo(id, cartao),
      estaBloqueado: () => InterfaceTermo.modalEstaAberto()
    });
    this.configurarBarraDeAcessibilidade();
    window.addEventListener("hashchange", () => this.abrirTermoDoEndereco());
    window.matchMedia("(prefers-reduced-motion: reduce)").addEventListener("change", () => InterfaceCabecalho.atualizar());
    window.matchMedia(this.consultaTelaPequena).addEventListener("change", () => this.aoMudarTamanhoDaTela());
    this.mostrarTermoInicial();
  },

  configurarBarraDeAcessibilidade() {
    const botaoContraste = document.getElementById("botao-alto-contraste");
    const botaoDiminuir = document.getElementById("botao-diminuir-fonte");
    const botaoAumentar = document.getElementById("botao-aumentar-fonte");
    const botaoAnimacoes = document.getElementById("botao-pausar-animacoes");

    const atualizarBotoes = () => {
      const preferencias = Acessibilidade.preferencias;
      const nivelMaximo = Acessibilidade.niveisFonte.length - 1;
      botaoContraste.setAttribute("aria-pressed", String(preferencias.altoContraste));
      botaoAnimacoes.setAttribute("aria-pressed", String(preferencias.animacoesPausadas));
      botaoDiminuir.setAttribute("aria-disabled", String(preferencias.tamanhoFonte === 0));
      botaoAumentar.setAttribute("aria-disabled", String(preferencias.tamanhoFonte === nivelMaximo));
    };

    botaoContraste.addEventListener("click", () => {
      Acessibilidade.alternarAltoContraste();
      atualizarBotoes();
    });
    botaoDiminuir.addEventListener("click", () => {
      Acessibilidade.diminuirFonte();
      atualizarBotoes();
    });
    botaoAumentar.addEventListener("click", () => {
      Acessibilidade.aumentarFonte();
      atualizarBotoes();
    });
    botaoAnimacoes.addEventListener("click", () => {
      const pausadas = Acessibilidade.alternarAnimacoes();
      if (pausadas) {
        InterfaceTermo.pausarTodosOsVideos();
      }
      InterfaceCarrossel.atualizarReproducao();
      InterfaceCabecalho.atualizar();
      atualizarBotoes();
    });
    atualizarBotoes();
  },

  ehTelaPequena() {
    return window.matchMedia(this.consultaTelaPequena).matches;
  },

  mostrarTermo(id, origem, opcoes) {
    const termo = Conteudo.buscarPorId(id);
    if (!termo) {
      return;
    }
    if (opcoes && opcoes.registrarBusca) {
      InterfaceEstante.registrarPesquisaAtual();
    }
    const vemDaEstante = InterfaceEstante.ehLivro(origem);
    const livro = InterfaceEstante.marcarLivro(id, vemDaEstante);
    const numeroDaAbertura = ++this.aberturaPendente;
    InterfaceEstante.esperarBalanco(vemDaEstante ? livro : null, () => {
      if (numeroDaAbertura !== this.aberturaPendente) {
        return;
      }
      if (this.ehTelaPequena()) {
        InterfaceTermo.abrirNoModal(termo, origem);
      } else {
        InterfaceTermo.exibirTermo(termo, "painel");
      }
    });
  },

  mostrarTermoInicial() {
    const idDoEndereco = this.idDoEndereco();
    if (idDoEndereco && Conteudo.buscarPorId(idDoEndereco)) {
      this.mostrarTermo(idDoEndereco, null);
      return;
    }
    if (!this.ehTelaPequena()) {
      this.mostrarPrimeiroTermoComVideo();
    }
  },

  mostrarPrimeiroTermoComVideo() {
    const primeiro = Conteudo.termosComVideo()[0];
    if (primeiro) {
      InterfaceEstante.marcarLivro(primeiro.id, false);
      InterfaceTermo.exibirTermo(primeiro, "painel", { semAutoplay: Acessibilidade.animacoesReduzidas() });
    }
  },

  aoMudarTamanhoDaTela() {
    if (this.ehTelaPequena()) {
      return;
    }
    const termoQueEstavaAberto = InterfaceTermo.termoAtual;
    if (InterfaceTermo.modalEstaAberto()) {
      InterfaceTermo.fecharModal();
    }
    if (termoQueEstavaAberto) {
      InterfaceEstante.marcarLivro(termoQueEstavaAberto.id, false);
      InterfaceTermo.exibirTermo(termoQueEstavaAberto, "painel");
    } else if (!InterfaceTermo.painelTemConteudo()) {
      this.mostrarPrimeiroTermoComVideo();
    }
  },

  idDoEndereco() {
    const correspondencia = window.location.hash.match(/^#termo-([a-z0-9-]+)$/);
    return correspondencia ? correspondencia[1] : null;
  },

  abrirTermoDoEndereco() {
    const id = this.idDoEndereco();
    const termoAtual = InterfaceTermo.termoAtual;
    if (!id || !Conteudo.buscarPorId(id) || (termoAtual && termoAtual.id === id)) {
      return;
    }
    if (InterfaceTermo.modalEstaAberto()) {
      InterfaceTermo.trocarTermo(id, "modal");
    } else {
      this.mostrarTermo(id, null);
    }
  },

  aoFecharModal(idFechado, elementoQueAbriu) {
    let alvo = elementoQueAbriu;
    if (!alvo || !alvo.isConnected) {
      alvo = idFechado ? InterfaceEstante.livroDoTermo(idFechado) : null;
    }
    (alvo || InterfaceEstante.elementoDeFocoPadrao()).focus();
    InterfaceCarrossel.atualizarReproducao();
  }
};
