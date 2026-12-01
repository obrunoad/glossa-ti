const Conteudo = {
  normalizar(texto) {
    return String(texto)
      .normalize("NFD")
      .replace(/\p{M}/gu, "")
      .toLowerCase();
  },

  letraInicial(termo) {
    return this.normalizar(termo.nome).charAt(0).toUpperCase();
  },

  listarTermos() {
    return TERMOS.slice().sort((a, b) => a.nome.localeCompare(b.nome, "pt-BR"));
  },

  buscarPorId(id) {
    return TERMOS.find((termo) => termo.id === id) || null;
  },

  filtrarPorLetra(letra) {
    const letraProcurada = letra.toUpperCase();
    return this.listarTermos().filter((termo) => this.letraInicial(termo) === letraProcurada);
  },

  termosComVideo() {
    return this.listarTermos().filter((termo) => Boolean(termo.video));
  },

  letrasDisponiveis() {
    const letras = this.listarTermos().map((termo) => this.letraInicial(termo));
    return Array.from(new Set(letras));
  },

  escaparHtml(texto) {
    return String(texto)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  },

  nomeNoMeioDaFrase(nome) {
    const maiusculas = nome.match(/\p{Lu}/gu) || [];
    return maiusculas.length > 1 ? nome : nome.toLowerCase();
  },

  converterMarcacoes(texto) {
    return this.escaparHtml(texto).replace(/\{([a-z0-9-]+)(?:\|([^}]+))?\}/g, (marcacao, id, textoExibido) => {
      const termo = this.buscarPorId(id);
      if (!termo) {
        return textoExibido || id;
      }
      const rotulo = textoExibido || this.escaparHtml(this.nomeNoMeioDaFrase(termo.nome));
      return `<a href="#termo-${id}" data-termo="${id}">${rotulo}</a>`;
    });
  }
};
