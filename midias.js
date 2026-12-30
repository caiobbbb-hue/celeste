/* IMAGENS, VÍDEOS E ÁUDIOS: troque os caminhos só aqui.
   Coloque o teu arquivo na pasta e mude o nome entre aspas. */
window.MIDIAS = {
  imagens: {
    dona:             'i/w/celeste-perfil.webp',       // foto redonda da apresentadora (480x480)
    donaApresentacao: 'i/w/celeste-apresentacao-huck.webp', // padrão: Luciano Huck (montagem conceitual, sem endosso)
    donaApresentacaoAlternativa: 'i/w/celeste-apresentacao-silvio.webp', // opção alternativa; troque os caminhos para alternar
    prova:            'i/w/celeste-casal.webp', // exemplo ficcional, não é depoimento de cliente
    borrado:          'i/w/rosto-borrado.webp',              // derivado do retrato nítido em app/img/retrato.jpg (desfoque aprovado de 3,5%)
    cartasOlhar:      'i/w/cartas-olhar.webp',     // 3 cartas viradas, 1ª escolha (552x402)
    cartaOlhar1:      'i/w/carta-olhar-1.webp',          // carta da esquerda aberta
    cartaOlhar2:      'i/w/carta-olhar-2.webp',          // carta do meio aberta
    cartaOlhar3:      'i/w/carta-olhar-3.webp',          // carta da direita aberta
    cartasData:       'i/w/cartas-data.webp',      // 3 cartas viradas, 2ª escolha (552x402)
    cartaData1:       'i/w/carta-data-1.webp',          // carta da esquerda aberta
    cartaData2:       'i/w/carta-data-2.webp',          // carta do meio aberta
    cartaData3:       'i/w/carta-data-3.webp',          // carta da direita aberta
    papel:            'i/w/papel.webp',           // papel com as anotações (620x408)
    capaDesenho:      'i/w/edna-desenho-poster.webp',   // quadro inicial aprovado (540x960)
    capaRecado:       'i/w/edna-recado-poster.webp',         // 1ª imagem do vídeo do recado (540x960)
    emblemaCarta:     'i/w/emblema.webp'         // enfeite do verso das cartas da abertura (240x240)
  },
  comparacaoPrivada: true, // apenas arquivo local ou loopback; fora desse ambiente, identificação pública preservada
  previaFotos: false, // os dois vídeos originais já estão disponíveis
  // Vídeos da referência enviados pelo usuário. Desenho longo + revelação de 8s sem repetição.
  videos: {
    desenhoCompleto: 'v/edna-desenho-final.mp4',
    recado: ['v/edna-recado-original.mp4']
  },
  tempos: {
    lapisComeca: 8.2,
    lapisTermina: 41.4,
    falaDoPreco: 65.2
  },

  /* O mapa girando aparece dentro da tela do notebook que está nos vídeos.
     Se os teus vídeos não tiverem notebook, mude "mostrar" para false. */
  mapaNoNotebook: {
    mostrar: true,
    tamanhoDoVideo: [540, 960],
    cantosDaTela: [[127,74],[424,69],[419,258],[138,260]],
    cantosDaTelaRecado: [[127,74],[424,69],[419,258],[138,260]]   // notebook da mesa da Celeste
  }
};
