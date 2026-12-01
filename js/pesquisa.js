const Pesquisa = {
  chaveRecentes: "glossa-ti-pesquisas-recentes",
  limiteRecentes: 5,

  buscar(texto) {
    const procurado = Conteudo.normalizar(texto).trim();
    const termos = Conteudo.listarTermos();
    if (!procurado) {
      return termos;
    }
    return termos.filter((termo) => {
      const nomeContem = Conteudo.normalizar(termo.nome).includes(procurado);
      const resumoContem = termo.conceitos.some((conceito) =>
        Conteudo.normalizar(conceito.resumo).includes(procurado)
      );
      return nomeContem || resumoContem;
    });
  },

  registrarPesquisa(termoBuscado) {
    const texto = String(termoBuscado).trim();
    if (!texto) {
      return;
    }
    const textoNormalizado = Conteudo.normalizar(texto);
    const outras = this.listarRecentes().filter(
      (pesquisa) => Conteudo.normalizar(pesquisa.termoBuscado) !== textoNormalizado
    );
    const recentes = [{ termoBuscado: texto, dataHora: new Date().toISOString() }]
      .concat(outras)
      .slice(0, this.limiteRecentes);
    try {
      localStorage.setItem(this.chaveRecentes, JSON.stringify(recentes));
    } catch (erro) {
      return;
    }
  },

  listarRecentes() {
    try {
      const salvas = JSON.parse(localStorage.getItem(this.chaveRecentes));
      return Array.isArray(salvas) ? salvas : [];
    } catch (erro) {
      return [];
    }
  }
};
