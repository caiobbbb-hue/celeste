/* FUNCIONAMENTO DO APLICATIVO. Para trocar textos, preços e mídias use produtos.js, publicacoes.js e midias.js.
   Nada sai do computador. Em modo servidor local, pedidos ficam no servidor; respostas e visitas ficam no navegador. */
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const M = MIDIAS_APP, P = Object.fromEntries(PRODUTOS.map(p => [p.id, p])), DIA = 864e5;
const DEMO=window.PAGAMENTO_DEMO, servidorDemo=!!DEMO?.ativo;
// Assinatura desativada até haver entrega disponível.
const ORDEM_LOJA=['produto14','repete','noites','produto4','produto5','produto6','produto7','produto8','produto9','produto10','produto11','produto12','produto13','protecao'];
const MAIS_PROCURADAS=['produto4','produto7','produto9','produto5'];
const BLOQUEADAS=[['O dia exato','produto4'],['Onde ele já te viu','produto9'],['O que ele sente','produto5'],['Quem tem inveja','produto7']];
const MESES = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];
const SIGNOS = ['Áries', 'Touro', 'Gêmeos', 'Câncer', 'Leão', 'Virgem', 'Libra', 'Escorpião', 'Sagitário', 'Capricórnio', 'Aquário', 'Peixes'];
const ELEMENTOS = ['Fogo', 'Terra', 'Ar', 'Água'];
const esc = t => String(t).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const R$ = v => 'R$ ' + Number(v).toFixed(2).replace('.', ',');

/* ===== o que fica guardado ===== */
const CHAVE = 'nossa-app';
let E = null;
const leia = k => { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } };
const salva = () => { try { localStorage.setItem(CHAVE, JSON.stringify(E)); } catch (e) {} };
const novo = cliente => ({ cliente, compras: {}, visitas: [], inicio: Date.now(), aberturas: 0, historias: {}, vistos: [], lidos: [], amei: [], pagos: [], pular: 0 });

/* dados vindos da página de venda (ela guarda em "nossa-progresso") */
function clienteDaVenda() {
  const g = leia('nossa-progresso'), S = g && g.S;
  if (!S || g.tela !== 'pago' || !S.ped) return null;
  return { pedido: S.ped, nome: (S.nome || '').trim().split(/\s+/)[0] .replace(/^./, l => l.toUpperCase()) || 'Amiga', dia: S.d, mes: S.m, ano:S.ano, cidade:S.cidade, astros:S.astros,
    signo: SIGNOS[S.sg] || '', janela: JanelaSimbolica.valida(S.janela) ? S.janela : JanelaSimbolica.criar(S.d, S.m, S.cartaData, g.quando || Date.now()),
    respostas: { coracao: S.p1, busca: S.p2, quer: S.q, naoAbreMao: S.prev, padrao: S.pad } };
}

/* ===== datas ===== */
const agora = () => new Date(Date.now() + E.pular * DIA);
const ymd = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
const hoje = () => ymd(agora());
const meiaNoite = d => { const x = new Date(d); x.setHours(0, 0, 0, 0); return x; };
const diasEntre = (a, b) => Math.round((meiaNoite(b) - meiaNoite(a)) / DIA);
const diaN = () => Math.max(0, diasEntre(E.inicio, agora()));
function sequencia() { const v = new Set(E.visitas), d = agora(); let n = 0; while (v.has(ymd(d))) { n++; d.setDate(d.getDate() - 1); } return n; }
function janela() { return JanelaSimbolica.data(E.cliente.janela); }
function periodo() { return JanelaSimbolica.texto(E.cliente.janela); }
// Uma quarta-feira dentro da janela de sete dias, coerente com a leitura anterior.
function diaEncontro() { const d = janela(); d.setDate(d.getDate() + (3 - d.getDay() + 7) % 7); return d; }

/* troca {nome}, {signo}... pelos dados dela */
function tx(t, extra) {
  const c = E.cliente, j = janela();
  const v = { nome: c.nome, signo: c.signo, elemento: ELEMENTOS[SIGNOS.indexOf(c.signo) % 4] || '', nascimento: nascimento(), diaJanela: j.getDate(), diaEncontro: diaEncontro().getDate(), mesJanela: MESES[j.getMonth()], periodoJanela: periodo(), ...extra };
  return String(t).replace(/\{(\w+)\}/g, (m, k) => k in v ? esc(v[k]) : m);
}
const nascimento = () => E.cliente.dia ? String(E.cliente.dia).padStart(2, '0') + '/' + String(E.cliente.mes).padStart(2, '0') + (E.cliente.ano ? '/' + E.cliente.ano : '') : '';

/* ===== produtos ===== */
const tem = id => !!E.compras[id];
const materialPronto = id => !!(P[id] && P[id].mostrar && !P[id].materialPendente && P[id].conteudo.length);
const disponivel = materialPronto;
function aVenda() {
  const l = ORDEM_LOJA.filter(id => disponivel(id) && !tem(id));
  if (!ORDEM.girarProdutosPorDia || l.length < 3) return l;
  const [primeiro, ...resto] = l, n = diaN() % resto.length;
  return [primeiro, ...resto.slice(n), ...resto.slice(0, n)];
}
const meus = () => PRODUTOS.filter(p => disponivel(p.id) && tem(p.id)).map(p => p.id);
const precoHTML = p => `${p.precoRiscado > p.preco ? `<s>${R$(p.precoRiscado)}</s>` : ''}<b>${R$(p.preco)}</b>`;
const CAD = '<svg viewBox="0 0 24 24"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>';
const capa = (id, sq, classe) => `<div class="capa ${sq ? 'sq' : ''} ${tem(id) ? '' : 'fechada'} ${classe || ''}"><img src="${M.capas[id] || M.recado}" alt="">${tem(id) ? '<i class="ok">✓</i>' : `<i class="cad">${CAD}</i>`}${P[id].etiqueta && !tem(id) && !sq ? `<span class="selo">${esc(P[id].etiqueta)}</span>` : ''}</div>`;

/* ===== navegação ===== */
let TELA = 'inicio', ORIGEM = 'inicio', PRODUTO = null;
const desenha = { inicio, loja, avisos: telaAvisos, eu, produto: telaProduto };
function ir(t, arg) {
  if (t === 'produto') { if (TELA !== 'produto') ORIGEM = TELA; PRODUTO = arg; }
  TELA = t; para(); $$('.barra').forEach(e => e.remove());
  $('#tela').className = 'tela ' + t; $('#tela').innerHTML = desenha[t]();
  $$('nav button').forEach(b => b.classList.toggle('on', b.dataset.t === (t === 'produto' ? ORIGEM : t)));
  scrollTo(0, 0);
  if (t === 'avisos') { E.vistos = [...new Set([...E.vistos, ...avisos().map(a => a.id)])].slice(-300); salva(); }
  if (t === 'produto') barraDeCompra();
  numeroAvisos();
}
function repinta() { const y = scrollY; $('#tela').innerHTML = desenha[TELA](); scrollTo(0, y); numeroAvisos(); }
function irPara(id) { if (TELA !== 'inicio') ir('inicio'); const e = $('#pub-' + id); if (e) e.scrollIntoView({ behavior: 'smooth', block: 'start' }); }

