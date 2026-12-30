/* PUBLICAÇÕES, JANELAS E TEXTOS DO APLICATIVO: mude só aqui.
   Você pode usar: {nome} {signo} {elemento} {nascimento} {diaJanela} {mesJanela} {periodoJanela} e <b>negrito</b> */
window.APP = {
  marca: 'Celeste',        // TROCAR: nome no topo
  quemFala: 'Celeste',          // nome aprovado da personagem
  modoTeste: true,             // mostra o quadro "Teste" na aba Eu. Mude para false antes de publicar

  /* dados do retrato */
  retrato: { iniciais: 'M. R.', lugar: 'Num lugar do teu dia a dia.' }   // TROCAR
};

/* ORDEM DAS PUBLICAÇÕES
   { tipo: 'produto', posicao: 1 } = o 1º produto que ela ainda não comprou
   'restantes' = todos os produtos que sobraram */
window.ORDEM = {
  primeiroDia: ['retrato','carta',{tipo:'produto',id:'produto14'},'audio',{tipo:'produto',id:'repete'},'janela','sequencia',{tipo:'produto',id:'noites'},'lua',{tipo:'produto',id:'produto4'},{tipo:'produto',id:'produto5'},{tipo:'produto',id:'produto6'},{tipo:'produto',id:'produto7'},{tipo:'produto',id:'produto8'},{tipo:'produto',id:'produto9'},{tipo:'produto',id:'produto10'},{tipo:'produto',id:'produto11'},{tipo:'produto',id:'produto12'},{tipo:'produto',id:'produto13'},{tipo:'produto',id:'protecao'},'amanha'],
  outrosDias: null,
  girarProdutosPorDia: false
};
/* Ordem observada no segundo dia de uso; dias seguintes ainda precisam de validação. */
ORDEM.segundoDia = ["carta",{"tipo":"produto","id":"produto14"},"audio",{"tipo":"produto","id":"noites"},"janela","sequencia",{"tipo":"produto","id":"produto4"},"retrato","lua",{"tipo":"produto","id":"produto5"},{"tipo":"produto","id":"produto6"},{"tipo":"produto","id":"produto7"},{"tipo":"produto","id":"produto8"},{"tipo":"produto","id":"produto9"},{"tipo":"produto","id":"produto10"},{"tipo":"produto","id":"produto11"},{"tipo":"produto","id":"produto12"},{"tipo":"produto","id":"produto13"},{"tipo":"produto","id":"protecao"},{"tipo":"produto","id":"repete"},"amanha"];
ORDEM.outrosDias = ORDEM.primeiroDia;

/* TEXTO DE CADA PUBLICAÇÃO */
window.PUBLICACOES = {
  retrato: {
    quando: 'Fixado', texto: '{nome}, esse é o rosto que eu desenhei pra você. 💗',   // TROCAR
    iniciais: 'Iniciais', janela: 'A tua janela', lugar: 'Onde vocês se cruzam'
  },
  carta: {
    quando: 'Hoje às 7:00', etiqueta: 'Nova', texto: 'A tua carta de hoje chegou, {nome}. Respira fundo e toca nela. 🃏',   // TROCAR
    toque: 'Toque pra virar', recado: 'o recado de hoje', tarefa: 'Para fazer hoje'
  },
  audio: { quando: 'Áudio pra você', texto: '{nome}, gravei pra você: quem é o homem do teu desenho, como reconhecer ele e o que fazer até ele chegar.' },   // TROCAR
  respostas: { quando: 'Hoje cedo', texto: 'Voltei nas tuas respostas, {nome}.' },   // TROCAR
  janela: {
    quando: 'Hoje às 7:00', titulo: 'Falta pouco, {nome}', texto: 'A tua janela simbólica é de {periodoJanela}.',   // TROCAR
    tituloAberta: 'A tua janela simbólica está aberta', textoAberta: 'Saia um pouco da rotina, {nome}. Aceite aquele convite.', tituloEncerrada: 'A tua janela simbólica terminou', textoEncerrada: 'Guarda as tuas reflexões e segue no teu próprio tempo.'   // TROCAR
  },
  sequencia: {
    quando: 'Hoje às 7:00',
    texto: '<b>Dia {dia} de 7.</b> Abra o aplicativo 7 dias seguidos e ganhe <b>{presente}</b>.',   // TROCAR
    nota: 'Se pular um dia, a contagem volta para o começo.',   // TROCAR
    ganhou: '<b>7 dias seguidos, {nome}!</b> Como prometido, <b>{presente}</b> é teu. 🎁',   // TROCAR
    depois: '<b>{total} dias seguidos.</b> Volte amanhã: tem carta nova.',   // TROCAR
    botao: 'Abrir o meu presente'
  },
  lua: { quando: 'Hoje às 7:00', texto: 'A lua e o teu número de hoje, {nome}.', numero: 'O teu número' },   // TROCAR
  celular: { quando: 'Dica', texto: '{nome}, coloque o aplicativo na tela do celular e me ache com um toque.', botao: 'Colocar na tela do celular' },   // TROCAR
  amanha: { quando: 'Amanhã às 7:00', texto: 'Por hoje é isso, {nome}. A palavra de amanhã é' , fim: 'Até lá. 💛' },   // TROCAR
  produto: { quandos: ['Agora há pouco', 'Há 2 horas', 'Hoje cedo', 'Ontem à noite', 'Ontem'], revelar: 'Toca pra revelar', soPara: 'Só pra você, {nome}' }
};

