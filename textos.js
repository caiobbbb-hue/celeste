/* TEXTOS: tudo que aparece escrito na página, separado por tela, na ordem em que aparece.
   - Mude só o que está entre aspas.
   - O que está entre chaves, como {signo} ou {preco}, é preenchido sozinho. Pode mudar de lugar, mas não o nome.
   - <em>assim</em> deixa a palavra dourada. <b>assim</b> deixa em negrito.
   - "TROCAR" = texto que veio da página original. Antes de publicar, não pode sobrar nenhum.
   - Não mude os "id": eles ligam cada resposta ao texto que vem depois. */
window.TEXTOS = {

  /* ===== GERAL (topo da página) ===== */
  geral: {
    tituloDaAba: 'Retrato do Amor', // TROCAR: nome do produto
    nomeDona: 'Celeste', // TROCAR: nome da apresentadora
    primeiroNome: 'Celeste', // TROCAR: nome da apresentadora
    produto: 'Retrato do Amor', // TROCAR: nome do produto
    credencial: 'Personagem virtual · leitura simbólica', // TROCAR: só escreva o que você consegue provar
    continuar: 'Continuar', // TROCAR
  },

  /* ===== TELA 1: escolha da carta (função cartas) ===== */
  cartas: {
    titulo: 'Escolha uma <em>carta</em> para começar', // TROCAR
    subtitulo: 'Pense em alguém especial e toque na carta que mais chamar você.', // TROCAR
    aviso: 'Toque em uma carta para revelar a mensagem.', // TROCAR
    revelou: 'A tua carta revela: {carta}', // TROCAR
    rodape: 'A tua leitura continua com a Celeste.', // TROCAR: tem o nome dela
    lista: [
      { numero: 'XVII',  simbolo: '✧', nome: 'A Estrela',         frase: 'Esperança e Renovação' }, // TROCAR
      { numero: 'VI',    simbolo: '♡', nome: 'Os Enamorados',     frase: 'Amor e Escolha' }, // TROCAR
      { numero: 'XIV',   simbolo: '⚖', nome: 'A Temperança',      frase: 'Paciência e Equilíbrio' }, // TROCAR
      { numero: 'XIX',   simbolo: '☼', nome: 'O Sol',             frase: 'Alegria e Sucesso' }, // TROCAR
      { numero: 'III',   simbolo: '♛', nome: 'A Imperatriz',      frase: 'Amor-próprio' }, // TROCAR
      { numero: 'XVIII', simbolo: '☾', nome: 'A Lua',             frase: 'Intuição e Mistério' }, // TROCAR
      { numero: 'II',    simbolo: '♧', nome: 'Dois de Copas',     frase: 'União e Troca' }, // TROCAR
      { numero: 'IX',    simbolo: '✦', nome: 'O Eremita',         frase: 'Reflexão Interior' }, // TROCAR
      { numero: 'X',     simbolo: '✷', nome: 'A Roda da Fortuna', frase: 'Destino e Mudança' }, // TROCAR
      { numero: 'VIII',  simbolo: '♌', nome: 'A Força',           frase: 'Coragem e Paixão' }, // TROCAR
    ],
  },

  /* ===== TELA 2: capa com a 1ª pergunta (função capa) ===== */
  capa: {
    titulo: 'Eu vou desenhar o <em>rosto do homem</em> da tua vida', // TROCAR
    subtitulo: 'Pelo teu mapa. Umas perguntinhas e eu começo.', // TROCAR
    pergunta: 'Como tá o teu <em>coração</em> hoje?', // TROCAR
    opcoes: [
      { id: 'sozinha',  emoji: '🤍', texto: 'Tô sozinha' }, // TROCAR
      { id: 'alguem',   emoji: '💔', texto: 'Tenho alguém' }, // TROCAR
      { id: 'terminou', emoji: '🥀', texto: 'Acabei de terminar' }, // TROCAR
    ],
    rodape: 'Toque numa resposta pra começar', // TROCAR
  },

  /* ===== TELA 3: apresentação (função apres) ===== */
  apres: {
    /* muda conforme a 1ª pergunta */
    conforme: {
      sozinha: [
        'Você está sozinha, e não é por falta de quem apareça. É porque você já se entregou pra quem não soube te dar valor.', // TROCAR
        'Na verdade, meu amor, você não está sozinha: você está cansada de esperar. E disso eu cuido.', // TROCAR
      ],
      alguem: [
        'Você tem alguém, e mesmo assim sente que falta um pedaço. Quem olha de fora acha que está tudo certo.', // TROCAR
        'Isso não é culpa tua. É a tua alma avisando que você ainda não foi escolhida por inteiro.', // TROCAR
      ],
      terminou: [
        'Acabou faz pouco tempo, e ainda tem momentos do teu dia que são dessa pessoa.', // TROCAR
        'Isso não é fraqueza. É o teu corpo aprendendo a soltar o que a tua alma já soltou.', // TROCAR
      ],
    },
    /* igual para todas */
    falas: [
      'Meu nome é Celeste. Sou uma personagem virtual que conduz uma experiência de leitura simbólica e imaginação.', // TROCAR: nome e história dela
      'Sabe quando a polícia precisa achar alguém que não tem foto? Uma pessoa vai contando como é o cabelo, os olhos, a boca, e o desenhista monta o rosto no papel sem nunca ter visto ninguém.', // TROCAR
      'Comigo é igual. Você não precisa saber como ele é: você responde sobre você e sobre o teu amor, e cada resposta me dá um pedaço do rosto dele.', // TROCAR
      'Ao final, você verá um retrato imaginativo e uma interpretação simbólica sobre possibilidades no amor.', // TROCAR
    ],
    // Texto da referência, exclusivamente para comparar a prévia privada.
    comparacaoLocal: [
      'Meu nome é Celeste. Sou taróloga há mais de 20 anos, e talvez você já tenha me visto na televisão.',
      'Sabe quando a polícia precisa achar alguém que não tem foto? Uma pessoa vai contando como é o cabelo, os olhos, a boca, e o desenhista monta o rosto no papel sem nunca ter visto ninguém.',
      'Comigo é igual. Você não precisa saber como ele é: você responde sobre você e sobre o teu amor, e cada resposta me dá um pedaço do rosto dele.',
      'No final eu tenho o rosto inteiro, e o dia em que vocês vão se encontrar.'
    ],
    botao: 'Vamos começar', // TROCAR
  },

  /* ===== TELA 4: como procura um amor (função q2) ===== */
  q2: {
    /* a pergunta muda conforme a 1ª resposta */
    pergunta: {
      sozinha: 'Quando você procura um <em>amor</em>, como você costuma ir atrás?', // TROCAR
      alguem: 'Antes dessa pessoa, como você costumava buscar um <em>amor</em>?', // TROCAR
      terminou: 'Antes desse relacionamento, como você costumava ir atrás de um <em>amor</em>?', // TROCAR
    },
    opcoes: [
      { id: 'internet', emoji: '📱', texto: 'Pela internet' }, // TROCAR
      { id: 'espero',   emoji: '⏳', texto: 'Espero acontecer' }, // TROCAR
      { id: 'apresenta', emoji: '🤝', texto: 'Alguém apresenta' }, // TROCAR
    ],
  },

  /* ===== TELA 5: data de nascimento (função nasc) ===== */
  nasc: {
    /* muda conforme a tela 4 */
    conforme: {
      internet: [
        'Pela internet aparece gente demais, e ninguém escolhe ninguém de verdade. A pessoa manda um oi, dá uma curtida e depois some.', // TROCAR
        'Isso não é azar teu. Já estava escrito no céu do dia em que você nasceu.', // TROCAR
      ],
      espero: [
        'Quem espera não está parada, meu amor. Quem espera está guardando o lugar pra pessoa certa.', // TROCAR
        'E pra cada amor existe um tempo certo. Eu consigo enxergar o teu.', // TROCAR
      ],
      apresenta: [
        'Quando são os outros que apresentam alguém, vem uma pessoa que combina com eles, e não com você.', // TROCAR
        'O amor que é teu chega quando você menos espera, e o teu mapa mostra isso.', // TROCAR
      ],
    },
    pergunta: 'Qual é a tua <em>data de nascimento</em>?', // TROCAR
    dia: 'Dia', // TROCAR
    mes: 'Mês', // TROCAR
    ano: 'Ano', cidade: 'Em que cidade você nasceu?', cidadePlaceholder: 'Cidade de nascimento',
    botao: 'Abrir o meu mapa', // TROCAR
  },

  /* ===== TELA 6: mapa girando e leitura do signo (função mapa) ===== */
  mapa: {
    tituloAbrindo: 'Abrindo o teu <em>mapa</em>', // TROCAR
    passos: [
      '☉ Sol em {sol}', // TROCAR
      '☽ Lua em {lua}', // TROCAR
      '♀ Vênus em {venus}', // TROCAR
      'Preparando a tua leitura simbólica do amor', // TROCAR
      'Encontrei o teu signo ✨', // TROCAR
    ],
    tituloPronto: 'O teu <em>mapa</em>', // TROCAR
    linhaDoSigno: '{elemento} · regente {regente} · {dia} de {mes} de {ano}', // TROCAR
    falas: [
      'Por fora você é forte: resolve tudo, aguenta em silêncio, é o ombro de todo mundo.', // TROCAR
      'Mas faz tempo que ninguém te pergunta como você tá. Não é você, meu amor. Você só deu o teu melhor pra quem nunca soube devolver metade.', // TROCAR
      'E a tua alma gêmea {traco}. É por aí que você vai reconhecer.', // TROCAR
    ],
    /* {traco} muda conforme o elemento do signo */
    traco: {
      Ar: 'escuta o que você não consegue falar', // TROCAR
      Terra: 'insiste do jeito certo, sem desistir no primeiro não', // TROCAR
      Fogo: 'te escolhe na frente de todo mundo', // TROCAR
      'Água': 'pergunta se você tá bem antes de você abrir a boca', // TROCAR
    },
    pergunta: 'Eu <em>acertei</em> em você?', // TROCAR
    opcoes: [
      { id: 'acertou', emoji: '✨', texto: 'Acertou, Celeste' }, // TROCAR: tem o nome dela
      { id: 'parte',   emoji: '🌙', texto: 'Em parte' }, // TROCAR
    ],
  },

  /* ===== TELA 7: o que mais quer (função quer) ===== */
  quer: {
    /* muda conforme a tela 6 */
    conforme: {
      acertou: 'Eu sabia. O mapa nunca mente pra mim.', // TROCAR
      parte: 'A parte que não bateu com você é a que você ainda vai viver.', // TROCAR
    },
    pergunta: 'De um grande amor, o que você <em>mais quer</em>?', // TROCAR
    opcoes: [
      { id: 'construir', emoji: '🏡', texto: 'Construir junto' }, // TROCAR
      { id: 'escolhida', emoji: '👑', texto: 'Ser escolhida' }, // TROCAR
      { id: 'entendida', emoji: '🫶', texto: 'Ser entendida' }, // TROCAR
    ],
  },

  /* ===== TELA 8: do que não abre mão (função abre) ===== */
  abre: {
    /* muda conforme a tela 7 */
    conforme: {
      construir: 'Você já construiu sozinha o que era pra ser feito a dois. Ele chega pra dividir o peso com você, e não pra ser mais um peso.', // TROCAR
      escolhida: 'Você já foi a segunda opção de alguém. Ele te escolhe na frente de todo mundo.', // TROCAR
      entendida: 'Companhia você já teve. Ele entende até o teu silêncio, e por isso demorou tanto pra chegar: gente assim é rara.', // TROCAR
    },
    fala: 'Essa resposta me deu o sorriso dele.', // TROCAR
    pergunta: 'E do que você <em>não abre mão</em>?', // TROCAR
    opcoes: [
      { id: 'lealdade', emoji: '🔒', texto: 'Lealdade' }, // TROCAR
      { id: 'destino',  emoji: '⭐', texto: 'Que seja destino' }, // TROCAR
      { id: 'esfrie',   emoji: '🔥', texto: 'Que não esfrie' }, // TROCAR
    ],
  },

  /* ===== TELA 9: jeito de se machucar (função padrao) ===== */
  padrao: {
    /* muda conforme a tela 8 */
    conforme: {
      lealdade: 'Quem pede lealdade em primeiro lugar é porque já foi traída, de um jeito ou de outro.', // TROCAR
      destino: 'Você já tentou do teu jeito, com toda a força, e não deu certo. O teu mapa tem a marca de um encontro.', // TROCAR
      esfrie: 'Você já teve alguém do teu lado que parou de te olhar como olhava no começo. No teu mapa tem um homem que vai te olhar do mesmo jeito daqui a dez anos.', // TROCAR
    },
    fala: 'Essa resposta me deu o cabelo e a testa dele.', // TROCAR
    pergunta: 'Qual é o teu jeito de se <em>machucar</em> no amor?', // TROCAR
    subtitulo: 'A pessoa muda, mas a história sempre termina igual.', // TROCAR
    opcoes: [
      { id: 'dou',    emoji: '🎁', texto: 'Dou e recebo pouco' }, // TROCAR
      { id: 'somem',  emoji: '🚪', texto: 'Somem quando me abro' }, // TROCAR
      { id: 'fechada', emoji: '🛡️', texto: 'Não deixo chegar' }, // TROCAR
    ],
  },

  /* ===== TELA 10: escolha da carta do olhar (função olhar) ===== */
  olhar: {
    /* muda conforme a tela 9 */
    conforme: {
      dou: 'Você só queria que alguém fizesse por você metade do que você faz por todo mundo. Ele vai ser o primeiro a chegar pra cuidar de você.', // TROCAR
      somem: 'O único erro que você comete é confiar. Ele é justamente o homem que fica depois que você se abre.', // TROCAR
      fechada: 'Ninguém consegue provar nada pra uma porta fechada. Ele não força a tua porta: ele espera, e você abre sem pressa.', // TROCAR
    },
    fala: 'Essa resposta me deu a expressão do rosto dele.', // TROCAR
    titulo: 'Escolhe a carta que te <em>chamar</em>', // TROCAR
  },

  /* ===== botões das 3 cartas (telas 10 e 15) ===== */
  tresCartas: {
    dica: 'Toca na carta ou num dos botões', // TROCAR
    esquerda: 'A da esquerda', // TROCAR
    meio: 'A do meio', // TROCAR
    direita: 'A da direita', // TROCAR
  },

  /* ===== TELA 11: carta do olhar aberta (função virou) ===== */
  virou: {
    /* na original as 3 cartas dizem a mesma coisa */
    fala: 'A carta do Olho: no dia que ele te olhar, você vai sentir no peito que é ele. E ele não vai mais tirar os olhos de você.', // TROCAR
  },

  /* ===== TELA 12: depoimento (função depo) ===== */
  depo: {
    titulo: 'Quando o amor <em>encontra espaço</em>',
    conforme: {
      dou: [
        'Meu amor, eu sei como é dar tanto de si e sentir que nunca recebe o mesmo carinho de volta.',
        'Imagina uma mulher que passou por isso e, um dia, encontra alguém que também quer cuidar dela.',
        'É esse olhar de reciprocidade que eu quero que você leve contigo.'
      ],
      somem: [
        'Imagina uma mulher que sentia que as pessoas se afastavam quando ela se abria. Ao ver um retrato simbólico, pensou numa nova possibilidade.',
        'Na história imaginada, três meses depois ela conhece alguém que deseja permanecer ao seu lado:',
        '“Pela primeira vez senti que alguém queria ficar.”'
      ],
      fechada: [
        'Meu amor, quem já sofreu muito aprende a proteger o coração. Eu entendo isso.',
        'Mas imagina que você conhece alguém com quem pode baixar a guarda aos poucos, sem pressa e sem cobrança.',
        'Você também merece viver o amor com tranquilidade.'
      ],
    },
    fala: 'Agora deixa eu preparar teu retrato, meu amor. Respira fundo e vem comigo.',
    tituloPorResposta: { somem: 'Uma história <em>imaginada</em>' },
    falaPorResposta: { somem: 'Eu não te conto isso pra te animar. Eu conto porque talvez você se reconheça nessa história.' },
    contextoPorResposta: { somem: 'Cena ficcional sobre reciprocidade no amor.' },
    // Comparação visual privada: transcrição do print fornecido, com a troca do nome.
    // Não publicar a dramatização como depoimento real.
    comparacaoLocal: {
      dou: {
        titulo: 'Isso aconteceu <em>de verdade</em>',
        conforme: [
          'Uma mulher igualzinha a você deu tudo a vida inteira e nunca foi escolhida de volta.',
          'Hoje ela está com o homem do desenho, e me disse chorando:',
          '“Ele me escolhe todo dia, Celeste. Sem eu precisar pedir.”'
        ],
        fala: 'Eu não te conto isso pra te animar. Eu conto porque o teu mapa hoje tá igualzinho ao dela naquele dia.'
      },
      somem: {
        titulo: 'Isso aconteceu <em>de verdade</em>',
        conforme: [
          'Uma mulher me dizia que todo homem sumia na hora em que ela se abria. Quando ela viu o desenho, não reconheceu aquele rosto.',
          'Três meses depois, ela me mandou uma foto, chorando de alegria. Era ele:',
          '“Pela primeira vez foi alguém que ficou, Celeste.”'
        ],
        fala: 'Eu não te conto isso pra te animar. Eu conto porque o teu mapa hoje tá igualzinho ao dela naquele dia.'
      },
      fechada: {
        titulo: 'Isso aconteceu <em>de verdade</em>',
        conforme: [
          'Uma mulher me disse que tinha desistido do amor, que o coração dela tinha secado. Eu fiz o desenho mesmo assim.',
          'Um mês depois, ela cruzou com aquele rosto na vida real:',
          '“Eu não tinha morrido por dentro, Celeste. Só tava esperando ele chegar.”'
        ],
        fala: 'Eu não te conto isso pra te animar. Eu conto porque o teu mapa hoje tá igualzinho ao dela naquele dia.'
      }
    },
    botao: 'Pode começar o meu desenho',
  },

  /* ===== TELA 13: aviso do volume (função avisoSom) ===== */
  avisoSom: {
    titulo: 'Aumenta o <em>volume</em>', // TROCAR
    subtitulo: 'Eu vou falar com você enquanto desenho o rosto dele.', // TROCAR
    botao: 'Aumentei, pode começar', // TROCAR
  },

  /* ===== TELA 14: o desenho (função desenho). As legendas finais estão em legendas-celeste.js ===== */
  desenho: {
    titulo: 'Tô <em>desenhando</em> o rosto dele', // TROCAR
    etiqueta: 'minha mesa', // TROCAR
    etapas: [
      'Olhar', // TROCAR
      'Rosto', // TROCAR
      'Sorriso', // TROCAR
      'Cabelo', // TROCAR
      'Contorno', // TROCAR
    ],
  },

  /* ===== TELA 15: rosto borrado e escolha da carta da data (função borrado) ===== */
  borrado: {
    titulo: 'O rosto <em>dele</em>', // TROCAR
    falas: [
      'Ainda tá borrado porque tá faltando mais uma coisa.', // TROCAR
      'Na tua leitura eu já anotei as iniciais, o signo e a altura. Só falta a janela simbólica.', // TROCAR
    ],
    tituloCartas: 'Escolhe uma <em>carta</em>', // TROCAR
  },

  /* ===== TELA 16: carta da data aberta (função data) ===== */
  data: {
    falas: [
      'Saiu a carta da Data. Era justamente o que faltava.', // TROCAR
      'Vamos abrir o teu período simbólico. Deixa eu anotar tudo no papel, junto com o que a tua leitura já me deu.', // TROCAR
    ],
    botao: 'Ver o que eu anotei', // TROCAR
  },

  /* ===== TELA 17: papel com as anotações (função papel) ===== */
  papel: {
    tituloAnotando: 'Tô <em>anotando</em> pra você', // TROCAR
    tituloPronto: 'O que o teu mapa <em>já me deu</em>', // TROCAR
    falas: [
      'Na tua leitura, a janela simbólica é de {periodo}.', // período preenchido em app.js
      'Antes de te mostrar o rosto dele, eu preciso te contar um recado urgente que apareceu no teu mapa.', // TROCAR
    ],
    botao: '▶ Ver o meu recado pra você', // TROCAR
  },

  /* ===== TELA 18: recado em vídeo e preço (função vsl). As legendas finais estão em legendas-celeste.js ===== */
  vsl: {
    titulo: 'O meu <em>recado</em> pra você', // TROCAR
    tocar: 'Toca pra ouvir', // TROCAR
    fimTitulo: 'O teu desenho tá pronto', // TROCAR
    fimLista: [
      'O rosto dele <em>sem borrão</em>', // TROCAR
      'Um <em>cenário</em> simbólico de encontro', // TROCAR
      'As <em>reflexões</em> do teu mapa', // TROCAR
    ],
    fimFrase: 'Eu abro tudo assim que o teu sim chegar.', // TROCAR
    precoAntes: 'Tudo isso por apenas', // TROCAR
    precoDepois: 'preço de referência · pagamento simulado nesta versão', // TROCAR
    pergunta: 'Você aceita receber <em>o que já é teu</em>?', // TROCAR
    botao: 'Eu aceito, universo', // TROCAR
  },

  /* ===== TELA 19: dados para o pagamento (função checkout) ===== */
  checkout: {
    topo: 'O teu retrato', // TROCAR
    reservado: 'Tempo de demonstração', // TROCAR
    ultimaChance: 'O tempo da demonstração terminou. Você pode continuar.', // TROCAR
    fala: 'Meu amor, o teu retrato tá aqui na minha mesa. Assim que você fizer o teu sim, eu te mostro ele. 🤍', // TROCAR
    embaixoDaFoto: 'Retrato a lápis', // TROCAR
    embaixoDaFotoSigno: ' · mapa de {signo}', // TROCAR
    entrega: '<b>Chega na hora:</b> o teu retrato aparece aqui mesmo, logo depois do pagamento.', // TROCAR
    tituloDados: 'Como você se chama?', // TROCAR
    nome: 'Nome', // TROCAR
    nomeExemplo: 'Nome completo', // TROCAR
    nomeErro: 'Digite o nome e o sobrenome.', // TROCAR
    whats: 'WhatsApp', // TROCAR
    whatsExemplo: '(00) 00000-0000', // TROCAR
    whatsErro: 'Confira o número com DDD.', // TROCAR
    whatsAjuda: 'Neste teste, o número fica somente no navegador. Não enviamos mensagem.', // TROCAR
    loja: 'Retrato do Amor', // TROCAR: nome do produto
    lojaPor: 'por Celeste', // TROCAR: nome da apresentadora
    item: 'Retrato a lápis do teu amor', // TROCAR
    itemSigno: 'Pelo teu mapa de {signo}', // TROCAR
    itemSemSigno: 'Pela tua leitura do signo', // TROCAR
    totalItem: 'Total do pedido (1 item):', // TROCAR
    metodo: 'Método de pagamento', // TROCAR
    aprovacao: 'Aprovação', // TROCAR
    aprovacaoValor: 'Imediata', // TROCAR
    termos: 'Ambiente de demonstração: não há cobrança nem envio de dados.', // TROCAR
    total: 'Total', // TROCAR
    botao: 'Quero o meu retrato', // TROCAR
    gerando: 'Gerando Pix…', // TROCAR
  },

  /* ===== TELA 20: Pix DE MENTIRA (função pix) ===== */
  pix: {
    topo: 'Pagamento', // TROCAR
    pagueEm: 'Tempo de simulação', // TROCAR
    prazo: 'Prazo: {hora} de hoje', // TROCAR
    ultima: 'TEMPO DE DEMONSTRAÇÃO ENCERRADO', // TROCAR
    ultimaFrase: 'Você pode continuar a simulação sem enviar dinheiro.', // TROCAR
    valor: 'Valor a pagar', // TROCAR
    codigo: 'PAGAMENTO-DE-MENTIRA-NAO-EXISTE-PIX-AQUI', // nosso, não é da original
    qr: 'QR de demonstração (não pagável)', // nosso, não é da original
    copiar: 'Copiar código de teste', // TROCAR
    copiado: 'Código copiado', // TROCAR
    comoPagar: 'Como seria o pagamento', // TROCAR
    comoPagarFrase: 'Este é um exemplo visual. Não use o código no aplicativo do banco.', // TROCAR
    passos: [
      'Abra o <strong>Pix</strong> no banco', // TROCAR
      '<strong>Pix Copia e Cola</strong>', // TROCAR
      '<strong>Cole</strong> o código', // TROCAR
      'Confira e <strong>pague</strong>', // TROCAR
    ],
    aguardando: 'Toque em Simular pagamento para continuar o teste.', // TROCAR
    botao: 'Simular pagamento', // nosso, não é da original (lá era "Já paguei")
  },

  /* ===== TELA 21: quem tenta sair do pagamento (função saida) ===== */
  saida: {
    esperando: 'tá te esperando', // TROCAR
    titulo: 'Espera, <em>meu amor</em>', // TROCAR
    falas: [
      'Dinheiro apertado não é falta de fé. Isso eu sei bem, e o universo também sabe.', // TROCAR
      'Então eu vou fazer uma coisa que eu não faço, e que fica só entre a gente.', // TROCAR
    ],
    etiqueta: 'O teu sim do teu tamanho', // TROCAR
    mandaValor: 'Hoje fica por <b>{preco}</b>.', // TROCAR
    completo: '<b>Com o mesmo conteúdo.</b>', // TROCAR
    lista: [
      'O mesmo retrato inteiro, sem borrão', // TROCAR
      'Um cenário simbólico de encontro', // TROCAR
      'As reflexões do teu mapa', // TROCAR
      'Não muda uma linha', // TROCAR
    ],
    botao: 'Fazer o meu sim de {preco}', // TROCAR
    recusar: 'Não quero o meu retrato', // TROCAR
  },

  /* ===== TELA 22: quem recusa a oferta da saída (função guardado) ===== */
  guardado: {
    titulo: 'Tá <em>guardado</em>', // TROCAR
    falas: [
      'O teu desenho fica aqui comigo, meu amor. Eu não mostro pra mais ninguém.', // TROCAR
      'Ele não pode ficar parado muito tempo. Quando você sentir no coração, volta e faz o teu sim.', // TROCAR
    ],
    lista: [
      'Rosto dele <b>pronto</b>, só falta tirar o borrão', // TROCAR
      'Cenário simbólico de encontro <b>anotado</b>', // TROCAR
      'Reflexões do teu mapa <b>guardadas</b>', // TROCAR
    ],
    botao: 'Voltar e fazer o meu sim · {preco}', // TROCAR
  },

  /* ===== TELA 23: pagamento aprovado (função pago) ===== */
  pago: {
    titulo: 'Pagamento <em>simulado</em>, {nome}', // TROCAR
    semNome: 'meu amor', // TROCAR
    pedido: 'Pedido nº {pedido} · {preco}', // TROCAR
    falas: [
      'O teu sim chegou, meu amor. Pra você nunca perder o rosto dele, eu coloquei o teu desenho no meu aplicativo.', // TROCAR
      'Lá você pode ver o retrato sem borrão e explorar a tua leitura simbólica.', // TROCAR
    ],
    botao: 'Abrir o meu aplicativo', // TROCAR
    rodape: 'Abre aqui mesmo, sem baixar nada.', // TROCAR
    avisoSemLink: 'Aqui entra o link do teu produto (linkEntrega, em precos.js).', // nosso, não é da original
  },

  /* ===== MESES E SIGNOS (conhecimento geral, não precisa trocar) ===== */
  meses: ['janeiro','fevereiro','março','abril','maio','junho','julho','agosto','setembro','outubro','novembro','dezembro'], // geral
  signos: ['Áries','Touro','Gêmeos','Câncer','Leão','Virgem','Libra','Escorpião','Sagitário','Capricórnio','Aquário','Peixes'], // geral
  elementos: ['Fogo','Terra','Ar','Água','Fogo','Terra','Ar','Água','Fogo','Terra','Ar','Água'], // geral
  regentes: ['Marte','Vênus','Mercúrio','Lua','Sol','Mercúrio','Vênus','Plutão','Júpiter','Saturno','Urano','Netuno'], // geral

};