/* ===== publicações ===== */
const X = PUBLICACOES;
const cab = (quando, etiqueta) => `<div class="cab"><img src="${M.perfil}" alt=""><div><b>${esc(APP.quemFala)}</b><small>${esc(quando)}</small></div>${etiqueta ? `<span class="tag">${esc(etiqueta)}</span>` : ''}</div>`;
const amei = (id, extra) => `<div class="acoes"><button class="amei ${E.amei.includes(id) ? 'on' : ''}" data-a="amei:${id}"><svg viewBox="0 0 24 24"><path d="M12 20s-7-4.500-7-10a4 4 0 0 1 7-2.500A4 4 0 0 1 19 10c0 5.500-7 10-7 10z"/></svg>Amei</button>${extra || ''}</div>`;
const pub = (id, h) => `<article class="pub" id="pub-${id}">${h}</article>`;
const cartaDe = n => CARTAS[(n + [...E.cliente.nome].reduce((a, c) => a + c.charCodeAt(0), 0)) % CARTAS.length];

const TIPOS = {
  retrato: () => pub('retrato', `${cab(X.retrato.quando)}<p class="txt">${tx(X.retrato.texto)}</p><p class="txt">As iniciais do retrato são ${esc(APP.retrato.iniciais)} e a tua janela é ${tx('{periodoJanela}')}.</p>
    <button class="foto" data-a="cheia"><img src="${M.retrato}" alt="Teu retrato"><span>Ver em tela cheia</span></button>
    <div class="dados"><div><small>${X.retrato.iniciais}</small><b>${esc(APP.retrato.iniciais)}</b></div><div><small>${X.retrato.janela}</small><b>${tx('{periodoJanela}')}</b></div><div class="todo"><small>${X.retrato.lugar}</small><p>${esc(APP.retrato.lugar)}</p></div></div>
    <div class="revelacoes-retrato"><h3>O que o teu mapa ainda guarda</h3><div>${BLOQUEADAS.filter(([,id])=>disponivel(id)).map(([titulo,id])=>`<button class="${!disponivel(id)?'pendente':tem(id)&&['produto4','produto5','produto9'].includes(id)?'revelado':''}" data-a="produto:${id}"><b>${titulo}</b><span class="${tem(id) && ['produto4','produto5','produto9'].includes(id)?'':'sigilo'}">${tem(id) && id==='produto4'?tx('{diaEncontro} de {mesJanela}'):tem(id) && id==='produto9'?'Numa fila, perto de casa':tem(id) && id==='produto5'?'Vontade de cuidar':'✦ ✦ ✦'}</span><small>${!disponivel(id)?'Em breve':tem(id)?'Abrir':'Toque pra revelar'}</small></button>`).join('')}</div></div>
    ${amei('retrato',`<button data-a="ouvirentrega" aria-label="Ouvir entrega do retrato">▶ Ouvir</button><a class="guardar" href="${M.retrato}" download="meu-retrato.jpg">Guardar</a>`)}<div id="entrega-player" hidden>${tocador('entrega', M.audioEntrega)}</div>`),
  carta: () => { const c = cartaDe(diaN()), v = E.cartaVirada === hoje(), s = P[c.produto];
    return pub('carta', `${cab(X.carta.quando, X.carta.etiqueta)}<p class="txt">${tx(X.carta.texto)}</p>
    <div class="mesa"><button class="carta ${v ? 'virada' : ''}" data-a="virar" aria-label="${X.carta.toque}"><span class="giro"><span class="verso"><i>✦</i><em>${X.carta.toque}</em></span><span class="frente"><small>${c.numero}</small><i>${c.simbolo}</i><b>${esc(c.nome)}</b></span></span></button></div>
    <div class="palavra" ${v ? '' : 'hidden'}><small>${esc(c.nome)} · ${X.carta.recado}</small><h2>${esc(c.palavra)}</h2><p>${tx(c.texto)}</p><div class="tarefa"><small>${X.carta.tarefa}</small><p>${tx(c.tarefa)}</p></div>
    ${s && disponivel(s.id) && !tem(s.id) ? chamada(s) : ''}</div>${amei('carta-' + hoje())}`); },
  audio: () => pub('audio', `${cab(X.audio.quando)}<p class="txt">${tx(X.audio.texto)}</p>${tocador('retrato', M.audioRetrato)}${amei('audio')}`),
  respostas: () => { const r = E.cliente.respostas, t = ['coracao', 'quer'].map(k => (RESPOSTAS[k][r[k]] || [])[1]).filter(Boolean);
    return t.length ? pub('respostas', `${cab(X.respostas.quando)}<p class="txt">${tx(X.respostas.texto)}</p>${t.map(l => `<p class="txt">${tx(l)}</p>`).join('')}${amei('respostas')}`) : ''; },
  janela: () => { const f = Math.max(0, diasEntre(agora(), janela())), total = Math.max(1, diasEntre(E.inicio, janela())), ab = f === 0, encerrou = diasEntre(JanelaSimbolica.data(E.cliente.janela, true), agora()) > 0;
    return pub('janela', `${cab(X.janela.quando)}<div class="falta"><div class="anel" style="--p:${Math.max(4, 100 * (1 - f / total))}%"><span><b>${ab ? '✓' : f}</b><small>${encerrou ? 'encerrada' : ab ? 'aberta' : f === 1 ? 'dia' : 'dias'}</small></span></div><div><h3>${tx(encerrou ? X.janela.tituloEncerrada : ab ? X.janela.tituloAberta : X.janela.titulo)}</h3><p>${tx(encerrou ? X.janela.textoEncerrada : ab ? X.janela.textoAberta : X.janela.texto)}</p></div></div>${P.produto4 && !tem('produto4') ? `<div class="janela-link"><p>Dentro da tua janela</p><b>O dia exato em que vocês se cruzam</b><button class="btn curto" data-a="produto:produto4">Ver o dia</button></div>` : ''}${amei('janela')}`); },
  sequencia: () => { const s = sequencia(), d = (s - 1) % 7 + 1, g = (!servidorDemo && materialPronto(PRESENTE)) && E.presenteDia === hoje(), pr = P[PRESENTE], ja = (!servidorDemo && materialPronto(PRESENTE)) && tem(PRESENTE);
    const bolas = [1, 2, 3, 4, 5, 6, 7].map(i => `<i class="${i <= d ? 'feito' : ''} ${i === d ? 'agora' : ''}">${i <= d ? '✓' : i === 7 && !ja && (!servidorDemo && materialPronto(PRESENTE)) ? '🎁' : i}</i>`).join('');
    return pub('sequencia', `${cab(X.sequencia.quando, '🔥 ' + s + (s > 1 ? ' dias' : ' dia'))}<p class="txt">${tx(g ? X.sequencia.ganhou : ja ? X.sequencia.depois : !(!servidorDemo && materialPronto(PRESENTE)) ? '<b>{total} dias de visita.</b> Volte amanhã para uma nova carta.' : X.sequencia.texto, { dia: d, total: s, presente: pr ? pr.nome : '' })}</p><div class="bolas">${bolas}</div>${g ? `<div class="pe"><button class="btn" data-a="produto:${PRESENTE}">${X.sequencia.botao}</button></div>` : `<p class="nota">${X.sequencia.nota}</p>`}`); },
  lua: () => { const l = luaHoje(), n = numeroHoje();
    return pub('lua', `${cab(X.lua.quando)}<p class="txt">${tx(X.lua.texto)}</p><div class="dois"><div><i>${l[0]}</i><b>${l[1]}</b><p>${l[2]}</p></div><div><i class="moeda">${n}</i><b>${X.lua.numero}</b><p>${NUMEROS[n - 1]}</p></div></div>${amei('lua-' + hoje())}`); },
  celular: () => naTela() ? '' : pub('celular', `${cab(X.celular.quando)}<p class="txt">${tx(X.celular.texto)}</p><div class="pe"><button class="btn sec" data-a="celular">${X.celular.botao}</button></div>`),
  amanha: () => pub('amanha', `${cab(X.amanha.quando)}<p class="txt">${tx(X.amanha.texto)} <span class="borra leve">${esc(cartaDe(diaN() + 1).palavra)}</span>. ${tx(X.amanha.fim)}</p>`)
};
const chamada = p => `<div class="chamada" data-a="produto:${p.id}"><div><small>Revelação</small><b>${esc(p.nome)}</b><span class="precos">${precoHTML(p)}</span></div><button class="btn curto" data-a="produto:${p.id}">Revelar</button></div>`;
const pubProduto = (id, n) => { const p = P[id];
  return pub('p-' + id, `${cab(X.produto.quandos[Math.min(n, X.produto.quandos.length - 1)], p.etiqueta)}<p class="txt">${tx(p.frase)}</p>
    <button class="trava" data-a="produto:${id}"><img src="${M.capas[id] || M.recado}" alt=""><span><i>${CAD}</i><b>${X.produto.revelar}</b><small>${tx(X.produto.soPara)}</small></span></button>
    <p class="txt aberto">${tx(p.aberto)}</p><p class="txt borra" aria-hidden="true">${tx(p.borrado)}</p>${chamada(p)}${amei('p-' + id, `<button data-a="produto:${id}">${CAD}Revelar</button>`)}`); };
