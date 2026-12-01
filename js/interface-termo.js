const InterfaceTermo = {
  textoAvisoLibras: "Tradução para LIBRAS em andamento",
  textoAudioIndisponivel: "Áudio indisponível neste navegador",
  termoAtual: null,
  elementoQueAbriu: null,
  botaoFalando: null,
  modalPrecisaLimpar: false,
  aoTrocarTermo: null,
  aoFechar: null,
  elementos: {},

  iniciar(eventos) {
    this.aoTrocarTermo = eventos.aoTrocarTermo;
    this.aoFechar = eventos.aoFechar;
    this.elementos = {
      painel: document.getElementById("painel-termo"),
      modal: document.getElementById("modal-termo"),
      conteudoModal: document.getElementById("modal-conteudo")
    };
    this.configurar();
  },

  configurar() {
    const modal = this.elementos.modal;
    modal.addEventListener("close", () => this.aoFecharModal());
    modal.addEventListener("click", (evento) => {
      if (evento.target === modal) {
        this.fecharModal();
      }
    });
    [
      { destino: this.elementos.painel, prefixo: "painel" },
      { destino: this.elementos.conteudoModal, prefixo: "modal" }
    ].forEach(({ destino, prefixo }) => {
      destino.addEventListener("click", (evento) => {
        const linkInterno = evento.target.closest("a[data-termo]");
        if (linkInterno) {
          evento.preventDefault();
          this.trocarTermo(linkInterno.dataset.termo, prefixo);
        }
      });
    });
  },

  modalEstaAberto() {
    return this.elementos.modal.open;
  },

  painelTemConteudo() {
    return this.elementos.painel.hasChildNodes();
  },

  abrirNoModal(termo, origem) {
    this.elementoQueAbriu = origem;
    this.exibirTermo(termo, "modal");
    const modal = this.elementos.modal;
    if (!modal.open) {
      modal.showModal();
    }
    this.modalPrecisaLimpar = true;
    modal.classList.add("esta-aberto");
    this.focarNomeDoTermo("modal");
  },

  destinoDoPrefixo(prefixo) {
    return prefixo === "modal" ? this.elementos.conteudoModal : this.elementos.painel;
  },

  exibirTermo(termo, prefixo, opcoes) {
    const configuracao = opcoes || {};
    const destino = this.destinoDoPrefixo(prefixo);
    this.pararAudio();
    this.pausarVideos(destino);
    destino.replaceChildren(this.renderizarTermo(termo, prefixo, configuracao));
    const classeDeEntrada = configuracao.ehTroca ? "esta-trocando" : "esta-abrindo";
    destino.classList.remove("esta-trocando", "esta-abrindo");
    InterfaceDom.reiniciarClasse(destino, classeDeEntrada);
    this.termoAtual = termo;
    history.replaceState(null, "", `#termo-${termo.id}`);
  },

  trocarTermo(id, prefixo) {
    const termo = Conteudo.buscarPorId(id);
    if (!termo) {
      return;
    }
    this.aoTrocarTermo(id);
    this.exibirTermo(termo, prefixo, { ehTroca: true });
    this.focarNomeDoTermo(prefixo);
  },

  focarNomeDoTermo(prefixo) {
    const nome = document.getElementById(`${prefixo}-nome`);
    if (nome) {
      nome.focus();
    }
  },

  pausarVideos(destino) {
    destino.querySelectorAll("video").forEach((video) => video.pause());
  },

  pausarTodosOsVideos() {
    this.pausarVideos(this.elementos.painel);
    this.pausarVideos(this.elementos.conteudoModal);
  },

  fecharModal() {
    if (this.elementos.modal.open) {
      this.elementos.modal.close();
    }
    this.aoFecharModal();
  },

  aoFecharModal() {
    if (this.elementos.modal.open || !this.modalPrecisaLimpar) {
      return;
    }
    this.modalPrecisaLimpar = false;
    this.pararAudio();
    this.pausarVideos(this.elementos.conteudoModal);
    this.elementos.conteudoModal.replaceChildren();
    this.elementos.modal.classList.remove("esta-aberto");
    const idFechado = this.termoAtual ? this.termoAtual.id : null;
    const elementoQueAbriu = this.elementoQueAbriu;
    this.termoAtual = null;
    this.elementoQueAbriu = null;
    history.replaceState(null, "", window.location.pathname + window.location.search);
    this.aoFechar(idFechado, elementoQueAbriu);
  },

  criarBotaoOuvir(nomeTermo, obterTexto) {
    const botao = InterfaceDom.criarBotao("botao-ouvir", "Ouvir");
    if (!Acessibilidade.suportaFala()) {
      botao.disabled = true;
      botao.textContent = this.textoAudioIndisponivel;
      return botao;
    }
    botao.setAttribute("aria-label", `Ouvir ${nomeTermo}`);
    botao.dataset.rotulo = botao.getAttribute("aria-label");
    botao.addEventListener("click", () => this.alternarAudio(botao, obterTexto()));
    return botao;
  },

  alternarAudio(botao, texto) {
    if (this.botaoFalando === botao) {
      this.pararAudio();
      return;
    }
    this.pararAudio();
    this.botaoFalando = botao;
    botao.classList.add("esta-falando");
    botao.textContent = "Parar áudio";
    botao.removeAttribute("aria-label");
    Acessibilidade.falar(texto, () => this.restaurarBotaoOuvir(botao));
  },

  restaurarBotaoOuvir(botao) {
    if (this.botaoFalando !== botao) {
      return;
    }
    this.botaoFalando = null;
    botao.classList.remove("esta-falando");
    botao.textContent = "Ouvir";
    botao.setAttribute("aria-label", botao.dataset.rotulo);
  },

  pararAudio() {
    if (this.botaoFalando) {
      this.restaurarBotaoOuvir(this.botaoFalando);
    }
    Acessibilidade.pararFala();
  },

  renderizarTermo(termo, prefixo, opcoes) {
    const livroAberto = InterfaceDom.criarElemento("article", "livro-aberto");
    livroAberto.setAttribute("aria-labelledby", `${prefixo}-nome`);

    const paginaEsquerda = InterfaceDom.criarElemento("div", "pagina-livro pagina-esquerda");
    paginaEsquerda.appendChild(this.criarMidiaLibras(termo, opcoes.semAutoplay));

    const paginaDireita = InterfaceDom.criarElemento("div", "pagina-livro pagina-direita");
    const cabecalho = InterfaceDom.criarElemento("div", "termo-cabecalho");
    const nome = InterfaceDom.criarElemento("h2", "termo-nome", termo.nome);
    nome.id = `${prefixo}-nome`;
    nome.tabIndex = -1;
    cabecalho.appendChild(nome);
    paginaDireita.appendChild(cabecalho);

    termo.conceitos.forEach((conceito) => {
      paginaDireita.appendChild(InterfaceDom.criarElemento("p", "termo-resumo", conceito.resumo));
    });

    const explicacao = this.criarExplicacao(termo, prefixo);
    const acoes = InterfaceDom.criarElemento("div", "termo-acoes");
    const botaoOuvir = this.criarBotaoOuvir(termo.nome, () => this.textoParaOuvir(termo, explicacao));
    acoes.append(botaoOuvir, this.criarBotaoExplicacao(explicacao));
    paginaDireita.append(acoes, explicacao);

    const fontes = this.criarFontes(termo, prefixo);
    if (prefixo === "modal") {
      paginaDireita.appendChild(fontes);
    } else {
      paginaEsquerda.appendChild(fontes);
    }
    paginaDireita.appendChild(this.criarAvaliacao(termo, prefixo));
    paginaDireita.appendChild(this.criarSugestao(termo, prefixo));

    if (prefixo === "modal") {
      const botaoFechar = InterfaceDom.criarBotao("botao-fechar", "Fechar");
      botaoFechar.addEventListener("click", () => this.fecharModal());
      livroAberto.appendChild(botaoFechar);
    }
    livroAberto.append(paginaEsquerda, paginaDireita);
    return livroAberto;
  },

  criarAvisoLibras() {
    return InterfaceDom.criarElemento("p", "aviso-libras", this.textoAvisoLibras);
  },

  criarMidiaLibras(termo, semAutoplay) {
    const midia = InterfaceDom.criarElemento("div", "termo-midia");
    if (!termo.video) {
      midia.appendChild(this.criarAvisoLibras());
      return midia;
    }
    const video = document.createElement("video");
    video.className = "video-libras";
    video.autoplay = !semAutoplay;
    video.muted = true;
    video.loop = true;
    video.playsInline = true;
    video.controls = true;
    video.setAttribute("muted", "");
    video.setAttribute("playsinline", "");
    video.setAttribute("aria-label", `Vídeo em LIBRAS do termo ${termo.nome}`);
    video.addEventListener("error", () => {
      midia.replaceChildren(this.criarAvisoLibras());
    });
    video.src = termo.video;
    midia.appendChild(video);
    return midia;
  },

  criarBotaoExplicacao(explicacao) {
    const botao = InterfaceDom.criarBotao("botao-explicacao", "Ver explicação completa");
    botao.setAttribute("aria-expanded", "false");
    botao.setAttribute("aria-controls", explicacao.id);
    botao.addEventListener("click", () => {
      const vaiExpandir = botao.getAttribute("aria-expanded") !== "true";
      botao.setAttribute("aria-expanded", String(vaiExpandir));
      botao.textContent = vaiExpandir ? "Ocultar explicação completa" : "Ver explicação completa";
      explicacao.classList.toggle("esta-expandida", vaiExpandir);
    });
    return botao;
  },

  criarExplicacao(termo, prefixo) {
    const explicacao = InterfaceDom.criarElemento("div", "termo-explicacao");
    explicacao.id = `${prefixo}-explicacao`;
    const interior = InterfaceDom.criarElemento("div", "termo-explicacao-interior");
    termo.conceitos.forEach((conceito) => {
      const paragrafo = InterfaceDom.criarElemento("p", "texto-explicacao");
      paragrafo.innerHTML = Conteudo.converterMarcacoes(conceito.explicacao);
      const exemplo = InterfaceDom.criarElemento("p", "texto-exemplo");
      exemplo.appendChild(InterfaceDom.criarElemento("strong", "", "Exemplo de uso: "));
      const textoExemplo = document.createElement("span");
      textoExemplo.innerHTML = Conteudo.converterMarcacoes(conceito.exemplo);
      exemplo.appendChild(textoExemplo);
      interior.append(paragrafo, exemplo);
    });
    explicacao.appendChild(interior);
    return explicacao;
  },

  textoParaOuvir(termo, explicacao) {
    const partes = [termo.nome].concat(termo.conceitos.map((conceito) => conceito.resumo));
    if (explicacao.classList.contains("esta-expandida")) {
      explicacao.querySelectorAll("p").forEach((paragrafo) => partes.push(paragrafo.textContent));
    }
    return partes.join(". ").replace(/\.\./g, ".");
  },

  criarFontes(termo, prefixo) {
    const secao = InterfaceDom.criarElemento("section", "termo-fontes");
    secao.setAttribute("aria-labelledby", `${prefixo}-titulo-fontes`);
    const titulo = InterfaceDom.criarElemento("h3", "", termo.fontes.length > 1 ? "Fontes" : "Fonte");
    titulo.id = `${prefixo}-titulo-fontes`;
    const lista = document.createElement("ul");
    termo.fontes.forEach((fonte) => {
      const item = document.createElement("li");
      item.appendChild(InterfaceDom.criarLinkExterno(fonte.url, fonte.titulo));
      lista.appendChild(item);
    });
    if (termo.video && termo.videoOrigem) {
      const item = document.createElement("li");
      item.append("Vídeo: ", InterfaceDom.criarLinkExterno(termo.videoOrigem, `canal ${CANAL_LIBRAS.nome}`));
      lista.appendChild(item);
    }
    secao.append(titulo, lista);
    return secao;
  },

  criarAvaliacao(termo, prefixo) {
    const secao = InterfaceDom.criarElemento("section", "termo-avaliacao");
    secao.setAttribute("aria-labelledby", `${prefixo}-titulo-avaliacao`);
    const titulo = InterfaceDom.criarElemento("h3", "", "Esta explicação foi útil?");
    titulo.id = `${prefixo}-titulo-avaliacao`;
    const botoes = InterfaceDom.criarElemento("div", "botoes-avaliacao");
    const retorno = InterfaceDom.criarElemento("p", "retorno-avaliacao");
    retorno.setAttribute("aria-live", "polite");

    const opcoes = [
      { rotulo: "Útil", util: true },
      { rotulo: "Não útil", util: false }
    ];
    opcoes.forEach((opcao) => {
      const botao = InterfaceDom.criarBotao("botao-avaliacao", opcao.rotulo);
      botao.setAttribute("aria-pressed", "false");
      botao.addEventListener("click", () => {
        Acessibilidade.registrarAvaliacao(termo.id, opcao.util);
        botoes.querySelectorAll("button").forEach((outro) => {
          outro.setAttribute("aria-pressed", String(outro === botao));
        });
        retorno.textContent = "Obrigado pela avaliação.";
      });
      botoes.appendChild(botao);
    });

    secao.append(titulo, botoes, retorno);
    return secao;
  },

  criarSugestao(termo, prefixo) {
    const secao = InterfaceDom.criarElemento("section", "termo-sugestao");
    const idFormulario = `${prefixo}-formulario-sugestao`;
    const idCampo = `${prefixo}-campo-sugestao`;
    const idErro = `${prefixo}-erro-sugestao`;

    const botaoAbrir = InterfaceDom.criarBotao("botao-sugerir", "Sugerir revisão");
    botaoAbrir.setAttribute("aria-expanded", "false");
    botaoAbrir.setAttribute("aria-controls", idFormulario);

    const formulario = InterfaceDom.criarElemento("form", "formulario-sugestao");
    formulario.id = idFormulario;
    formulario.noValidate = true;
    const rotulo = InterfaceDom.criarElemento("label", "", "Sua sugestão de revisão");
    rotulo.htmlFor = idCampo;
    const campo = InterfaceDom.criarElemento("textarea", "campo-sugestao");
    campo.id = idCampo;
    campo.rows = 4;
    campo.setAttribute("aria-describedby", idErro);
    const erro = InterfaceDom.criarElemento("p", "erro-sugestao");
    erro.id = idErro;
    const botaoEnviar = InterfaceDom.criarElemento("button", "botao-enviar-sugestao", "Enviar sugestão");
    botaoEnviar.type = "submit";
    const retorno = InterfaceDom.criarElemento("p", "retorno-sugestao");
    retorno.setAttribute("aria-live", "polite");
    formulario.append(rotulo, campo, erro, botaoEnviar);

    botaoAbrir.addEventListener("click", () => {
      const vaiAbrir = botaoAbrir.getAttribute("aria-expanded") !== "true";
      botaoAbrir.setAttribute("aria-expanded", String(vaiAbrir));
      formulario.classList.toggle("esta-aberto", vaiAbrir);
      if (vaiAbrir) {
        campo.focus();
      }
    });

    formulario.addEventListener("submit", (evento) => {
      evento.preventDefault();
      const texto = campo.value.trim();
      if (!texto) {
        erro.textContent = "Escreva a sugestão antes de enviar.";
        campo.setAttribute("aria-invalid", "true");
        retorno.textContent = "";
        campo.focus();
        return;
      }
      Acessibilidade.registrarSugestao(termo.id, texto);
      erro.textContent = "";
      campo.removeAttribute("aria-invalid");
      campo.value = "";
      retorno.textContent = "Sugestão registrada.";
    });

    secao.append(botaoAbrir, formulario, retorno);
    return secao;
  }
};
