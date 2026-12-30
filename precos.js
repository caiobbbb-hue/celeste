/* PREÇOS: mude só aqui. Use ponto no lugar da vírgula (39.90). */
window.PRECOS = {
  principal: 39,            // TROCAR: preço cobrado no pagamento
  principalNaTela: '39',    // TROCAR: como o preço aparece logo depois do recado em vídeo
  saida: 24.90,             // TROCAR: preço da tela de quem tenta sair

  minutosReserva: 10,       // TROCAR: relógio "fica reservado por" (na original não vale nada: no zero só muda a frase)
  minutosPix: 10,           // TROCAR: relógio da tela do Pix (na original também não vale nada)

  linkEntrega: 'app/index.html'   // o aplicativo que abre depois do pagamento. Vazio = só mostra um aviso.
};
/* ATENÇÃO: o áudio do recado FALA "39 reais". Se mudar o preço, grave outro áudio e corrija a legenda em legendas-celeste.js. */