function inicio() {
  const l=aVenda(), usados=new Set(), ordem=diaN()===0?ORDEM.primeiroDia:diaN()===1?ORDEM.segundoDia:ORDEM.outrosDias;
  return historias() + ordem.map(o=>{
    if(o.tipo==='produto'){const id=o.id||l[o.posicao-1]; if(!id||!l.includes(id)||usados.has(id))return '';usados.add(id);return pubProduto(id,l.indexOf(id));}
    return TIPOS[o]?TIPOS[o]():'';
  }).join('');
}
function luaHoje() { const c = 29.530588853, i = (((agora() - Date.UTC(2000, 0, 6, 18, 14)) / DIA) % c + c) % c; return LUA[Math.round(i / c * 8) % 8]; }
function numeroHoje() { let s = [...(String(E.cliente.dia || 1) + (E.cliente.mes || 1) + hoje()).replace(/\D/g, '')].reduce((a, b) => a + +b, 0); while (s > 9) s = [...String(s)].reduce((a, b) => a + +b, 0); return s; }

/* ===== histórias ===== */
let H = [], hI = 0, hT = 0, hPassou = 0, hRaf = 0, hSegura = 0;
function listaHistorias() {
  const fixas = [{ id: 'retrato', nome: 'Teu desenho', img: M.retrato }, ...meus().map(id => ({ id: 'm-' + id, p: id, nome: P[id].nome, img: M.capas[id], meu: 1 })), { id: 'carta', nome: 'Carta de hoje', emo: '✦' }];
  const v = E.historias[hoje()] || [], resto = [...aVenda().slice(0, 8).map(id => ({ id: 'p-' + id, p: id, nome: P[id].nome, img: M.capas[id], fechada: 1 })), { id: 'lua', nome: 'Lua de hoje', emo: luaHoje()[0] }];
  return [...fixas, ...resto.filter(h => !v.includes(h.id)), ...resto.filter(h => v.includes(h.id))];
}
function historias() { H = listaHistorias(); const v = E.historias[hoje()] || [];
  return `<div class="historias">${H.map((h, i) => `<button data-a="historia:${i}" class="${v.includes(h.id) ? 'vista' : ''}"><span class="anelh"><span>${h.img ? `<img src="${h.img}" alt="" class="${h.fechada ? 'borrada' : ''}">` : `<i>${h.emo}</i>`}</span>${h.fechada ? `<em>${CAD}</em>` : h.meu ? '<em class="ok">✓</em>' : ''}</span><small>${esc(h.nome)}</small></button>`).join('')}</div>`; }
function abreHistoria(i) {
  if (i >= H.length) return fechaHistoria(); hI = Math.max(0, i); const h = H[hI], c = $('#historia'); c.hidden = false;
  E.historias = { [hoje()]: [...new Set([...(E.historias[hoje()] || []), h.id])] }; salva();
  let corpo, bt, acao;
  if (h.id === 'retrato') { corpo = `<img src="${h.img}" alt=""><h2>${tx('{nome}, este é o teu retrato')}</h2>`; bt = 'Ver o meu retrato'; acao = 'irpara:retrato'; }
  else if (h.id === 'carta') { corpo = `<div class="emo">✦</div><h2>A tua carta de hoje chegou</h2>`; bt = 'Virar a minha carta'; acao = 'irpara:carta'; }
  else if (h.id === 'lua') { const l = luaHoje(); corpo = `<div class="emo">${l[0]}</div><h2>${l[1]}</h2><p>${l[2]}</p>`; bt = 'Ver o meu número'; acao = 'irpara:lua'; }
  else { const p = P[h.p]; corpo = `<div class="${h.fechada ? 'capah' : ''}"><img src="${h.img}" alt="">${h.fechada ? `<i>${CAD}</i>` : ''}</div><h2>${h.meu ? esc(p.nome) : tx(p.frase)}</h2>${h.meu ? '<p>✓ Já é teu</p>' : ''}`; bt = h.meu ? 'Abrir agora' : 'Revelar · ' + R$(p.preco); acao = 'produto:' + p.id; }
  c.innerHTML = `<div class="barras">${H.map((x, j) => `<i><b style="width:${j < hI ? 100 : 0}%"></b></i>`).join('')}</div>
    <div class="cabh"><img src="${M.perfil}" alt=""><b>${esc(APP.quemFala)}</b><button data-a="fechahistoria" aria-label="Fechar">✕</button></div>
    <div class="corpoh">${corpo}</div><div class="lados"><button aria-label="Anterior" data-lado="-1"></button><button aria-label="Próxima" data-lado="1"></button></div>
    <div class="peh"><button class="btn" data-a="${acao}">${bt}</button></div>`;
  hPassou = 0; hT = performance.now(); cancelAnimationFrame(hRaf); hRaf = requestAnimationFrame(andaHistoria);
}
function andaHistoria(t) { if ($('#historia').hidden) return; if (!hSegura) hPassou += Math.max(0, t - hT); hT = t;
  const b = $$('.barras b')[hI]; if (b) b.style.width = Math.min(100, hPassou / 60) + '%';
  if (hPassou >= 6000) return abreHistoria(hI + 1); hRaf = requestAnimationFrame(andaHistoria); }
