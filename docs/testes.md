# Casos de teste

Os testes são manuais e feitos abrindo `index.html` direto no navegador. Em tela larga (mais de 820px), o termo aparece no painel à direita da estante. Em tela estreita (até 820px, como no celular), o termo abre numa janela (dialog) sobre a página.

| ID | Cenário | Requisito | Entrada/Condição inicial | Procedimento | Resultado esperado | Resultado obtido |
|---|---|---|---|---|---|---|
| CT-01 | Busca por termo existente | RF-01 | Página aberta, campo de busca vazio | Digitar "rede" no campo "Buscar termo" | A estante mostra o livro "Rede" e a contagem de termos encontrados é anunciada | A preencher |
| CT-02 | Busca sem resultado | Cenário de erro | Página aberta, campo de busca vazio | Digitar "xyz" no campo "Buscar termo" | A estante fica vazia, aparece "Nenhum termo encontrado para 'xyz'." e as pesquisas recentes continuam visíveis | A preencher |
| CT-03 | Termo com vídeo em LIBRAS | RF-03 | Página aberta | Clicar no livro "Hardware" na estante | Em tela larga, o painel mostra Hardware com o vídeo em LIBRAS repetindo em loop; em tela estreita, o mesmo conteúdo abre no dialog | A preencher |
| CT-04 | Termo sem vídeo em LIBRAS | RF-05, CA-02 | Página aberta | Clicar no livro "API" na estante | No lugar do vídeo aparece o aviso "Tradução para LIBRAS em andamento" (no painel ou no dialog) | A preencher |
| CT-05 | Navegação só pelo teclado | RNF-03 | Página aberta, sem usar o mouse | Usar Tab até um livro da estante e pressionar Enter. Em tela larga, conferir o painel. Em tela estreita, pressionar Esc para fechar o dialog | Todo elemento focado tem foco visível. Em tela larga, o termo aparece no painel e o livro fica marcado. Em tela estreita, o dialog abre com o foco no nome do termo, o Esc fecha e o foco volta ao livro | A preencher |
| CT-06 | Arquivo de vídeo ausente | Situação excepcional | Renomear temporariamente `videos/software.mp4` | Clicar no livro "Software" e depois desfazer a renomeação | O aviso "Tradução para LIBRAS em andamento" aparece no lugar do vídeo, sem erro na página | A preencher |
