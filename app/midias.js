/* IMAGENS E ÁUDIOS: troque os caminhos só aqui.
   Coloque o teu arquivo na pasta img ou audio e mude o nome entre aspas.
   Versão de teste com gravações originais de referência autorizadas, sem conversão de voz. */
window.MIDIAS_APP = {
  perfil:     'img/perfil.jpg',        // foto redonda de quem fala (300x300)
  logotipo:   'img/logotipo.svg',      // TROCAR: logotipo do topo (100x100)
  capaPerfil: 'img/capa-perfil.svg',   // TROCAR: faixa no alto da aba Eu (800x300)
  retrato:    'img/retrato.jpg',       // o mesmo rosto que aparece borrado na página de venda (i/w/rosto-borrado.webp)
  recado:     'img/celeste-recado-abertura.webp', // arte aprovada do recado

  audioRecado: 'audio/edna-recado-abertura.mp3', // recado original
  audioEntrega: 'audio/edna-entrega.mp3', // entrega do retrato na publicação fixada
  audioRetrato: 'audio/edna-leitura.mp3', // leitura/explicação do desenho

  capas: {                             // TROCAR: uma capa por produto (800x600), com o id de produtos.js
    repete:    'img/capa-01.svg',
    noites:    'img/capa-02.svg',
    protecao:  'img/capa-03.svg',
    produto4:  'img/capa-dia-exato-encontro.png',
    produto5:  'img/capa-o-que-ele-pensa.png',
    produto6:  'img/capa-06.svg',
    produto7:  'img/capa-07.svg',
    produto8:  'img/capa-08.svg',
    produto9:  'img/capa-onde-ele-ja-te-viu.png',
    produto10: 'img/capa-10.svg',
    produto11: 'img/capa-11.svg',
    produto12: 'img/capa-12.svg',
    produto13: 'img/capa-13.svg',
    produto14: 'img/capa-14.svg'
  },

  /* áudio dentro do produto comprado: escreva id: 'audio/arquivo.mp3' */
  audiosDosProdutos: { produto5: 'audio/edna-o-que-ele-pensa.mp3', produto4: 'audio/edna-dia-exato-encontro.mp3', produto9: 'audio/edna-onde-ele-ja-te-viu.mp3' }
};
/* O ícone da tela do celular fica em img/icone-192.png e img/icone-512.png (TROCAR, com o mesmo nome).
   O nome do ícone fica em manifest.webmanifest. */