function fechaHistoria() { cancelAnimationFrame(hRaf); hSegura = 0; $('#historia').hidden = true; $('#historia').innerHTML = ''; if (TELA === 'inicio') { const v = $('.historias'); if (v) v.outerHTML = historias(); } }
$('#historia').addEventListener('pointerdown', e => { if (e.target.dataset.lado) hSegura = performance.now(); });
addEventListener('pointercancel', () => { hSegura = 0; });
addEventListener('pointerup', e => { if (!hSegura) return; const d = performance.now() - hSegura; hSegura = 0; if (d < 350 && e.target.dataset && e.target.dataset.lado) abreHistoria(hI + +e.target.dataset.lado); });

/* ===== avisos ===== */
function avisos() {
  const h = hoje(), l = aVenda(), s = sequencia(), A = [];
  E.pagos.slice().reverse().forEach(p => A.push({ id: 'pago-' + p.t, ic: '✅', verde: 1, t: `Pagamento de ${R$(p.valor)} confirmado. ${esc(p.nome)} está liberado.`, q: p.dia === h ? 'Hoje' : p.dia.split('-').reverse().slice(0, 2).join('/'), a: P[p.id] ? 'produto:' + p.id : 'ir:eu' }));
  if ((!servidorDemo && materialPronto(PRESENTE)) && E.presenteDia) A.push({ id: 'presente', ic: '🎁', t: `7 dias seguidos! ${esc(P[PRESENTE].nome)} é teu.`, q: E.presenteDia === h ? 'Hoje' : 'Presente', a: 'produto:' + PRESENTE });
  if (l.length) { const id = l[(E.aberturas - 1 + l.length) % l.length]; A.push({ id: 'nova-' + E.aberturas, ic: '✨', t: tx(P[id].frase), q: 'Agora', a: 'produto:' + id }); }
  A.push({ id: 'carta-' + h, ic: '🃏', t: tx(X.carta.texto), q: X.carta.quando, a: 'irpara:carta' });
  meus().filter(id => P[id].umPorDia && !P[id].materialPendente).forEach(id => { const n = liberadas(id); A.push({ id: 'parte-' + id + n, ic: '🌙', t: `${esc(P[id].nome)}: a parte ${n} está liberada.`, q: 'Hoje', a: 'produto:' + id }); });
  A.push({ id: 'seq-' + h, ic: '🔥', t: `Dia ${(s - 1) % 7 + 1} de 7. Volte amanhã para não perder a contagem.`, q: 'Hoje', a: 'irpara:sequencia' });
  A.push({ id: 'janela-' + h, ic: '⏳', t: diasEntre(agora(), janela()) > 0 ? `Faltam ${diasEntre(agora(), janela())} dias para a tua janela.` : diasEntre(JanelaSimbolica.data(E.cliente.janela, true), agora()) > 0 ? 'A tua janela simbólica terminou.' : 'A tua janela simbólica está aberta.', q: 'Hoje', a: 'irpara:janela' });
  A.push({ id: 'lua-' + h, ic: luaHoje()[0], t: `Hoje é ${luaHoje()[1]}. ${luaHoje()[2]}`, q: 'Hoje', a: 'irpara:lua' });
  A.push({ id: 'retrato', ic: '✏️', t: tx('{nome}, o teu retrato está pronto.'), q: 'No teu aplicativo', a: 'irpara:retrato' });
  return A;
}
function numeroAvisos() { const n = avisos().filter(a => !E.vistos.includes(a.id)).length; $$('.numero').forEach(e => { e.textContent = n || ''; e.hidden = !n; }); $('.sino').classList.toggle('chama', n > 0); }
function telaAvisos() { return `<h1>Avisos</h1><div class="lista">${avisos().map(a => `<button class="aviso ${E.lidos.includes(a.id) ? '' : 'novo'} ${a.verde ? 'verde' : ''}" data-a="aviso:${a.id}"><span><img src="${M.perfil}" alt=""><i>${a.ic}</i></span><div><p>${a.t}</p><small>${esc(a.q)}</small></div></button>`).join('')}</div>`; }

/* ===== revelações ===== */
const mini = id => `<button class="mini" data-a="produto:${id}">${capa(id, 1)}<b>${esc(P[id].nome)}</b><span>${R$(P[id].preco)}</span></button>`;
function assinaturaHTML() { const A = ASSINATURA; if (!A.mostrar || E.assinatura) return '';
  return `<div class="cartao destaque"><small>Assinatura</small><h2>${esc(A.nome)}</h2><p>${tx(A.frase)}</p><div class="linhap"><span class="precos"><b>${R$(A.preco)}</b>/mês</span><button class="btn curto" data-a="assinar">${esc(A.botao)}</button></div></div>`; }