/* O QUE ELA RESPONDEU NA PÁGINA DE VENDA (a palavra da esquerda não muda) */
window.RESPOSTAS = {
  coracao: {   // "Como tá o teu coração hoje?"
    titulo: 'Teu coração',
    sozinha:   ['Estou sozinha', 'Você disse que está sozinha. Use esse tempo para lembrar do que você gosta.'],   // TROCAR
    alguem:    ['Tenho alguém', 'Você disse que tem alguém. Repare em como você se sente depois de cada conversa.'],   // TROCAR
    terminou:  ['Acabei de terminar', 'Você disse que acabou de terminar. Não tenha pressa: um dia de cada vez.']   // TROCAR
  },
  busca: {   // "como você costuma ir atrás?"
    titulo: 'Como busca um amor', internet: ['Pela internet', ''], espero: ['Espero acontecer', ''], apresenta: ['Alguém apresenta', '']
  },
  quer: {   // "o que você mais quer?"
    titulo: 'O que mais quer',
    construir: ['Construir junto', 'O que você mais quer é construir junto. Preste atenção em quem faz planos com você.'],   // TROCAR
    escolhida: ['Ser escolhida', 'O que você mais quer é ser escolhida. Quem escolhe não deixa dúvida.'],   // TROCAR
    entendida: ['Ser entendida', 'O que você mais quer é ser entendida. Quem entende pergunta antes de responder.']   // TROCAR
  },
  naoAbreMao: { titulo: 'Não abre mão', lealdade: ['Lealdade', ''], destino: ['Que seja destino', ''], esfrie: ['Que não esfrie', ''] },
  padrao: { titulo: 'Como se machuca', dou: ['Dou e recebo pouco', ''], somem: ['Somem quando me abro', ''], fechada: ['Não deixo chegar', ''] }
};

/* JANELA 1: RECADO COM ÁUDIO */
window.RECADO = {
  mostrar: true, // versão local de teste com o recado original
  segundosParaAbrir: 8.5,
  produto: 'produto14',
  etiqueta: 'Recado da Celeste',
  titulo: '{nome}, preparei um recado sobre os teus caminhos',
  tituloRetorno: '{nome}, vamos dar o próximo passo?',
  chamada: 'Escuta o meu recado 👇',
  textoOferta: 'Uma jornada simbólica de 21 dias, com práticas e reflexões sobre amor, dinheiro, bem-estar e casa.',
  botao: 'Quero conhecer o trabalho completo',
  precoAosSegundos: null, // até confirmar o trecho da fala, mostrar ao final
  recusar: 'Agora não'
};

/* JANELA 2: ROLETA. O sorteio é de verdade: todas as fatias têm a mesma chance.
   O desconto vale para a assinatura. Use sempre 5 fatias. */
window.ROLETA = {
  mostrar: false,
  etiqueta: 'Um giro por dia',   // TROCAR
  titulo: '{nome}, gire e veja o teu desconto',   // TROCAR
  texto: 'O desconto vale para a assinatura {assinatura}.',   // TROCAR
  botao: 'Girar',   // TROCAR
  saiu: 'Saiu para você',   // TROCAR
  fatias: [20, 30, 40, 50, 60]   // TROCAR: desconto de cada fatia, em %
};

