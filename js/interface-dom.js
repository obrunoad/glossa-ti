const InterfaceDom = {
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

  reiniciarClasse(elemento, classe) {
    elemento.classList.remove(classe);
    void elemento.offsetWidth;
    elemento.classList.add(classe);
  }
};