function loja() {
  const l=aVenda(), um=l.includes('produto14')?'produto14':null, mais=MAIS_PROCURADAS.filter(id=>l.includes(id)), restantes=PRODUTOS.map(p=>p.id).filter(id=>l.includes(id)&&!mais.includes(id));
  return `<h1>Revelações</h1>${um?`<h3 class="sec">👑 O mais forte da Celeste</h3><article class="cartao principal">${capa(um)}<p>❤️ Amor · 💰 Dinheiro · 🌿 Corpo · 🏠 Casa</p><h2>${esc(P[um].nome)}: 21 dias de trabalho simbólico</h2><p>${tx(P[um].aberto)}</p><div class="linhap"><span class="precos">${precoHTML(P[um])}</span><button class="btn curto" data-a="produto:${um}">Quero o meu</button></div></article>`:''}
  ${mais.length?`<h3 class="sec">🔥 As mais procuradas</h3><p class="sec-sub">depois do retrato</p><div class="correr">${mais.map(mini).join('')}</div>`:''}
  ${restantes.length?`<h3 class="sec">Tudo que o teu mapa guarda</h3><div class="grade">${restantes.map(id=>`<button data-a="produto:${id}">${capa(id,1)}<b>${esc(P[id].nome)}</b><span class="precos">${precoHTML(P[id])}</span></button>`).join('')}</div>`:''}
  ${servidorDemo?assinaturaHTML():''}
  ${meus().length?`<button class="atalho" data-a="ir:eu">Meus conteúdos ›</button>`:''}`;
}
/* ===== eu ===== */
function eu() { const c = E.cliente, l = aVenda();
  const item = (id, bt) => `<button class="item" data-a="produto:${id}">${capa(id, 1)}<div><b>${esc(P[id].nome)}</b><small>${tem(id) ? (E.compras[id].presente ? 'Presente dos 7 dias' : 'Liberado para você') : R$(P[id].preco)}</small></div><i>${bt}</i></button>`;
  const astroNome = k => { const a=c.astros && c.astros[k]; return a ? (a.transicao ? SIGNOS[a.primeiro]+' / '+SIGNOS[a.ultimo] : SIGNOS[a.signo]) : ''; };
  const lin = (a, b) => b ? `<div class="lin"><span>${esc(a)}</span><b>${esc(b)}</b></div>` : '';
  return `<div class="faixa" style="background-image:url(${M.capaPerfil})"></div><div class="perfil"><div class="letra">${esc(c.nome[0].toUpperCase())}</div><h1>${esc(c.nome)}</h1><p>${[c.signo, tx('{elemento}'), nascimento() && 'nasceu em ' + nascimento()].filter(Boolean).join(' · ')}</p>
    <div class="botoes"><button class="btn" data-a="ir:loja">Revelações</button><button class="btn sec" data-a="irpara:retrato">Ver a revelação de novo</button></div></div>
    <div class="cartao"><h2>Meus conteúdos</h2><button class="item" data-a="irpara:retrato"><div class="capa sq"><img src="${M.retrato}" alt=""></div><div><b>O teu retrato</b><small>O desenho, as iniciais, a janela e o lugar</small></div><i>Abrir</i></button>${meus().map(id => item(id, 'Abrir')).join('')}${E.assinatura ? `<div class="item"><div class="capa sq"><img src="${M.logotipo}" alt=""></div><div><b>${esc(ASSINATURA.nome)}</b><small>Assinatura ativa · ${R$(E.assinatura.preco)}/mês</small></div></div>` : ''}</div>
    ${l.length ? `<div class="cartao"><h2>Ainda trancado no teu mapa</h2>${PRODUTOS.map(p=>p.id).filter(id=>l.includes(id)).slice(0,4).map(id=>item(id,'Ver')).join('')}<button class="atalho" data-a="ir:loja">Ver as ${l.length} revelações ›</button></div>` : ''}
    <div class="cartao"><h2>O teu mapa</h2>${lin('Nascimento', nascimento())}${lin('Cidade de nascimento', c.cidade)}${lin('Signo', c.signo)}${lin('Elemento',tx('{elemento}'))}${lin('Iniciais do retrato',APP.retrato.iniciais)}${lin('Lua (aprox.)', astroNome('lua'))}${lin('Vênus (aprox.)', astroNome('venus'))}${lin('Tua janela', periodo())}${lin('Dias seguidos', '🔥 ' + sequencia())}</div>
    <div class="cartao"><h2>Tuas respostas</h2>${Object.keys(RESPOSTAS).map(k => lin(RESPOSTAS[k].titulo, (RESPOSTAS[k][c.respostas[k]] || [])[0])).join('') || '<p>Sem respostas.</p>'}</div>
    ${APP.modoTeste ? `<div class="cartao teste"><h2>Teste</h2><p>Só para você conferir. Data usada: ${hoje().split('-').reverse().join('/')}.</p><button class="btn sec" data-a="amanha">Avançar 1 dia</button><button class="btn sec" data-a="zerar">Recomeçar o aplicativo</button></div>` : ''}`; }

/* ===== página do produto ===== */
const liberadas = id => { const p = P[id]; return p.umPorDia ? Math.min(p.conteudo.length, Math.max(1, diasEntre(E.compras[id].dia + 'T12:00', agora()) + 1)) : p.conteudo.length; };
function entregaDetalhada(p, id, volta) {
  const extra = {iniciais: APP.retrato.iniciais};
  const t = texto => tx(texto, extra);
  const au = M.audiosDosProdutos[id];
  const proxima = p.proximaOferta, destino = proxima && P[proxima.id];
  const capaEntrega = `<div class="capa capa-entrega"><img src="${M.capas[id] || M.recado}" alt=""></div>`;
  const voz = `<div class="cartao voz-entrega"><small>A CELESTE TE CONTA</small>${au ? tocador('p-' + id, au) + '<p>Ouve antes de ler</p>' : '<p>Áudio original pendente de inclusão nesta versão de teste.</p>'}</div>`;
  const paragrafos = texto => String(texto || '').split(/\n\n/).filter(Boolean).map(x => '<p>'+t(x)+'</p>').join('');
  const partes = p.conteudo.map(c => { const lista = c.listaTipo === 'ul' ? 'ul' : 'ol'; return `<section class="cartao parte"><h2>${t(c.titulo)}</h2>${paragrafos(c.texto)}${c.passos ? '<'+lista+' class="passos-entrega">' + c.passos.map(x => '<li>'+t(x)+'</li>').join('') + '</'+lista+'>' : ''}${c.destaque ? '<div class="fala-entrega"><small>'+t(c.destaqueRotulo)+'</small><b>'+t(c.destaque)+'</b>'+(!c.passosDepois&&c.apos?'<p>'+t(c.apos)+'</p>':'')+'</div>' : ''}${c.passosDepois ? '<'+lista+' class="passos-entrega"'+(lista==='ol'?' start="'+((c.passos||[]).length+1)+'" style="counter-reset:passo '+(c.passos||[]).length+'"':'')+'>'+c.passosDepois.map(x=>'<li>'+t(x)+'</li>').join('')+'</'+lista+'>'+paragrafos(c.apos):''}</section>`; }).join('');
  const oferta = destino && disponivel(destino.id) && !tem(destino.id) ? `<section class="cartao proxima-entrega"><h2>${t(proxima.titulo)}</h2>${proxima.texto?'<p>'+t(proxima.texto)+'</p>':''}<div class="proxima-card">${capa(destino.id,1)}<div><h3>${esc(destino.nome)}</h3><p>${t(proxima.descricao)}</p></div></div>${disponivel(destino.id)?`<button class="btn" data-a="produto:${esc(destino.id)}">${t(proxima.botao)}</button>`:'<p class="nota">Em breve · conteúdo em preparação</p>'}</section>` : relacionados(id);
  return `${volta}${capaEntrega}<span class="liberado">✓ Liberado pra você</span><h1>${t(p.entregaTitulo)}</h1><p class="frase">${t(p.entregaSubtitulo)}</p><p class="contexto-entrega">${t(p.contextoEntrega)}</p>${voz}${partes}${oferta}`;
}
function telaProduto() { const p = P[PRODUTO], id = p.id, volta = `<button class="voltar" data-a="ir:${ORIGEM}">‹ Voltar</button>`;
  if (!disponivel(id)) return `${volta}${capa(id)}<h1>${esc(p.nome)}</h1><div class="cartao"><b>Em breve</b><p>Este conteúdo ainda está em preparação. A compra está indisponível nesta versão.</p></div>${relacionados(id)}`;
  if (tem(id)) { if(p.entregaTitulo && !p.materialPendente)return entregaDetalhada(p,id,volta); if(!materialPronto(id))return `${volta}${capa(id)}<h1>${esc(p.nome)}</h1><div class="cartao"><b>Prévia de acesso</b><p>O material integral deste produto aguarda fornecimento pelo responsável. Não é uma entrega final.</p></div>${relacionados(id)}`; const n = liberadas(id), au = M.audiosDosProdutos[id];
    return `${volta}${capa(id)}<span class="liberado">✓ ${E.compras[id].presente ? 'Presente dos 7 dias' : 'Liberado para você'}</span><h1>${esc(p.nome)}</h1><p class="frase">${tx(p.frase)}</p>${au ? tocador('p-' + id, au) : ''}
    ${p.conteudo.map((c, i) => i < n ? `<div class="cartao parte"><h2>${tx(c.titulo)}</h2><p>${tx(c.texto)}</p></div>` : `<div class="cartao parte presa"><h2>${tx(c.titulo)}</h2><p>Libera em ${i - n + 1} ${i - n + 1 === 1 ? 'dia' : 'dias'}</p></div>`).join('')}${relacionados(id)}`; }
  return `${volta}${capa(id)}<h1>${esc(p.nome)}</h1><p class="frase">${tx(p.frase)}</p>${servidorDemo&&!materialPronto(id)?'<p class="nota">Demonstração de compra · material integral em preparação.</p>':''}
    <div class="cartao"><small>${tx('Liberado para você, {nome}')}</small><p>${tx(p.aberto)}</p><div class="tranca"><p class="borra" aria-hidden="true">${tx(p.borrado)}</p><div><i>${CAD}</i><b>O resto está trancado</b></div></div></div>
    <div class="precos grande">${precoHTML(p)}<small>${servidorDemo&&!materialPronto(id)?'Acesso de demonstração':'libera na hora'}</small></div><button class="btn" id="compra" data-a="comprar:${id}">${esc(p.botao)}</button>
    <h3 class="sec">O que você vai ver</h3><div class="cartao"><ul>${p.lista.map(l => `<li>${tx(l)}</li>`).join('')}</ul></div>
    <div class="cartao garantia"><b>${servidorDemo&&!materialPronto(id)?'Prévia do conteúdo':'Libera na hora, aqui no aplicativo'}</b><p>${servidorDemo&&!materialPronto(id)?'Material integral em preparação.':'Fica guardado para você reler quando quiser.'}</p></div><button class="btn" data-a="comprar:${id}">${esc(p.botao)} · ${R$(p.preco)}</button>${relacionados(id)}`; }
