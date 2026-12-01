const Acessibilidade = {
  chavePreferencias: "glossa-ti-preferencias",
  chaveAvaliacoes: "glossa-ti-avaliacoes",
  chaveSugestoes: "glossa-ti-sugestoes",
  niveisFonte: ["normal", "grande", "maior"],
  falaAtual: null,

  preferencias: {
    altoContraste: false,
    tamanhoFonte: 0,
    animacoesPausadas: false
  },

  lerArmazenado(chave, valorPadrao) {
    try {
      const valor = JSON.parse(localStorage.getItem(chave));
      return valor === null ? valorPadrao : valor;
    } catch (erro) {
      return valorPadrao;
    }
  },

  salvarArmazenado(chave, valor) {
    try {
      localStorage.setItem(chave, JSON.stringify(valor));
    } catch (erro) {
      return;
    }
  },

  suportaFala() {
    return "speechSynthesis" in window && "SpeechSynthesisUtterance" in window;
  },

  escolherVozPortugues() {
    const vozes = window.speechSynthesis.getVoices();
    return (
      vozes.find((voz) => voz.lang === "pt-BR") ||
      vozes.find((voz) => voz.lang.toLowerCase().startsWith("pt")) ||
      null
    );
  },

  falar(texto, aoTerminar) {
    if (!this.suportaFala()) {
      return;
    }
    this.pararFala();
    const fala = new SpeechSynthesisUtterance(texto);
    fala.lang = "pt-BR";
    const voz = this.escolherVozPortugues();
    if (voz) {
      fala.voice = voz;
    }
    const finalizar = () => {
      if (this.falaAtual === fala) {
        this.falaAtual = null;
      }
      if (aoTerminar) {
        aoTerminar();
      }
    };
    fala.onend = finalizar;
    fala.onerror = finalizar;
    this.falaAtual = fala;
    window.speechSynthesis.speak(fala);
  },

  pararFala() {
    if (!this.suportaFala()) {
      return;
    }
    this.falaAtual = null;
    window.speechSynthesis.cancel();
  },

  carregarPreferencias() {
    const salvas = this.lerArmazenado(this.chavePreferencias, {});
    this.preferencias = {
      altoContraste: salvas.altoContraste === true,
      tamanhoFonte: [0, 1, 2].includes(salvas.tamanhoFonte) ? salvas.tamanhoFonte : 0,
      animacoesPausadas: salvas.animacoesPausadas === true
    };
    this.aplicarPreferencias();
  },

  aplicarPreferencias() {
    const raiz = document.documentElement;
    raiz.classList.toggle("alto-contraste", this.preferencias.altoContraste);
    raiz.classList.toggle("animacoes-pausadas", this.preferencias.animacoesPausadas);
    raiz.dataset.tamanhoFonte = this.niveisFonte[this.preferencias.tamanhoFonte];
  },

  atualizarPreferencia(nome, valor) {
    this.preferencias[nome] = valor;
    this.salvarArmazenado(this.chavePreferencias, this.preferencias);
    this.aplicarPreferencias();
  },

  alternarAltoContraste() {
    this.atualizarPreferencia("altoContraste", !this.preferencias.altoContraste);
    return this.preferencias.altoContraste;
  },

  alternarAnimacoes() {
    this.atualizarPreferencia("animacoesPausadas", !this.preferencias.animacoesPausadas);
    return this.preferencias.animacoesPausadas;
  },

  aumentarFonte() {
    const nivel = Math.min(this.preferencias.tamanhoFonte + 1, this.niveisFonte.length - 1);
    this.atualizarPreferencia("tamanhoFonte", nivel);
    return nivel;
  },

  diminuirFonte() {
    const nivel = Math.max(this.preferencias.tamanhoFonte - 1, 0);
    this.atualizarPreferencia("tamanhoFonte", nivel);
    return nivel;
  },

  animacoesReduzidas() {
    const sistemaPedeMenosMovimento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    return sistemaPedeMenosMovimento || this.preferencias.animacoesPausadas;
  },

  registrarAvaliacao(idTermo, util) {
    const avaliacoes = this.lerArmazenado(this.chaveAvaliacoes, []);
    avaliacoes.push({ idTermo, util: Boolean(util), dataHora: new Date().toISOString() });
    this.salvarArmazenado(this.chaveAvaliacoes, avaliacoes);
  },

  registrarSugestao(idTermo, texto) {
    const sugestoes = this.lerArmazenado(this.chaveSugestoes, []);
    sugestoes.push({ idTermo, texto: String(texto).trim(), dataHora: new Date().toISOString() });
    this.salvarArmazenado(this.chaveSugestoes, sugestoes);
  }
};
