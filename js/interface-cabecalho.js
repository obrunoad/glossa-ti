const InterfaceCabecalho = {
  intervaloDaTroca: 7000,
  indiceAtivo: 0,
  temporizador: null,
  fotos: [],

  iniciar() {
    this.fotos = Array.from(document.querySelectorAll("#topo-fotos .topo-foto"));
    this.atualizar();
  },

  mostrarFoto(indice) {
    this.indiceAtivo = indice;
    this.fotos.forEach((foto, posicao) => {
      foto.classList.toggle("esta-visivel", posicao === indice);
    });
  },

  atualizar() {
    clearInterval(this.temporizador);
    this.temporizador = null;
    if (this.fotos.length < 2 || Acessibilidade.animacoesReduzidas()) {
      this.mostrarFoto(0);
      return;
    }
    this.temporizador = setInterval(() => {
      this.mostrarFoto((this.indiceAtivo + 1) % this.fotos.length);
    }, this.intervaloDaTroca);
  }
};