const relacionados = id => { const l = aVenda().filter(x => x !== id).slice(0, 6); return l.length ? `<h3 class="sec">Veja também</h3><div class="correr">${l.map(mini).join('')}</div>` : ''; };
function barraDeCompra() { const b = $('#compra'); if (!b) return; const p = P[PRODUTO], d = document.createElement('div'); d.className = 'barra'; d.innerHTML = `<button class="btn" data-a="comprar:${p.id}">${esc(p.botao)} · ${R$(p.preco)}</button>`; document.body.appendChild(d);
  new IntersectionObserver(l => { d.hidden = l[l.length - 1].isIntersecting; }).observe(b); }

/* ===== janelas ===== */
let aoFechar = null;
function abre(html, fechar, classe) { para(); $('#folha').className = 'folha ' + (classe || ''); $('#folha').innerHTML = `<button class="x" data-a="fechar" aria-label="Fechar">✕</button>` + html; aoFechar = fechar || null; $('#veu').hidden = false; $('#folha').scrollTop = 0; document.body.classList.add('preso'); }
function fecha() { para(); $('#veu').hidden = true; $('#folha').innerHTML = ''; document.body.classList.remove('preso'); const f = aoFechar; aoFechar = null; if (f) f(); }
const etiqueta = t => `<span class="etq"><img src="${M.perfil}" alt="">${esc(t)}</span>`;

function sequenciaDeJanelas() {
  try { if (sessionStorage.getItem('app-janelas')) return; } catch (e) {}
  const tenta = () => { if (TELA !== 'inicio' || !$('#veu').hidden || !$('#historia').hidden || !$('#cheia').hidden) return setTimeout(tenta, 300); try { sessionStorage.setItem('app-janelas', 1); } catch (e) {} recado(); };
  if (RECADO.mostrar || ROLETA.mostrar) setTimeout(tenta, RECADO.segundosParaAbrir * 1000);
}
function recado() {
  const p = P[RECADO.produto];
  if (!RECADO.mostrar || !p || !disponivel(p.id) || tem(p.id)) return roleta();
  const comAudio = Boolean(M.audioRecado && !E.recadoVisto && !E.recadoOuvido);
  if (comAudio) { E.recadoVisto = true; salva(); }
  abre(`${etiqueta(RECADO.etiqueta)}<h2>${tx(comAudio ? RECADO.titulo : RECADO.tituloRetorno)}</h2><img class="capar" src="${M.recado}" alt="Celeste — Novos Caminhos">${comAudio ? `<b class="chamar">${esc(RECADO.chamada)}</b>${tocador('recado', M.audioRecado)}` : ''}
    <div id="oferta" ${comAudio ? 'hidden' : ''}><p>${tx(RECADO.textoOferta)}</p><b>${esc(p.nome)}</b>${disponivel(p.id)?`<div class="precos grande">${precoHTML(p)}</div><button class="btn" data-a="comprar:${p.id}">${esc(RECADO.botao)}</button>`:'<p class="nota">Prévia de teste · produto em preparação. Compra indisponível.</p>'}<button class="btn leve" data-a="fechar">${esc(RECADO.recusar)}</button></div>`, roleta);
}
function mostraPreco() { const o = $('#oferta'); if (!o || !o.hidden) return; o.hidden = false; E.recadoOuvido = true; salva(); $('#folha').scrollTo({ top: 9999, behavior: 'smooth' }); }

let girando = false;
function roleta() {
  if (!ROLETA.mostrar || !ASSINATURA.mostrar || E.assinatura || E.roletaDia === hoje()) return;
  E.roletaDia = hoje(); salva(); girando = false;
  abre(`<small class="olho">${esc(ROLETA.etiqueta)}</small><h2>${tx(ROLETA.titulo)}</h2><p>${tx(ROLETA.texto, { assinatura: ASSINATURA.nome })}</p>
    <div class="roda"><div id="disco">${ROLETA.fatias.map((f, i) => `<span style="transform:rotate(${i * 72 + 36}deg)"><b>${f}%</b></span>`).join('')}</div><i>✦</i></div><div id="saida"><button class="btn ouro" data-a="girar">${esc(ROLETA.botao)}</button></div>`, null, 'noite');
}
function gira(b) { if (girando) return; girando = true; b.disabled = true;
  const i = Math.floor(Math.random() * ROLETA.fatias.length), d = $('#disco'); d.style.transform = `rotate(${360 * 6 - (i * 72 + 36)}deg)`;
  setTimeout(() => { if (!d.isConnected) return; faiscas(); ofertaAssinatura(ROLETA.fatias[i]); }, 4300); }
