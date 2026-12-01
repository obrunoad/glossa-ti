const Interface = {
  alfabeto: "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split(""),
  textoAvisoLibras: "Tradução para LIBRAS em andamento",
  textoAudioIndisponivel: "Áudio indisponível neste navegador",
  letraAtiva: null,
  termoNoModal: null,
  elementoQueAbriu: null,
  botaoFalando: null,
  elementos: {},

  iniciar() {
    this.elementos = {
      formularioBusca: document.getElementById("formulario-busca"),
      campoBusca: document.getElementById("campo-busca"),
      listaLetras: document.getElementById("lista-letras"),
      blocoRecentes: document.getElementById("pesquisas-recentes"),
      listaRecentes: document.getElementById("lista-recentes"),
      statusLista: document.getElementById("status-lista"),
      listaTermos: document.getElementById("lista-termos"),
      modal: document.getElementById("modal-termo"),
      conteudoModal: document.getElementById("modal-conteudo")
    };
    this.montarFiltroLetras();
    this.configurarBusca();
    this.configurarCliqueNosCards();
    this.configurarModal();
    this.mostrarRecentes();
    this.atualizarLista();
    this.abrirTermoDoEndereco();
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
    this.pararAudio();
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

    const rodape = this.criarElemento("div", "card-acoes");
    if (termo.video) {
      rodape.appendChild(this.criarElemento("span", "selo-libras", "LIBRAS"));
    }
    const botaoOuvir = this.criarBotaoOuvir(termo.nome, () =>
      `${termo.nome}. ${termo.conceitos[0].resumo}`
    );
    rodape.appendChild(botaoOuvir);
    item.appendChild(rodape);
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

  configurarModal() {
    const modal = this.elementos.modal;
    modal.addEventListener("close", () => this.aoFecharModal());
    modal.addEventListener("click", (evento) => {
      if (evento.target === modal) {
        modal.close();
      }
    });
    this.elementos.conteudoModal.addEventListener("click", (evento) => {
      const linkInterno = evento.target.closest("a[data-termo]");
      if (!linkInterno) {
        return;
      }
      evento.preventDefault();
      this.trocarTermoNoModal(linkInterno.dataset.termo);
    });
    window.addEventListener("hashchange", () => this.abrirTermoDoEndereco());
  },

  idDoEndereco() {
    const correspondencia = window.location.hash.match(/^#termo-([a-z0-9-]+)$/);
    return correspondencia ? correspondencia[1] : null;
  },

  abrirTermoDoEndereco() {
    const id = this.idDoEndereco();
    if (!id || !Conteudo.buscarPorId(id)) {
      return;
    }
    if (this.elementos.modal.open) {
      this.trocarTermoNoModal(id);
    } else {
      this.abrirTermo(id, null);
    }
  },

  abrirTermo(id, elementoOrigem) {
    const termo = Conteudo.buscarPorId(id);
    if (!termo) {
      return;
    }
    const textoBusca = this.elementos.campoBusca.value.trim();
    if (textoBusca) {
      Pesquisa.registrarPesquisa(textoBusca);
      this.mostrarRecentes();
    }
    this.elementoQueAbriu = elementoOrigem;
    this.pararAudio();
    this.preencherModal(termo);
    const modal = this.elementos.modal;
    if (!modal.open) {
      modal.showModal();
    }
    modal.classList.add("esta-aberto");
    this.focarNomeDoTermo();
  },

  trocarTermoNoModal(id) {
    const termo = Conteudo.buscarPorId(id);
    if (!termo || (this.termoNoModal && this.termoNoModal.id === id)) {
      return;
    }
    this.pararAudio();
    this.preencherModal(termo);
    const conteudo = this.elementos.conteudoModal;
    conteudo.classList.remove("esta-trocando");
    void conteudo.offsetWidth;
    conteudo.classList.add("esta-trocando");
    this.focarNomeDoTermo();
  },

  focarNomeDoTermo() {
    const nome = document.getElementById("modal-nome");
    if (nome) {
      nome.focus();
    }
  },

  aoFecharModal() {
    this.pararAudio();
    const video = this.elementos.conteudoModal.querySelector("video");
    if (video) {
      video.pause();
    }
    this.elementos.modal.classList.remove("esta-aberto");
    const idFechado = this.termoNoModal ? this.termoNoModal.id : null;
    this.termoNoModal = null;
    history.replaceState(null, "", window.location.pathname + window.location.search);
    this.devolverFoco(idFechado);
  },

  devolverFoco(idFechado) {
    let alvo = this.elementoQueAbriu;
    if (!alvo || !alvo.isConnected) {
      alvo = this.elementos.listaTermos.querySelector(`.card-abrir[data-termo="${idFechado}"]`);
    }
    this.elementoQueAbriu = null;
    (alvo || this.elementos.listaTermos).focus();
  },

  preencherModal(termo) {
    this.termoNoModal = termo;
    history.replaceState(null, "", `#termo-${termo.id}`);
    const conteudo = this.elementos.conteudoModal;
    conteudo.replaceChildren();

    const cabecalho = this.criarElemento("div", "modal-cabecalho");
    const nome = this.criarElemento("h2", "modal-nome", termo.nome);
    nome.id = "modal-nome";
    nome.tabIndex = -1;
    const botaoFechar = this.criarBotao("modal-fechar", "Fechar");
    botaoFechar.addEventListener("click", () => this.elementos.modal.close());
    cabecalho.append(nome, botaoFechar);
    conteudo.appendChild(cabecalho);

    conteudo.appendChild(this.criarMidiaLibras(termo));

    termo.conceitos.forEach((conceito) => {
      conteudo.appendChild(this.criarElemento("p", "modal-resumo", conceito.resumo));
    });

    const explicacao = this.criarExplicacao(termo);
    const botaoExplicacao = this.criarBotao("botao-explicacao", "Ver explicação completa");
    botaoExplicacao.setAttribute("aria-expanded", "false");
    botaoExplicacao.setAttribute("aria-controls", explicacao.id);
    botaoExplicacao.addEventListener("click", () => {
      const vaiExpandir = botaoExplicacao.getAttribute("aria-expanded") !== "true";
      botaoExplicacao.setAttribute("aria-expanded", String(vaiExpandir));
      botaoExplicacao.textContent = vaiExpandir ? "Ocultar explicação completa" : "Ver explicação completa";
      explicacao.classList.toggle("esta-expandida", vaiExpandir);
    });
    conteudo.append(botaoExplicacao, explicacao);

    const botaoOuvir = this.criarBotaoOuvir(termo.nome, () => this.textoParaOuvir(termo, explicacao));
    botaoOuvir.classList.add("modal-ouvir");
    conteudo.appendChild(botaoOuvir);

    conteudo.appendChild(this.criarFontes(termo));
    conteudo.appendChild(this.criarAvaliacao(termo));
    conteudo.appendChild(this.criarSugestao(termo));
  },

  criarAvisoLibras() {
    return this.criarElemento("p", "aviso-libras", this.textoAvisoLibras);
  },

  criarMidiaLibras(termo) {
    const midia = this.criarElemento("div", "modal-midia");
    if (!termo.video) {
      midia.appendChild(this.criarAvisoLibras());
      return midia;
    }
    const video = document.createElement("video");
    video.className = "video-libras";
    video.autoplay = true;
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

  criarExplicacao(termo) {
    const explicacao = this.criarElemento("div", "modal-explicacao");
    explicacao.id = "modal-explicacao";
    const interior = this.criarElemento("div", "modal-explicacao-interior");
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

  criarFontes(termo) {
    const secao = this.criarElemento("section", "modal-fontes");
    secao.setAttribute("aria-labelledby", "titulo-fontes");
    const titulo = this.criarElemento("h3", "", termo.fontes.length > 1 ? "Fontes" : "Fonte");
    titulo.id = "titulo-fontes";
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

  criarAvaliacao(termo) {
    const secao = this.criarElemento("section", "modal-avaliacao");
    secao.setAttribute("aria-labelledby", "titulo-avaliacao");
    const titulo = this.criarElemento("h3", "", "Esta explicação foi útil?");
    titulo.id = "titulo-avaliacao";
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

  criarSugestao(termo) {
    const secao = this.criarElemento("section", "modal-sugestao");
    const botaoAbrir = this.criarBotao("botao-sugerir", "Sugerir revisão");
    botaoAbrir.setAttribute("aria-expanded", "false");
    botaoAbrir.setAttribute("aria-controls", "formulario-sugestao");

    const formulario = this.criarElemento("form", "formulario-sugestao");
    formulario.id = "formulario-sugestao";
    formulario.noValidate = true;
    const rotulo = this.criarElemento("label", "", "Sua sugestão de revisão");
    rotulo.htmlFor = "campo-sugestao";
    const campo = this.criarElemento("textarea", "campo-sugestao");
    campo.id = "campo-sugestao";
    campo.rows = 4;
    campo.setAttribute("aria-describedby", "erro-sugestao");
    const erro = this.criarElemento("p", "erro-sugestao");
    erro.id = "erro-sugestao";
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
