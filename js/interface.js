const Interface = {
  alfabeto: "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split(""),
  textoAvisoLibras: "Tradução para LIBRAS em andamento",
  textoAudioIndisponivel: "Áudio indisponível neste navegador",
  consultaTelaPequena: "(max-width: 820px)",
  livrosPorPrateleira: 5,
  largurasDosLivros: [94, 84, 90, 97, 80, 86, 88, 92, 95, 83],
  recuosDosLivros: [0, 8, 3, 0, 12, 5, 0, 6, 2, 10],
  quantidadeDeCoresDosLivros: 4,
  letraAtiva: null,
  termoAtual: null,
  idDoLivroMarcado: null,
  elementoQueAbriu: null,
  botaoFalando: null,
  aberturaPendente: 0,
  modalPrecisaLimpar: false,
  elementos: {},

  iniciar() {
    this.elementos = {
      formularioBusca: document.getElementById("formulario-busca"),
      campoBusca: document.getElementById("campo-busca"),
      listaLetras: document.getElementById("lista-letras"),
      blocoRecentes: document.getElementById("pesquisas-recentes"),
      listaRecentes: document.getElementById("lista-recentes"),
      statusLista: document.getElementById("status-lista"),
      prateleiras: document.getElementById("lista-termos"),
      painel: document.getElementById("painel-termo"),
      modal: document.getElementById("modal-termo"),
      conteudoModal: document.getElementById("modal-conteudo")
    };
    this.posicaoNaEstante = new Map(Conteudo.listarTermos().map((termo, posicao) => [termo.id, posicao]));
    this.montarFiltroLetras();
    this.configurarBusca();
    this.configurarEstante();
    this.configurarExibicaoDoTermo();
    this.mostrarRecentes();
    this.atualizarLista();
    Carrossel.iniciar();
    this.mostrarTermoInicial();
  },

  ehTelaPequena() {
    return window.matchMedia(this.consultaTelaPequena).matches;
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

  criarBotao(classe, texto) {
    const botao = this.criarElemento("button", classe, texto);
    botao.type = "button";
    return botao;
  },

  criarLinkExterno(url, texto) {
    const link = this.criarElemento("a", "", texto);
    link.href = url;
    link.target = "_blank";
    link.rel = "noopener";
    return link;
  },

  montarFiltroLetras() {
    const disponiveis = Conteudo.letrasDisponiveis();
    const letras = ["Todas"].concat(this.alfabeto);
    letras.forEach((letra) => {
      const item = document.createElement("li");
      const botao = this.criarBotao("botao-letra", letra);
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
    const textoBusca = this.elementos.campoBusca.value.trim();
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
      const prateleira = this.criarElemento("div", "prateleira");
      const pilha = this.criarElemento("ul", "pilha");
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
    const livro = this.criarBotao(`livro livro-cor-${corDoLivro}`);
    livro.dataset.termo = termo.id;
    livro.style.setProperty("--largura", `${this.largurasDosLivros[variacao]}%`);
    livro.style.setProperty("--recuo", `${this.recuosDosLivros[variacao]}px`);
    livro.style.setProperty("--ordem", ordem);
    if (this.idDoLivroMarcado === termo.id) {
      livro.setAttribute("aria-current", "true");
    }
    livro.appendChild(this.criarElemento("span", "livro-rotulo", termo.nome));
    if (termo.video) {
      const selo = this.criarElemento("span", "selo-libras");
      selo.append(this.criarElemento("span", "somente-leitor", ", com vídeo em "), "LIBRAS");
      livro.appendChild(selo);
    }
    return livro;
  },

  configurarEstante() {
    const estante = this.elementos.prateleiras;
    estante.addEventListener("click", (evento) => {
      const livro = evento.target.closest(".livro");
      if (livro) {
        this.mostrarTermo(livro.dataset.termo, livro, { registrarBusca: true });
      }
    });
    estante.addEventListener("animationend", (evento) => {
      evento.target.classList.remove("esta-balancando");
    });
  },

  livroDoTermo(id) {
    return this.elementos.prateleiras.querySelector(`.livro[data-termo="${id}"]`);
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
      livro.classList.remove("esta-balancando");
      void livro.offsetWidth;
      livro.classList.add("esta-balancando");
    }
    return livro;
  },

  esperarBalanco(livro, aoTerminar) {
    const emAndamento = livro && livro.getAnimations && livro.getAnimations().length > 0;
    if (!emAndamento) {
      aoTerminar();
      return;
    }
    let concluido = false;
    const concluir = () => {
      if (!concluido) {
        concluido = true;
        aoTerminar();
      }
    };
    livro.addEventListener("animationend", concluir, { once: true });
    setTimeout(concluir, 800);
  },

  mostrarRecentes() {
    const recentes = Pesquisa.listarRecentes();
    const lista = this.elementos.listaRecentes;
    lista.replaceChildren();
    recentes.forEach((pesquisa) => {
      const item = document.createElement("li");
      const chip = this.criarBotao("chip-recente", pesquisa.termoBuscado);
      chip.addEventListener("click", () => this.buscarComTexto(pesquisa.termoBuscado));
      item.appendChild(chip);
      lista.appendChild(item);
    });
    this.elementos.blocoRecentes.hidden = recentes.length === 0;
  },

  mostrarTermo(id, origem, opcoes) {
    const termo = Conteudo.buscarPorId(id);
    if (!termo) {
      return;
    }
    const configuracao = opcoes || {};
    const textoBusca = this.elementos.campoBusca.value.trim();
    if (configuracao.registrarBusca && textoBusca) {
      Pesquisa.registrarPesquisa(textoBusca);
      this.mostrarRecentes();
    }
    const vemDaEstante = Boolean(origem && origem.classList.contains("livro"));
    const livro = this.marcarLivro(id, vemDaEstante);
    const numeroDaAbertura = ++this.aberturaPendente;
    this.esperarBalanco(vemDaEstante ? livro : null, () => {
      if (numeroDaAbertura !== this.aberturaPendente) {
        return;
      }
      if (this.ehTelaPequena()) {
        this.abrirNoModal(termo, origem);
      } else {
        this.exibirTermo(termo, "painel");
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
      this.marcarLivro(primeiro.id, false);
      this.exibirTermo(primeiro, "painel", { semAutoplay: Acessibilidade.animacoesReduzidas() });
    }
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
    const destino = this.destinoDoPrefixo(prefixo);
    this.pararAudio();
    this.pausarVideos(destino);
    destino.replaceChildren(this.renderizarTermo(termo, prefixo, opcoes || {}));
    destino.classList.remove("esta-trocando");
    void destino.offsetWidth;
    destino.classList.add("esta-trocando");
    this.termoAtual = termo;
    history.replaceState(null, "", `#termo-${termo.id}`);
  },

  trocarTermo(id, prefixo) {
    const termo = Conteudo.buscarPorId(id);
    if (!termo) {
      return;
    }
    this.marcarLivro(id, true);
    this.exibirTermo(termo, prefixo);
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

  configurarExibicaoDoTermo() {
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
    window.addEventListener("hashchange", () => this.abrirTermoDoEndereco());
    window.matchMedia(this.consultaTelaPequena).addEventListener("change", () => this.aoMudarTamanhoDaTela());
  },

  aoMudarTamanhoDaTela() {
    if (this.ehTelaPequena()) {
      return;
    }
    const termoQueEstavaAberto = this.termoAtual;
    if (this.elementos.modal.open) {
      this.fecharModal();
    }
    if (termoQueEstavaAberto) {
      this.marcarLivro(termoQueEstavaAberto.id, false);
      this.exibirTermo(termoQueEstavaAberto, "painel");
    } else if (!this.elementos.painel.hasChildNodes()) {
      this.mostrarPrimeiroTermoComVideo();
    }
  },

  idDoEndereco() {
    const correspondencia = window.location.hash.match(/^#termo-([a-z0-9-]+)$/);
    return correspondencia ? correspondencia[1] : null;
  },

  abrirTermoDoEndereco() {
    const id = this.idDoEndereco();
    if (!id || !Conteudo.buscarPorId(id) || (this.termoAtual && this.termoAtual.id === id)) {
      return;
    }
    if (this.elementos.modal.open) {
      this.trocarTermo(id, "modal");
    } else {
      this.mostrarTermo(id, null);
    }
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
    this.termoAtual = null;
    history.replaceState(null, "", window.location.pathname + window.location.search);
    this.devolverFoco(idFechado);
  },

  devolverFoco(idFechado) {
    let alvo = this.elementoQueAbriu;
    if (!alvo || !alvo.isConnected) {
      alvo = idFechado ? this.livroDoTermo(idFechado) : null;
    }
    this.elementoQueAbriu = null;
    (alvo || this.elementos.prateleiras).focus();
  },

  criarBotaoOuvir(nomeTermo, obterTexto) {
    const botao = this.criarBotao("botao-ouvir", "Ouvir");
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
    const livroAberto = this.criarElemento("article", "livro-aberto");
    livroAberto.setAttribute("aria-labelledby", `${prefixo}-nome`);

    const paginaEsquerda = this.criarElemento("div", "pagina-livro pagina-esquerda");
    paginaEsquerda.appendChild(this.criarMidiaLibras(termo, opcoes.semAutoplay));

    const paginaDireita = this.criarElemento("div", "pagina-livro pagina-direita");
    const cabecalho = this.criarElemento("div", "termo-cabecalho");
    const nome = this.criarElemento("h2", "termo-nome", termo.nome);
    nome.id = `${prefixo}-nome`;
    nome.tabIndex = -1;
    cabecalho.appendChild(nome);
    if (prefixo === "modal") {
      const botaoFechar = this.criarBotao("botao-fechar", "Fechar");
      botaoFechar.addEventListener("click", () => this.fecharModal());
      cabecalho.appendChild(botaoFechar);
    }
    paginaDireita.appendChild(cabecalho);

    termo.conceitos.forEach((conceito) => {
      paginaDireita.appendChild(this.criarElemento("p", "termo-resumo", conceito.resumo));
    });

    const explicacao = this.criarExplicacao(termo, prefixo);
    const acoes = this.criarElemento("div", "termo-acoes");
    const botaoOuvir = this.criarBotaoOuvir(termo.nome, () => this.textoParaOuvir(termo, explicacao));
    const botaoExplicacao = this.criarBotao("botao-explicacao", "Ver explicação completa");
    botaoExplicacao.setAttribute("aria-expanded", "false");
    botaoExplicacao.setAttribute("aria-controls", explicacao.id);
    botaoExplicacao.addEventListener("click", () => {
      const vaiExpandir = botaoExplicacao.getAttribute("aria-expanded") !== "true";
      botaoExplicacao.setAttribute("aria-expanded", String(vaiExpandir));
      botaoExplicacao.textContent = vaiExpandir ? "Ocultar explicação completa" : "Ver explicação completa";
      explicacao.classList.toggle("esta-expandida", vaiExpandir);
    });
    acoes.append(botaoOuvir, botaoExplicacao);
    paginaDireita.append(acoes, explicacao);

    paginaDireita.appendChild(this.criarFontes(termo, prefixo));
    paginaDireita.appendChild(this.criarAvaliacao(termo, prefixo));
    paginaDireita.appendChild(this.criarSugestao(termo, prefixo));

    livroAberto.append(paginaEsquerda, paginaDireita);
    return livroAberto;
  },

  criarAvisoLibras() {
    return this.criarElemento("p", "aviso-libras", this.textoAvisoLibras);
  },

  criarMidiaLibras(termo, semAutoplay) {
    const midia = this.criarElemento("div", "termo-midia");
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

  criarExplicacao(termo, prefixo) {
    const explicacao = this.criarElemento("div", "termo-explicacao");
    explicacao.id = `${prefixo}-explicacao`;
    const interior = this.criarElemento("div", "termo-explicacao-interior");
    termo.conceitos.forEach((conceito) => {
      const paragrafo = this.criarElemento("p", "texto-explicacao");
      paragrafo.innerHTML = Conteudo.converterMarcacoes(conceito.explicacao);
      const exemplo = this.criarElemento("p", "texto-exemplo");
      exemplo.appendChild(this.criarElemento("strong", "", "Exemplo de uso: "));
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
    const secao = this.criarElemento("section", "termo-fontes");
    secao.setAttribute("aria-labelledby", `${prefixo}-titulo-fontes`);
    const titulo = this.criarElemento("h3", "", termo.fontes.length > 1 ? "Fontes" : "Fonte");
    titulo.id = `${prefixo}-titulo-fontes`;
    const lista = document.createElement("ul");
    termo.fontes.forEach((fonte) => {
      const item = document.createElement("li");
      item.appendChild(this.criarLinkExterno(fonte.url, fonte.titulo));
      lista.appendChild(item);
    });
    if (termo.video && termo.videoOrigem) {
      const item = document.createElement("li");
      item.append("Vídeo: ", this.criarLinkExterno(termo.videoOrigem, `canal ${CANAL_LIBRAS.nome}`));
      lista.appendChild(item);
    }
    secao.append(titulo, lista);
    return secao;
  },

  criarAvaliacao(termo, prefixo) {
    const secao = this.criarElemento("section", "termo-avaliacao");
    secao.setAttribute("aria-labelledby", `${prefixo}-titulo-avaliacao`);
    const titulo = this.criarElemento("h3", "", "Esta explicação foi útil?");
    titulo.id = `${prefixo}-titulo-avaliacao`;
    const botoes = this.criarElemento("div", "botoes-avaliacao");
    const retorno = this.criarElemento("p", "retorno-avaliacao");
    retorno.setAttribute("aria-live", "polite");

    const opcoes = [
      { rotulo: "Útil", util: true },
      { rotulo: "Não útil", util: false }
    ];
    opcoes.forEach((opcao) => {
      const botao = this.criarBotao("botao-avaliacao", opcao.rotulo);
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
    const secao = this.criarElemento("section", "termo-sugestao");
    const idFormulario = `${prefixo}-formulario-sugestao`;
    const idCampo = `${prefixo}-campo-sugestao`;
    const idErro = `${prefixo}-erro-sugestao`;

    const botaoAbrir = this.criarBotao("botao-sugerir", "Sugerir revisão");
    botaoAbrir.setAttribute("aria-expanded", "false");
    botaoAbrir.setAttribute("aria-controls", idFormulario);

    const formulario = this.criarElemento("form", "formulario-sugestao");
    formulario.id = idFormulario;
    formulario.noValidate = true;
    const rotulo = this.criarElemento("label", "", "Sua sugestão de revisão");
    rotulo.htmlFor = idCampo;
    const campo = this.criarElemento("textarea", "campo-sugestao");
    campo.id = idCampo;
    campo.rows = 4;
    campo.setAttribute("aria-describedby", idErro);
    const erro = this.criarElemento("p", "erro-sugestao");
    erro.id = idErro;
    const botaoEnviar = this.criarElemento("button", "botao-enviar-sugestao", "Enviar sugestão");
    botaoEnviar.type = "submit";
    const retorno = this.criarElemento("p", "retorno-sugestao");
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

const Carrossel = {
  indiceAtivo: 0,
  pausadoPeloUsuario: false,
  pausadoPorInteracao: false,
  termos: [],
  cartoes: [],
  elementos: {},

  iniciar() {
    this.elementos = {
      carrossel: document.getElementById("carrossel"),
      faixa: document.getElementById("carrossel-faixa"),
      anterior: document.getElementById("carrossel-anterior"),
      pausar: document.getElementById("carrossel-pausar"),
      proximo: document.getElementById("carrossel-proximo"),
      modal: document.getElementById("modal-termo")
    };
    this.termos = Conteudo.termosComVideo();
    this.montar();
    this.configurar();
    this.ativar(0, false);
  },

  montar() {
    const total = this.termos.length;
    this.cartoes = this.termos.map((termo, indice) => {
      const item = Interface.criarElemento("li", "cartao-carrossel");
      item.setAttribute("role", "group");
      item.setAttribute("aria-roledescription", "slide");
      item.setAttribute("aria-label", `${indice + 1} de ${total}: ${termo.nome}`);

      const botao = Interface.criarBotao("cartao-carrossel-abrir");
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
      botao.append(video, Interface.criarElemento("span", "cartao-carrossel-nome", termo.nome));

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
        Interface.mostrarTermo(botao.dataset.termo, botao);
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

    this.elementos.modal.addEventListener("close", () => this.atualizarReproducao());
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
      !this.elementos.modal.open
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