const comDesconto = d => Math.round(ASSINATURA.preco * (100 - d)) / 100;
const itensAssinatura = () => `<ul>${ASSINATURA.lista.map(l => `<li>${tx(l)}</li>`).join('')}</ul>`;
function ofertaAssinatura(d) { const A = ASSINATURA;
  $('#saida').innerHTML = `<div class="premio"><small>${esc(ROLETA.saiu)}</small><b>${d}% de desconto</b></div><h2>${esc(A.nome)}</h2><p>${tx(A.frase)}</p>${itensAssinatura()}<div class="precos grande"><s>${R$(A.preco)}</s><b>${R$(comDesconto(d))}</b>/mês</div><button class="btn ouro" data-a="assinar:${d}">${esc(A.botao)}</button><button class="btn leve" data-a="fechar">${esc(A.recusar)}</button><small class="miuda">${esc(A.letraMiuda)}</small>`;
  $('#saida').scrollIntoView({ behavior: 'smooth', block: 'start' }); }

/* ===== PAGAMENTO SIMULADO =====
   Sem cobrança real. No modo servidor, confirma o pedido antes de liberar a prévia. */
function pagar(nome, valor, detalhe, aoPagar, depois, sku) {
  abre(`<h2>Pagamento de teste</h2><p>Nada é cobrado. Este botão só libera o conteúdo neste computador.</p><div class="cartao"><b>${esc(nome)}</b><div class="precos grande"><b>${R$(valor)}</b>${esc(detalhe)}</div></div><button class="btn" id="simular">Simular pagamento</button><button class="btn leve" data-a="fechar">Voltar</button>`, depois);
  const b=$('#simular');
  b.onclick = servidorDemo ? async () => {
    b.disabled=true;
    try {
      const o=await DEMO.order(sku);
      const r=await DEMO.confirm(o.id);
      if(r.status!=='paid'||r.sku!==sku)throw Error('Pagamento de teste não confirmado.');
      if($('#simular')!==b){location.reload();return;}
      aoPagar(r);salva();
    } catch(e) {b.disabled=false;toast(e.message||'Falha no pagamento de teste.');}
  } : () => { aoPagar(); salva(); };
}
function confirma(titulo, texto, acao, depois) { abre(`<div class="certo">✓</div><h2>${titulo}</h2><p>${texto}</p>${acao}<button class="btn leve" data-a="fechar">Voltar para o início</button>`, () => { ir('inicio'); if (depois) depois(); }, 'centro'); faiscas(); }
function registra(id, nome, valor) { E.pagos.push({ id, nome, valor, t: Date.now(), dia: hoje() }); }
function comprar(id) { if (!disponivel(id) || tem(id)) return; const p = P[id], depois = aoFechar; aoFechar = null;   /* veio do recado: depois ainda vem a roleta */
  pagar(p.nome, p.preco, '', () => { E.compras[id] = { dia: hoje(), t: Date.now(), preco: p.preco }; registra(id, p.nome, p.preco);
    confirma('Compra simulada confirmada', tx(servidorDemo&&!materialPronto(id)?'{nome}, a prévia de acesso está liberada. O material integral ainda está em preparação.':'{nome}, <b>' + esc(p.nome) + '</b> já está liberado.'), `<button class="btn" data-a="abriragora:${id}">Abrir agora</button>`, depois); }, depois,id); }
function assinar(d) { if(!ASSINATURA.mostrar)return; if(servidorDemo)d=0; const v = comDesconto(d); if (E.assinatura) return; aoFechar = null;
  pagar(ASSINATURA.nome, v, ' por mês', () => { E.assinatura = { dia: hoje(), preco: v, desconto: d }; registra('assinatura', ASSINATURA.nome, v); confirma(servidorDemo?'Assinatura simulada':'Assinatura ativa', servidorDemo?'Teste de assinatura confirmado, sem cobrança ou renovação real.':tx('{nome}, o <b>' + esc(ASSINATURA.nome) + '</b> é teu.'), ''); },null,'vip'); }

/* ===== áudio ===== */
const som = $('#som'); let tocando = null;
function tocador(id, src) { return `<div class="som" id="som-${id}"><button data-a="tocar:${id}" data-src="${src}" aria-label="Tocar áudio">▶</button><div class="onda">${Array.from({ length: 28 }, (_, i) => `<i style="height:${30 + (i * 37) % 65}%"></i>`).join('')}</div><time>0:00</time></div>`; }
function tocar(id, b) { if (tocando === id && !som.paused) return som.pause(); if (tocando !== id) { para(); tocando = id; som.src = b.dataset.src; } som.play().catch(falhou); }
function falhou(e) { if (e && e.name === 'AbortError') return; toast('Não consegui tocar o áudio.'); if (tocando === 'recado') mostraPreco(); }
function para() { som.pause(); pintaSom(); tocando = null; }
function pintaSom() { const c = tocando && $('#som-' + tocando); if (!c) return; c.querySelector('button').textContent = som.paused ? '▶' : '❚❚';
  const f = som.duration ? som.currentTime / som.duration : 0; c.querySelectorAll('.onda i').forEach((e, i, l) => e.classList.toggle('ja', i / l.length < f)); const t = som.currentTime | 0; c.querySelector('time').textContent = (t / 60 | 0) + ':' + String(t % 60).padStart(2, '0');
  if (tocando === 'recado' && ((Number.isFinite(RECADO.precoAosSegundos) && som.currentTime >= RECADO.precoAosSegundos) || som.ended)) mostraPreco(); }
['timeupdate', 'play', 'pause', 'ended', 'seeked'].forEach(n => som.addEventListener(n, pintaSom));

/* ===== tela do celular ===== */
let instala = null; addEventListener('beforeinstallprompt', e => { e.preventDefault(); instala = e; });
const naTela = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
function celular() {
  if (instala) { instala.prompt(); instala = null; return; }
  const ios = /iPhone|iPad|iPod/i.test(navigator.userAgent), dentro = /FBAN|FBAV|Instagram|Messenger|TikTok|musical_ly/i.test(navigator.userAgent);
  const passos = [...(dentro ? ['Toque nos três pontinhos e escolha <b>Abrir no navegador</b>.'] : []), ...(ios ? ['Toque no botão <b>Compartilhar</b>.', 'Escolha <b>Adicionar à Tela de Início</b>.', 'Toque em <b>Adicionar</b>.'] : ['Toque nos <b>três pontinhos</b> do navegador.', 'Escolha <b>Adicionar à tela inicial</b>.', 'Toque em <b>Adicionar</b>.'])];
  abre(`<h2>Coloque o aplicativo na tela do celular</h2><ol>${passos.map(p => `<li>${p}</li>`).join('')}</ol><button class="btn" data-a="fechar">Entendi</button>`);
}