/* CARTAS DO DIA: uma por dia, em roda. "produto" é o id do produto sugerido embaixo. */
window.CARTAS = [   // TROCAR
  { numero: '0', simbolo: '✧', nome: 'O Louco', palavra: 'Começo', texto: 'Tem um passo que você adia há semanas. Hoje ele parece menor.', tarefa: 'Mande a mensagem que está guardada no rascunho.', produto: 'noites' },
  { numero: 'I', simbolo: '✦', nome: 'O Mago', palavra: 'Iniciativa', texto: 'Você já tem o que precisa, {nome}. Falta usar.', tarefa: 'Escolha uma tarefa pequena e termine antes do almoço.', produto: 'repete' },
  { numero: 'II', simbolo: '☾', nome: 'A Sacerdotisa', palavra: 'Silêncio', texto: 'Nem tudo precisa de resposta agora. Escute o que o corpo diz.', tarefa: 'Fique dez minutos sem celular.', produto: 'protecao' },
  { numero: 'III', simbolo: '♛', nome: 'A Imperatriz', palavra: 'Cuidado', texto: 'Você cuida de todo mundo. Hoje, a primeira da fila é você.', tarefa: 'Faça uma coisa boa só para você, sem explicar a ninguém.', produto: 'noites' },
  { numero: 'VI', simbolo: '♡', nome: 'Os Enamorados', palavra: 'Escolha', texto: 'Escolher uma coisa é largar outra. Está tudo bem.', tarefa: 'Diga um não que você vem evitando.', produto: 'repete' },
  { numero: 'VIII', simbolo: '♌', nome: 'A Força', palavra: 'Calma', texto: 'Força também é não responder na hora da raiva.', tarefa: 'Antes de responder alguém, conte até dez.', produto: 'protecao' },
  { numero: 'IX', simbolo: '☄', nome: 'O Eremita', palavra: 'Pausa', texto: 'Um passo para trás ajuda a ver a estrada inteira.', tarefa: 'Caminhe quinze minutos sem fone.', produto: 'repete' },
  { numero: 'X', simbolo: '✷', nome: 'A Roda', palavra: 'Mudança', texto: 'O que parecia parado já está virando.', tarefa: 'Mude uma coisa de lugar na tua casa.', produto: 'noites' },
  { numero: 'XIV', simbolo: '⚖', nome: 'A Temperança', palavra: 'Equilíbrio', texto: 'Nem oito, nem oitenta. O meio também é um lugar.', tarefa: 'Divida uma tarefa com alguém.', produto: 'protecao' },
  { numero: 'XVII', simbolo: '★', nome: 'A Estrela', palavra: 'Esperança', texto: 'Depois de uma fase cansativa, o ar fica mais leve.', tarefa: 'Escreva um desejo e guarde na carteira.', produto: 'noites' },
  { numero: 'XVIII', simbolo: '☽', nome: 'A Lua', palavra: 'Intuição', texto: 'Se algo te incomoda, não ignore. Pergunte.', tarefa: 'Anote o que você sonhou.', produto: 'protecao' },
  { numero: 'XIX', simbolo: '☼', nome: 'O Sol', palavra: 'Alegria', texto: 'Hoje é dia de aparecer, {nome}.', tarefa: 'Vista a roupa que te deixa bem.', produto: 'repete' }
];

/* LUA: uma linha para cada fase, nesta ordem */
window.LUA = [   // TROCAR
  ['🌑', 'Lua Nova', 'Bom dia para começar algo.'], ['🌒', 'Lua Crescente', 'Dê o próximo passo.'],
  ['🌓', 'Quarto Crescente', 'Resolva o que ficou parado.'], ['🌔', 'Crescente Gibosa', 'Falta pouco: continue.'],
  ['🌕', 'Lua Cheia', 'Repare no que está claro.'], ['🌖', 'Minguante Gibosa', 'Agradeça e descanse.'],
  ['🌗', 'Quarto Minguante', 'Solte o que pesa.'], ['🌘', 'Lua Minguante', 'Feche um assunto.']
];

/* NÚMERO DO DIA, do 1 ao 9 */
window.NUMEROS = [   // TROCAR
  'Dia de tomar a frente.', 'Dia de escutar.', 'Dia de conversar.', 'Dia de organizar.', 'Dia de mudar algo.',
  'Dia de cuidar da casa.', 'Dia de ficar quieta.', 'Dia de cuidar do dinheiro.', 'Dia de encerrar um ciclo.'
];