/* ===== enfeites ===== */
let tT; function toast(t) { const e = $('#toast'); e.textContent = t; e.classList.add('on'); clearTimeout(tT); tT = setTimeout(() => e.classList.remove('on'), 3200); }
function faiscas() { if (matchMedia('(prefers-reduced-motion: reduce)').matches) return; const c = $('#faiscas'); c.innerHTML = Array.from({ length: 50 }, () => { const a = Math.random() * 6.28, r = 80 + Math.random() * 240; return `<i style="--x:${Math.cos(a) * r | 0}px;--y:${Math.sin(a) * r | 0}px;background:hsl(${30 + Math.random() * 30 | 0} 90% 65%)"></i>`; }).join(''); setTimeout(() => { c.innerHTML = ''; }, 1500); }

/* ===== toques ===== */
const ACOES = {
  ir: a => { fechaTudo(); ir(a); }, irpara: a => { fechaTudo(); irPara(a); }, produto: a => { fechaTudo(); if (disponivel(a)) ir('produto', a); }, abriragora: a => { aoFechar = null; fecha(); ir('produto', a); },
  ouvirentrega: () => { const p=$('#entrega-player'); if(!p)return;p.hidden=false;tocar('entrega',p.querySelector('button')); },
  comprar, assinar: d => assinar(+d || 0), girar: (a, b) => gira(b), fechar: fecha, celular, tocar,
  virar: (a, b) => { if (b.classList.contains('virada')) return; b.classList.add('virada'); E.cartaVirada = hoje(); salva(); setTimeout(() => { const p = $('#pub-carta .palavra'); if (p) p.hidden = false; faiscas(); }, 900); },
  amei: (a, b) => { const on = b.classList.toggle('on'); E.amei = on ? [...E.amei, a].slice(-200) : E.amei.filter(x => x !== a); salva(); },
  aviso: a => { const v = avisos().find(x => x.id === a); if (!v) return; E.lidos = [...new Set([...E.lidos, a])].slice(-300); salva(); const [n, ...r] = v.a.split(':'); ACOES[n](r.join(':')); },
  historia: a => abreHistoria(+a), fechahistoria: fechaHistoria,
  cheia: () => { $('#cheia').innerHTML = `<img src="${M.retrato}" alt="Teu retrato"><div class="cheia-acoes"><a class="btn" href="${M.retrato}" download="meu-retrato.jpg">Guardar no celular</a><button class="btn sec" data-a="fechacheia">Fechar</button></div>`; $('#cheia').hidden = false; }, fechacheia: () => { $('#cheia').hidden = true; },
  amanha: () => { E.pular++; salva(); try { sessionStorage.removeItem('app-janelas'); } catch (e) {} location.reload(); },
  zerar: () => { if (!confirm('Apagar as compras e visitas de teste deste aplicativo?')) return; if(servidorDemo){location.href='../index.html?recomecar';return;} E = novo(E.cliente); salva(); try { sessionStorage.removeItem('app-janelas'); } catch (e) {} location.reload(); },
  exemplo: () => { E = novo({ pedido: 'EXEMPLO', nome: 'Cliente', dia: 10, mes: 5, signo: 'Touro', respostas: { coracao: 'sozinha', busca: 'espero', quer: 'escolhida', naoAbreMao: 'lealdade', padrao: 'dou' } }); salva(); location.reload(); }
};
function fechaTudo() { if (!$('#historia').hidden) fechaHistoria(); $('#cheia').hidden = true; }
document.addEventListener('click', e => { const b = e.target.closest('[data-a]'); if (!b) return; const [n, ...r] = b.dataset.a.split(':'); if (ACOES[n]) ACOES[n](r.join(':'), b); });

/* ===== começo ===== */
history.scrollRestoration = 'manual';
(async function () {
  $('#logo').src = M.logotipo; $('#marca').textContent = document.title = APP.marca;
  if (location.protocol.startsWith('http')) { const l = document.createElement('link'); l.rel = 'manifest'; l.href = 'manifest.webmanifest'; document.head.appendChild(l); }
  E = leia(CHAVE); let c = clienteDaVenda();
  if(servidorDemo){
    try{
      const s=await DEMO.session();
      if(!s.principal){E=null;c=null;}
      else {
        const id=s.principal.id;
        if(c?.pedido!==id)c=null;
        if(E?.cliente?.pedido!==id)E=novo(c||{pedido:id,nome:'Cliente de teste',dia:10,mes:5,ano:1970,signo:'Touro',respostas:{},janela:JanelaSimbolica.criar(10,5,0)});
        E.compras=Object.fromEntries(s.compras.map(o=>[o.sku,{dia:ymd(new Date(o.pago)),t:o.pago,preco:o.valor/100}]));
        E.pagos=s.compras.map(o=>({id:o.sku,nome:o.nome,valor:o.valor/100,t:o.pago,dia:ymd(new Date(o.pago))}));
        E.assinatura=ASSINATURA.mostrar&&s.assinatura?{dia:ymd(new Date(s.assinatura.pago)),preco:s.assinatura.valor/100,desconto:0}:null;
        if(s.assinatura)E.pagos.push({id:'assinatura',nome:s.assinatura.nome,valor:s.assinatura.valor/100,t:s.assinatura.pago,dia:ymd(new Date(s.assinatura.pago))});
      }
    }catch(e){E=null;c=null;}
  }
  if (c && (!E || E.cliente.pedido !== c.pedido)) { E = novo(c); try { sessionStorage.removeItem('app-janelas'); } catch (e) {} }   /* compra nova na página de venda = cliente nova */
  if (!E) { document.body.classList.add('fechado'); $('#tela').innerHTML = `<div class="cartao entrada"><h1>O aplicativo abre depois da compra</h1><p>Faça o caminho da página de venda e toque em "Simular pagamento".</p><a class="btn" href="../index.html">Ir para a página de venda</a>${APP.modoTeste && !servidorDemo ? '<button class="btn sec" data-a="exemplo">Abrir com dados de exemplo</button>' : ''}</div>`; return; }
  if (c && c.pedido === E.cliente.pedido && JanelaSimbolica.valida(c.janela)) { E.cliente.janela = c.janela; if (c.ano) E.cliente.ano=c.ano; if(c.cidade) E.cliente.cidade=c.cidade; if(c.astros) { E.cliente.astros=c.astros; E.cliente.signo=c.signo; } }
  if (!JanelaSimbolica.valida(E.cliente.janela)) E.cliente.janela = JanelaSimbolica.criar(E.cliente.dia, E.cliente.mes, 0, E.inicio);
  E.aberturas++; if (!E.visitas.includes(hoje())) E.visitas = [...E.visitas, hoje()].slice(-60);
  let ganhou = false; if (sequencia() >= 7 && (!servidorDemo && materialPronto(PRESENTE)) && !tem(PRESENTE)) { E.compras[PRESENTE] = { dia: hoje(), t: Date.now(), preco: 0, presente: true }; E.presenteDia = hoje(); ganhou = true; }
  salva(); ir('inicio');
  if (ganhou) setTimeout(() => { faiscas(); toast('🎁 7 dias seguidos! Você ganhou ' + P[PRESENTE].nome + '.'); }, 700);
  sequenciaDeJanelas();
})();
