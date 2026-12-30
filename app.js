/* FUNCIONAMENTO DA PÁGINA. Para mudar conteúdo, use textos.js, precos.js e midias.js.
   Nada aqui conversa com a internet: sem rastreador, sem servidor e sem Pix de verdade.
   As respostas, o nome e o WhatsApp digitados ficam só neste navegador. */
const T = window.TEXTOS, P = window.PRECOS, M = window.MIDIAS;
const comparacaoPrivada = () => M.comparacaoPrivada === true && (location.protocol === 'file:' || ((location.protocol === 'http:' || location.protocol === 'https:') && ['localhost', '127.0.0.1', '[::1]'].includes(location.hostname)));
// Padrão visual do ambiente privado: a identificação fica no aviso global,
 // fora das telas, sem trocar a narrativa ou ativar pagamentos reais.
const visualPrivado = () => comparacaoPrivada() || (
  location.protocol === 'https:' &&
  ['celeste-demo-kappa.vercel.app', 'retratodoamor.com.br', 'www.retratodoamor.com.br'].includes(location.hostname) &&
  !!document.querySelector('.aviso-demo-online')
);

const IMG = M.imagens, VID = M.videos, TP = M.tempos, LC = window.LEGENDAS_CELESTE;

/* ===== ferramentas ===== */
const $ = id => document.getElementById(id), main = $('main');
const sleep = ms => new Promise(r => setTimeout(r, ms));
/* troca {signo}, {preco}... pelo valor */
const tx = (s, v = {}) => s.replace(/\{(\w+)\}/g, (m, k) => (k in v ? v[k] : m));
const R$ = v => 'R$ ' + v.toFixed(2).replace('.', ',');
const seguro = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
let S = {}, run = 0, curA = null;
let cartaTimer = null;
const TOTAL = 14;
function stopAll() { clearTimeout(cartaTimer); if (curA) { curA.pause(); curA = null; } document.querySelectorAll('video').forEach(v => v.pause()); }
/* barra "esperta": anda rápido no começo e parece quase no fim bem antes de acabar */
const PROG = [0, 18, 32, 44, 54, 62, 69, 75, 80, 84, 87, 90, 93, 96, 100];
function screen(n) { stopAll(); main.innerHTML = ''; const d = el('section', 'scr'); main.appendChild(d); window.scrollTo({ top: 0 }); $('prog').style.width = PROG[Math.min(n, PROG.length - 1)] + '%'; return d; }
function el(tag, cls, html) { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }
function h(b, t) { b.appendChild(el('h2', null, t)); }
function sub(b, t) { b.appendChild(el('p', 'sub', t)); }
function img(b, src, cls) { const i = el('img', 'ph ' + (cls || '')); i.src = src; i.alt = ''; b.appendChild(i); return i; }
/* falas aparecem uma por vez; a espera cresce com o tamanho do texto (0,5 s + 7 ms por letra, no máximo 1,4 s) */
async function say(b, lines, r) { const w = el('div', 'say'); b.appendChild(w); for (const l of lines) { if (r !== run) throw 0; w.appendChild(el('p', null, l)); await sleep(Math.min(1400, 500 + l.length * 7)); } return w; }
function opts(b, list, cb) { const o = el('div', 'opt'); list.forEach(op => { const x = el('button', 'o', `<span class="e">${op.emoji}</span><span>${op.texto}</span>`); x.onclick = () => { x.classList.add('sel'); o.querySelectorAll('button').forEach(y => y.disabled = true); setTimeout(() => cb(op.id), 250); }; o.appendChild(x); }); b.appendChild(o); }
function btn(b, label, cb) { const x = el('button', 'btn', label); x.onclick = cb; b.appendChild(x); return x; }
function toast(msg, ms) { const t = el('div', 'toast', msg); t.style.zIndex = 60; document.body.appendChild(t); setTimeout(() => t.remove(), ms); }
/* cartas: toca na carta OU no botão; a escolhida acende e a carta virada aparece só na tela seguinte */
function leque(b, src, faces, cb) {
  const c3 = T.tresCartas, nomes = [c3.esquerda, c3.meio, c3.direita];
  const lq = el('div', 'leque'); const im = el('img'); im.src = src; im.alt = ''; lq.appendChild(im);
  faces.forEach(f => { const p = new Image(); p.src = f; });
  const z = el('div', 'z3'); const bs = el('div', 'cbtn'); let foi = false;
  const escolhe = i => { if (foi) return; foi = true; z.children[i].classList.add('on'); bs.children[i].classList.add('sel'); [...bs.children].forEach(x => x.disabled = true);
    setTimeout(() => cb(i), 600); };
  /* área de toque = só o retângulo de cada carta na foto (552x402) */
  const CARTAS = [[4.0, 32.3, 28.6, 50.4], [37.0, 32.3, 26.1, 50.4], [67.4, 32.3, 28.6, 50.4]];
  [0, 1, 2].forEach(i => { const x = el('button'); x.setAttribute('aria-label', nomes[i]); x.onclick = () => escolhe(i); const [l, t, w, hh] = CARTAS[i]; Object.assign(x.style, { left: l + '%', top: t + '%', width: w + '%', height: hh + '%' }); z.appendChild(x);
    const y = el('button', 'o', `<span class="e">🔮</span><span>${nomes[i]}</span>`); y.onclick = () => escolhe(i); bs.appendChild(y); });
  lq.appendChild(z); b.appendChild(lq); b.appendChild(el('div', 'hint', c3.dica)); b.appendChild(bs); }
/* Legendas delimitadas por frases e pausas, usando o relógio único do vídeo. */
function agrupaLegendas(ws) {
  const grupos = []; let g = [];
  for (const w of ws) {
    if (g.length && (g.length >= 5 || w[1] - g[g.length - 1][2] > .45 ||
        /[.!?]$/.test(g[g.length - 1][0]))) { grupos.push(g); g = []; }
    g.push(w);
  }
  if (g.length) grupos.push(g);
  return grupos;
}
function legenda(cap, grupos, t) {
  const i = grupos.findIndex(g => t >= g[0][1] - .05 && t <= g[g.length-1][2] + .16);
  if (i < 0) { if (cap.innerHTML) cap.innerHTML = ''; return; }
  const html = grupos[i].map(w => `<span class="${w[1] <= t + .02 ? 'on' : ''}">${seguro(w[0])}</span>`).join(' ');
  if (cap.innerHTML !== html) cap.innerHTML = html;
}
function videoSincronizado(st, src, poster, ws, atualiza, fim) {
  const v = el('video'); v.src = src; v.poster = poster;
  v.playsInline = true; v.preload = 'auto'; v.muted = false;
  const cap = el('div', 'cap cap-celeste'); cap.setAttribute('aria-hidden', 'true');
  const pl = el('button', 'play', '<b>▶</b>Reproduzir com som'); pl.hidden = true;
  st.append(v, cap, pl);
  const grupos = agrupaLegendas(ws); let terminou = false;
  const tick = () => { if (!st.isConnected || terminou) return; legenda(cap, grupos, v.currentTime); atualiza(v); };
  v.addEventListener('timeupdate', tick); v.addEventListener('seeked', tick);
  if (v.requestVideoFrameCallback) {
    const frame = () => { if (!st.isConnected || terminou) return; tick(); v.requestVideoFrameCallback(frame); };
    v.requestVideoFrameCallback(frame);
  }
  const toca = () => { pl.hidden = true; v.play().catch(() => { if (st.isConnected && !terminou) pl.hidden = false; }); };
  v.addEventListener('error', () => { if (st.isConnected) { pl.hidden = false; pl.innerHTML = '<b>↻</b>Não foi possível carregar. Tentar novamente'; } });
  pl.onclick = () => { if (v.error) v.load(); toca(); };
  v.addEventListener('ended', () => { if (!st.isConnected || terminou) return; terminou = true; cap.innerHTML = ''; fim(v); });
  return { v, toca };
}

/* ===== fundo: céu e roda do zodíaco ===== */
function ringSVG() { const G = '♈♉♊♋♌♍♎♏♐♑♒♓'; let s = '<svg viewBox="0 0 200 200" fill="none" stroke="#f2d593">';
  s += '<circle cx="100" cy="100" r="98" stroke-width=".6" opacity=".7"/><circle cx="100" cy="100" r="84" stroke-width=".5" opacity=".6"/><circle cx="100" cy="100" r="73" stroke-width=".4" opacity=".4" stroke-dasharray="1 3"/>';
  for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6, c = Math.cos(a), n = Math.sin(a); s += `<line x1="${100 + c * 84}" y1="${100 + n * 84}" x2="${100 + c * 98}" y2="${100 + n * 98}" stroke-width=".5" opacity=".7"/>`;
    const m = a + Math.PI / 12; s += `<text x="${100 + Math.cos(m) * 91}" y="${100 + Math.sin(m) * 91}" fill="#f2d593" stroke="none" font-size="8" text-anchor="middle" dominant-baseline="central" font-family="Segoe UI Symbol,serif">${G[i]}\uFE0E</text>`; }
  for (let i = 0; i < 72; i++) { const a = i * Math.PI / 36; s += `<line x1="${100 + Math.cos(a) * 84}" y1="${100 + Math.sin(a) * 84}" x2="${100 + Math.cos(a) * (i % 6 ? 86 : 88)}" y2="${100 + Math.sin(a) * (i % 6 ? 86 : 88)}" stroke-width=".4" opacity=".6"/>`; }
  return s + '</svg>'; }
(function ceu() { const cv = $('ceu'), x = cv.getContext('2d'); let W, H, E = [], cad = null;
  const fit = () => { const d = Math.min(2, devicePixelRatio || 1); W = innerWidth; H = innerHeight; cv.width = W * d; cv.height = H * d; x.setTransform(d, 0, 0, d, 0, 0);
    E = Array.from({ length: Math.round(W * H / 5200) }, () => ({ x: Math.random() * W, y: Math.random() * H, r: Math.random() * 1.2 + .2, f: Math.random() * 6, v: .6 + Math.random() * 1.4 })); };
  fit(); addEventListener('resize', fit);
  (function fr(t) { requestAnimationFrame(fr); const s = t / 1000; x.clearRect(0, 0, W, H);
    E.forEach(e => { x.globalAlpha = .25 + .55 * (.5 + .5 * Math.sin(s * e.v + e.f)); x.fillStyle = e.r > 1 ? '#f6e2b0' : '#fff'; x.beginPath(); x.arc(e.x, e.y, e.r, 0, 7); x.fill(); });
    if (!cad && Math.random() < .004) cad = { x: Math.random() * W * .7 + W * .2, y: Math.random() * H * .35, t: 0 };
    if (cad) { cad.t += .02; const L = 90, px = cad.x - cad.t * 260, py = cad.y + cad.t * 120, g = x.createLinearGradient(px, py, px + L, py - L * .46);
      g.addColorStop(0, 'rgba(255,240,200,.9)'); g.addColorStop(1, 'rgba(255,240,200,0)'); x.globalAlpha = Math.max(0, 1 - cad.t); x.strokeStyle = g; x.lineWidth = 1.3;
      x.beginPath(); x.moveTo(px, py); x.lineTo(px + L, py - L * .46); x.stroke(); if (cad.t >= 1) cad = null; }
    x.globalAlpha = 1; })(0); })();
$('roda').innerHTML = ringSVG();
/* filtros de cor dos vídeos: igualam a cor do vídeo que repete com a dos outros dois */
document.body.insertAdjacentHTML('beforeend', '<svg width="0" height="0" style="position:absolute"><filter id="gradeLoop" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="1.02 0 0 0 -.003  0 .99 0 0 -.004  0 0 .97 0 0  0 0 0 1 0"/></filter><filter id="gradeId" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 1 0"/></filter></svg>');

/* ===== telas do quiz ===== */
function autora(b) { const m = el('div', 'capa-mini'); const im = el('img'); im.src = IMG.dona; im.alt = T.geral.nomeDona; m.appendChild(im);
  m.appendChild(el('div', null, `<b>${T.geral.nomeDona}</b><small>${T.geral.credencial}</small>`)); b.appendChild(m); }

function cartas() { run++; ckFim(); $('top').hidden = true; const b = screen(0), L = T.cartas.lista, n = L.length;
  b.classList.add('scr-cartas');
  autora(b);
  b.appendChild(el('h1', 'cartas-tit', T.cartas.titulo));
  b.appendChild(el('p', 'sub cartas-sub', T.cartas.subtitulo));
  b.appendChild(el('div', 'cartas-seta', '\u2193')).setAttribute('aria-hidden', 'true');
  const grid = el('div', 'leque-cartas'); grid.setAttribute('role', 'group');
  const contagem = el('div', 'cartas-contagem', T.cartas.aviso); contagem.setAttribute('aria-live', 'polite');
  const abertura = window.innerWidth < 640 ? 40 : 50, passo = abertura / (n - 1);
  const semAnimacao = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let escolhida = null;
  function revelar(i) {
    if (escolhida != null) return;
    escolhida = i; S.cartaInicial = i;
    const carta = grid.children[i];
    carta.classList.remove('entrando'); carta.style.transition = '';
    carta.classList.add('sel'); carta.setAttribute('aria-pressed', 'true');
    contagem.textContent = tx(T.cartas.revelou, { carta: L[i].nome });
    regrava();
    cartaTimer = setTimeout(() => { regrava(); capa(); }, 2500);
  }
  L.forEach((c, i) => {
    const carta = el('button', 'carta-tarot', `<span class="carta-inner"><span class="carta-face carta-back" aria-hidden="true"></span><span class="carta-face carta-front"><span class="carta-marco"><small>${c.numero}</small><b aria-hidden="true">${c.simbolo}</b><span><strong>${c.nome}</strong><em>${c.frase}</em></span></span></span></span>`);
    carta.style.setProperty('--rot', `${-abertura / 2 + i * passo}deg`);
    carta.type = 'button'; carta.setAttribute('aria-label', `Escolher a carta ${i + 1}`); carta.setAttribute('aria-pressed', 'false');
    carta.onclick = () => revelar(i);
    if (!semAnimacao) {
      carta.classList.add('entrando');
      setTimeout(() => { if (!carta.isConnected || carta.classList.contains('sel')) return;
        carta.style.transition = 'transform .8s cubic-bezier(.34,1.56,.64,1),opacity .5s ease-out';
        carta.classList.remove('entrando');
        setTimeout(() => { if (!carta.classList.contains('sel')) carta.style.transition = ''; }, 800);
      }, 150 + i * 30);
    }
    grid.appendChild(carta);
  });
  b.append(grid, contagem, el('div', 'foot cartas-foot', T.cartas.rodape));
  if (Number.isInteger(S.cartaInicial) && S.cartaInicial >= 0 && S.cartaInicial < n) revelar(S.cartaInicial);
}
/* capa: o 1º toque já é a resposta do coração */
function capa() { run++; ckFim(); const c = S.cartaInicial; S = {}; if (Number.isInteger(c)) S.cartaInicial = c; regrava(); $('top').hidden = true; const b = screen(0);
  autora(b);
  b.appendChild(el('h1', null, T.capa.titulo));
  sub(b, T.capa.subtitulo);
  h(b, T.capa.pergunta);
  opts(b, T.capa.opcoes, id => { S.p1 = id; $('top').hidden = false; apres(); });
  b.appendChild(el('div', 'foot', T.capa.rodape));
  setTimeout(() => (window.requestIdleCallback || setTimeout)(preImgs), 600);
}
async function apres() { const r = run; const b = screen(2); try {
  await say(b, T.apres.conforme[S.p1] || T.apres.conforme.sozinha, r);
  if (r !== run) return;
  const foto = img(b, IMG.donaApresentacao, 'apresentacao');
  foto.alt = 'Celeste em um cenário fictício de programa de televisão';
  if (!visualPrivado()) b.appendChild(el('p', 'media-caption', 'Montagem fictícia gerada por IA. Não representa participação ou endosso do apresentador.'));
  await say(b, comparacaoPrivada() ? T.apres.comparacaoLocal : T.apres.falas, r);
  if (r !== run) return;
  btn(b, T.apres.botao, () => q2()); } catch (e) {} }
function q2() { const b = screen(3); h(b, T.q2.pergunta[S.p1]);
  opts(b, T.q2.opcoes, id => { S.p2 = id; nasc(); }); }
async function nasc() { const r = run; const b = screen(4); try {
  await say(b, T.nasc.conforme[S.p2], r);
  h(b, T.nasc.pergunta);
  const w = el('div', 'sel2 nascimento'); const sd = el('select'); sd.setAttribute('aria-label', T.nasc.dia); sd.required = true; sd.innerHTML = `<option value="">${T.nasc.dia}</option>` + Array.from({ length: 31 }, (_, i) => `<option>${i + 1}</option>`).join('');
  const sm = el('select'); sm.setAttribute('aria-label', T.nasc.mes); sm.required = true; sm.innerHTML = `<option value="">${T.nasc.mes}</option>` + T.meses.map((m, i) => `<option value="${i + 1}">${m}</option>`).join('');
  const sy = el('select'); sy.setAttribute('aria-label', T.nasc.ano); sy.required = true; const anoAtual = new Date().getFullYear(); sy.innerHTML = `<option value="">${T.nasc.ano}</option>` + Array.from({length:anoAtual-1900+1},(_,i)=>`<option>${anoAtual-i}</option>`).join('');
  w.append(sd, sm, sy); b.appendChild(w);
  h(b,T.nasc.cidade);
  let confere = () => {};
  const cidade=BuscadorCidades.montar(b,{valor:S.cidade||'',codigo:S.cidadeIBGE,onChange:()=>confere()});
  sd.value=S.d||'';sm.value=S.m||'';sy.value=S.ano||'';
  const bt=btn(b,T.nasc.botao,()=>{ if(!valido())return; const c=cidade.selecionada(); S.d=+sd.value;S.m=+sm.value;S.ano=+sy.value;S.cidade=c.rotulo;S.cidadeIBGE=c.id;S.astros=Astros.calcular(S.d,S.m,S.ano);S.sg=S.astros.sol.signo;regrava();mapa(); });
  const valido=()=>Astros.dataValida(+sd.value,+sm.value,+sy.value)&&!!cidade.selecionada();
  confere=()=>{const max=sm.value?new Date(+sy.value||2024,+sm.value,0).getDate():31;[...sd.options].forEach((o,i)=>{o.hidden=o.disabled=i>max});if(+sd.value>max)sd.value='';bt.disabled=!valido();};
  sd.onchange=sm.onchange=sy.onchange=confere;confere(); } catch (e) {} }


/* Roda zodiacal decorativa: destaca o signo solar e as longitudes aproximadas dos três astros.
   off = {size, vivo}: desenha fora da tela (pro notebook), já no estado final */
function rodaMapa(cv, iSig, r, off) { const dpr = off ? 1 : Math.min(2, window.devicePixelRatio || 1), W = off ? off.size : cv.clientWidth; cv.width = W * dpr; cv.height = W * dpr; const x = cv.getContext('2d'); x.scale(dpr, dpr);
  const c = W / 2, R = W * .46, SIG = '♈♉♊♋♌♍♎♏♐♑♒♓'.split('').map(s => s + '\uFE0E');
  const ouro = a => `rgba(240,206,140,${a})`; const t0 = performance.now() - (off ? 8000 : 0); const est = Array.from({ length: 70 }, (_, i) => [(i * 97.3) % W, (i * 53.7) % W, i]);
  (function fr(now) { if (r !== run || !(off ? off.vivo() : cv.isConnected)) return; requestAnimationFrame(fr); const s = Math.max(0, (now - t0) / 1000);
    const g = x.createRadialGradient(c, c, 10, c, c, W * .75); g.addColorStop(0, '#2a1745'); g.addColorStop(1, '#0b0714'); x.fillStyle = g; x.fillRect(0, 0, W, W);
    est.forEach(([a, b, i]) => { x.fillStyle = `rgba(255,255,255,${.15 + .25 * Math.sin(s * 1.7 + i)})`; x.fillRect(a, b, 1.4, 1.4); });
    const rot = -s * .08, ab = Math.min(1, s / 1.2); x.save(); x.translate(c, c); x.scale(.85 + .15 * ab, .85 + .15 * ab); x.globalAlpha = ab;
    /* signo dela aceso (aparece aos 4,2 s) */
    const seg = (i, r1, r2, cor) => { const a = rot + i * Math.PI / 6; x.beginPath(); x.arc(0, 0, r2, a, a + Math.PI / 6); x.arc(0, 0, r1, a + Math.PI / 6, a, true); x.closePath(); x.fillStyle = cor; x.fill(); };
    if (s > 4.2) seg(iSig, R - R * .2, R, ouro(.25 + .15 * Math.sin(s * 3)));
    x.lineWidth = 1.4; x.strokeStyle = ouro(.85); [R, R - R * .2, R * .38].forEach(rr => { x.beginPath(); x.arc(0, 0, rr, 0, 7); x.stroke(); });
    x.textAlign = 'center'; x.textBaseline = 'middle';
    for (let i = 0; i < 12; i++) { const a = rot + i * Math.PI / 6; x.lineWidth = 1; x.strokeStyle = ouro(.45); x.beginPath(); x.moveTo(Math.cos(a) * R * .38, Math.sin(a) * R * .38); x.lineTo(Math.cos(a) * R, Math.sin(a) * R); x.stroke();
      const m = a + Math.PI / 12, liga = s > 4.2 && i === iSig; x.fillStyle = liga ? '#fff' : ouro(.95); x.font = `${liga ? 'bold ' : ''}${Math.round(R * .13)}px "Segoe UI Symbol",serif`; if (liga) { x.shadowColor = 'rgba(255,220,150,1)'; x.shadowBlur = 14; }
      x.fillText(SIG[i], Math.cos(m) * (R - R * .1), Math.sin(m) * (R - R * .1)); x.shadowBlur = 0; }
    /* Posições aproximadas calculadas a partir da data completa. */
    if (S.astros) {
      const marcadores=[['☉',S.astros.sol],['☽',S.astros.lua],['♀',S.astros.venus]];
      marcadores.forEach(([simbolo,p],i)=>{if(s<.6+i*.65)return;const a=rot+p.longitude*Math.PI/180, raio=R*(.58+i*.08);x.fillStyle=ouro(.96);x.font=`${Math.round(R*.15)}px "Segoe UI Symbol",serif`;x.fillText(simbolo,Math.cos(a)*raio,Math.sin(a)*raio);});
    }
    x.globalAlpha = ab;
    /* varredura */
    if (s < 4.2 && x.createConicGradient) { const sg = x.createConicGradient(s * 1.3, 0, 0); sg.addColorStop(0, 'rgba(255,230,170,.2)'); sg.addColorStop(.07, 'rgba(255,230,170,0)'); sg.addColorStop(1, 'rgba(255,230,170,0)'); x.fillStyle = sg; x.beginPath(); x.arc(0, 0, R, 0, 7); x.fill(); }
    /* centro: o símbolo dela quando acende */
    if (s > 4.2) { x.globalAlpha = Math.min(1, (s - 4.2) / .6); x.fillStyle = ouro(1); x.font = `bold ${Math.round(R * .26)}px "Segoe UI Symbol",serif`; x.shadowColor = 'rgba(255,210,140,.9)'; x.shadowBlur = 18; x.fillText(SIG[iSig], 0, 2); x.shadowBlur = 0; }
    x.restore(); x.globalAlpha = 1;
  })(t0); }
async function mapa() { if (!Astros.dataValida(S.d,S.m,S.ano)||!S.cidade) return nasc(); S.astros=Astros.calcular(S.d,S.m,S.ano); S.sg=S.astros.sol.signo; regrava(); const r = run; const b = screen(5); try {
  h(b, T.mapa.tituloAbrindo);
  const cv = el('canvas', 'mapa'); b.appendChild(cv);
  rodaMapa(cv, S.sg, r);
  const st = el('div', 'status'); b.appendChild(st);
  const elem = T.elementos[S.sg];
  const label = p => T.signos[p.signo];
  const v = { dia: S.d, mes: T.meses[S.m - 1], ano:S.ano, sol:label(S.astros.sol), lua:label(S.astros.lua), venus:label(S.astros.venus), elemento: elem, regente: T.regentes[S.sg], traco: T.mapa.traco[elem], signo: T.signos[S.sg] };
  for (const t of T.mapa.passos) { if (r !== run) return; st.innerHTML = `<span>${tx(t, v)}</span>`; await sleep(1050); }
  cv.style.transition = 'opacity .6s ease, max-height .6s ease'; cv.style.opacity = 0; await sleep(600); if (r !== run) return; cv.remove();
  b.querySelector('h2').innerHTML = T.mapa.tituloPronto;
  st.replaceWith(el('div', 'sign flip', `<b>${v.signo}</b><small>${tx(T.mapa.linhaDoSigno, v)}</small>`));
  const resumo=el('div','astros-resumo');
  for (const [nome,k] of [['Sol','sol'],['Lua','lua'],['Vênus','venus']]) { const p=S.astros[k]; resumo.appendChild(el('div',null,`<span>${nome}</span><b>${p.transicao?T.signos[p.primeiro]+' / '+T.signos[p.ultimo]:label(p)}</b>`)); }
  b.appendChild(resumo);
  const precisao=el('details','precisao-mapa'); precisao.append(el('summary',null,'Sobre esta leitura'),el('p',null,'Posições aproximadas calculadas pela data de nascimento, às 12h UTC. Sem o horário de nascimento, o signo de um astro pode variar ao longo do dia. A cidade é registrada como parte das respostas; não é usada neste cálculo.')); b.appendChild(precisao);
  await say(b, T.mapa.falas.map(f => tx(f, v)), r);
  h(b, T.mapa.pergunta);
  opts(b, T.mapa.opcoes, id => { S.ac = id; quer(); }); } catch (e) {} }
async function quer() { const r = run; const b = screen(6); try {
  await say(b, [T.quer.conforme[S.ac]], r);
  h(b, T.quer.pergunta);
  opts(b, T.quer.opcoes, id => { S.q = id; abre(); }); } catch (e) {} }
async function abre() { const r = run; const b = screen(7); preDesenho(); try {
  await say(b, [T.abre.conforme[S.q], T.abre.fala], r);
  h(b, T.abre.pergunta);
  opts(b, T.abre.opcoes, id => { S.prev = id; padrao(); }); } catch (e) {} }
async function padrao() { const r = run; const b = screen(8); try {
  await say(b, [T.padrao.conforme[S.prev], T.padrao.fala], r);
  h(b, T.padrao.pergunta);
  sub(b, T.padrao.subtitulo);
  opts(b, T.padrao.opcoes, id => { S.pad = id; olhar(); }); } catch (e) {} }
async function olhar() { const r = run; const b = screen(9); try {
  await say(b, [T.olhar.conforme[S.pad], T.olhar.fala], r);
  h(b, T.olhar.titulo);
  leque(b, IMG.cartasOlhar, [IMG.cartaOlhar1, IMG.cartaOlhar2, IMG.cartaOlhar3], i => virou(i)); } catch (e) {} }
async function virou(i) { const r = run; const b = screen(10); try {
  img(b, [IMG.cartaOlhar1, IMG.cartaOlhar2, IMG.cartaOlhar3][i], 'card');
  await say(b, [T.virou.fala], r);
  if (r !== run) return; btn(b, T.geral.continuar, () => depo()); } catch (e) {} }
async function depo() { const r = run; const b = screen(10); preVsl(); try {
  const revisao = comparacaoPrivada() ? (T.depo.comparacaoLocal[S.pad] || T.depo.comparacaoLocal.dou) : null;
  h(b, revisao?.titulo || T.depo.tituloPorResposta?.[S.pad] || T.depo.titulo);
  const contexto = revisao ? '' : T.depo.contextoPorResposta?.[S.pad];
  if (contexto && !visualPrivado()) b.appendChild(el('p', 'media-caption', contexto));
  const q = el('div', 'quote'); b.appendChild(q);
  for (const [j, l] of (revisao?.conforme || T.depo.conforme[S.pad] || T.depo.conforme.dou).entries()) { if (r !== run) return; q.appendChild(el('p', null, j === 2 ? `<b>${l}</b>` : l)); await sleep(1100); }
  const exemplo = img(b, IMG.prova, 'sm');
  exemplo.alt = 'Casal fictício ilustrando a experiência do retrato';
  if (!revisao && !visualPrivado()) b.appendChild(el('p', 'media-caption legenda-casal', 'Cena ilustrativa criada por IA, não é um depoimento real.'));
  await sleep(700); if (r !== run || !b.isConnected) return;
  await say(b, [revisao?.fala || T.depo.falaPorResposta?.[S.pad] || T.depo.fala], r);
  if (r !== run) return; btn(b, T.depo.botao, () => avisoSom()); } catch (e) {} }

/* ===== o desenho ===== */
/* encaixa o mapa animado dentro da tela do notebook que aparece no vídeo */
function homografia(w, h, p) { const [[x0, y0], [x1, y1], [x2, y2], [x3, y3]] = p; const dx1 = x1 - x2, dx2 = x3 - x2, dy1 = y1 - y2, dy2 = y3 - y2, sx = x0 - x1 + x2 - x3, sy = y0 - y1 + y2 - y3;
  const g = (sx * dy2 - dx2 * sy) / (dx1 * dy2 - dx2 * dy1), hh = (dx1 * sy - sx * dy1) / (dx1 * dy2 - dx2 * dy1);
  const a = x1 - x0 + g * x1, b = x3 - x0 + hh * x3, c = x0, d = y1 - y0 + g * y1, e = y3 - y0 + hh * y3, f = y0;
  return `matrix3d(${a / w},${d / w},0,${g / w},${b / h},${e / h},0,${hh / h},0,0,1,0,${c},${f},0,1)`; }
function telaMapa(st, r, cantos) { const N = M.mapaNoNotebook; if (!N.mostrar) return; const [IW, IH] = N.tamanhoDoVideo;
  const cv = el('canvas', 'telamapa'); const CW = 500, CH = 300; cv.width = CW * 2; cv.height = CH * 2; st.appendChild(cv);
  const pos = () => { if (!cv.isConnected) { removeEventListener('resize', pos); return; } const W = st.clientWidth, H = st.clientHeight, k = Math.max(W / IW, H / IH), l = (W - IW * k) / 2, t = (H - IH * k) * .12;
    cv.style.transform = `translate(${l}px,${t}px) scale(${k}) ${homografia(CW, CH, cantos || N.cantosDaTela)}`; };
  pos(); addEventListener('resize', pos);
  const x = cv.getContext('2d'); x.scale(2, 2); let ult = 0;
  const off = document.createElement('canvas'); rodaMapa(off, S.sg ?? 7, r, { size: 560, vivo: () => cv.isConnected });
  (function fr(now) { if (r !== run || !cv.isConnected) return; requestAnimationFrame(fr); if (now - ult < 33) return; ult = now;
    const g = x.createRadialGradient(CW / 2, CH / 2, 10, CW / 2, CH / 2, 300); g.addColorStop(0, '#1c1236'); g.addColorStop(1, '#0b0714'); x.fillStyle = g; x.fillRect(0, 0, CW, CH);
    const D = 280; x.save(); x.beginPath(); x.arc(CW / 2, CH / 2, D / 2, 0, 7); x.clip(); x.drawImage(off, (CW - D) / 2, (CH - D) / 2, D, D); x.restore();
  })(performance.now()); }
/* daqui em diante o cabeçalho sai e não volta mais */
function avisoSom() { $('top').hidden = true; const b = screen(11); preDesenho();
  b.style.justifyContent = 'center';
  b.appendChild(el('div', 'som', '🔊'));
  h(b, T.avisoSom.titulo); sub(b, T.avisoSom.subtitulo);
  btn(b, T.avisoSom.botao, () => desenho());
}
function desenho() {
  const r = run, b = screen(11);
  h(b, T.desenho.titulo);
  const st = el('div', 'stage full celeste-video');
  st.style.backgroundImage = `url("${IMG.capaDesenho}")`; b.appendChild(st);
  const tr = el('div', 'traces'); T.desenho.etapas.forEach(t => tr.appendChild(el('span', null, t))); b.appendChild(tr);
  const media = videoSincronizado(st, VID.desenhoCompleto, IMG.capaDesenho, LC.desenho, v => {
    const p = Math.min(1, Math.max(0, (v.currentTime - TP.lapisComeca) / (TP.lapisTermina - TP.lapisComeca)));
    [...tr.children].forEach((d, i) => d.classList.toggle('on', p >= (i + 1) / tr.children.length));
  }, async () => {
    if (r !== run || !b.isConnected) return;
    b.style.transition = 'opacity .6s ease'; b.style.opacity = 0;
    await sleep(620); if (r !== run || !b.isConnected) return;
    borrado(); main.firstChild.classList.add('entraLento');
  });
  telaMapa(st, r); media.toca();
}

/* ===== rosto borrado, data e papel ===== */
async function borrado() { const r = run; const b = screen(12); b.classList.add('semorn'); try {
  h(b, T.borrado.titulo);
  img(b, IMG.borrado, 'sm flip');
  await say(b, T.borrado.falas, r);
  h(b, T.borrado.tituloCartas);
  leque(b, IMG.cartasData, [IMG.cartaData1, IMG.cartaData2, IMG.cartaData3], i => data(i)); } catch (e) {} }
function garanteJanela() { if (!JanelaSimbolica.valida(S.janela)) { S.janela = JanelaSimbolica.criar(S.d, S.m, S.cartaData); regrava(); } return S.janela; }
async function data(i) { const r = run; const b = screen(13); try {
  S.cartaData = i; garanteJanela();
  img(b, [IMG.cartaData1, IMG.cartaData2, IMG.cartaData3][i], 'card');
  await say(b, T.data.falas, r);
  btn(b, T.data.botao, () => papel()); } catch (e) {} }
async function papel() { const r = run; const b = screen(13); preVsl(); try {
  h(b, T.papel.tituloAnotando);
  const an = el('div', 'anot', '<span>✏️</span><i></i><i></i><i></i>'); b.appendChild(an);
  await sleep(2600); if (r !== run) return; an.remove();
  b.querySelector('h2').innerHTML = T.papel.tituloPronto;
  const janela = garanteJanela();
  const foto = el('div', 'papel-dinamico');
  img(foto, IMG.papel, 'card');
  const periodo = el('div', 'papel-periodo', '<span>período simbólico:</span><span>' + JanelaSimbolica.curto(janela) + '</span>');
  foto.appendChild(periodo); b.appendChild(foto); await sleep(1600);
  await say(b, T.papel.falas.map(f => tx(f, { periodo: JanelaSimbolica.texto(janela) })), r);
  btn(b, T.papel.botao, () => vsl()); } catch (e) {} }

/* ===== recado em vídeo ===== */
function vsl() {
  const r = run; $('top').hidden = true; const b = screen(14); b.classList.add('semorn');
  h(b, T.vsl.titulo);
  b.appendChild(el('p','media-caption','Prévia de teste com gravação de referência. Os conteúdos disponíveis nesta versão estão identificados no aplicativo.'));
  const st = el('div', 'stage v celeste-video'); st.style.backgroundImage = `url("${IMG.capaRecado}")`; b.appendChild(st);
  const bar = el('div', 'vbar', '<i></i>'); st.appendChild(bar);
  const after = el('div', 'scr'); after.style.padding = '0'; after.style.display = 'none'; b.appendChild(after);
  let aceito = null;
  function abreResto() {
    if (aceito || !b.isConnected) return;
    const tt = b.querySelector('h2'); if (tt) tt.remove();
    after.style.display = 'flex';
    after.appendChild(el('div', 'preco', `<small>${T.vsl.precoAntes}</small><b><sup>R$</sup>${P.principalNaTela}</b><span>${T.vsl.precoDepois}</span>`));
    h(after, T.vsl.pergunta); aceito = btn(after, T.vsl.botao, () => checkout(P.principal));
  }
  const media = videoSincronizado(st, VID.recado[0], IMG.capaRecado, LC.recado, v => {
    if (Number.isFinite(v.duration) && v.duration > 0) bar.firstChild.style.width = (100 * v.currentTime / v.duration) + '%';
    if (v.currentTime >= TP.falaDoPreco) abreResto();
  }, () => {
    if (r !== run || !b.isConnected) return;
    bar.firstChild.style.width = '100%';
    st.appendChild(el('div', 'endcard', `<b>${T.vsl.fimTitulo}</b><ul class="ec">${T.vsl.fimLista.map(l => `<li>${l}</li>`).join('')}</ul><span>${T.vsl.fimFrase}</span><i>👇</i>`));
    abreResto(); if (aceito) aceito.scrollIntoView({ behavior: 'smooth', block: 'center' });
  });
  telaMapa(st, r, M.mapaNoNotebook.cantosDaTelaRecado); media.toca();
}

/* ===== pagamento (de mentira) ===== */
const ICO = { lock: '<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>', clock: '<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 1.5M9 2h6"/>',
  check: '<path d="M20 6 9 17l-5-5"/>', bolt: '<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>', copy: '<rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',
  back: '<path d="M15 18l-6-6 6-6"/>', user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>', store: '<path d="M3 9l1.5-5h15L21 9"/><path d="M4 9v11h16V9"/><path d="M3 9a3 3 0 0 0 6 0 3 3 0 0 0 6 0 3 3 0 0 0 6 0"/>', wallet: '<rect x="3" y="6" width="18" height="14" rx="2"/><path d="M3 10h18M16 15h2"/>' };
const ic = k => `<svg class="ico" viewBox="0 0 24 24" aria-hidden="true">${ICO[k]}</svg>`;
const PIXSVG = '<svg class="pix" viewBox="0 0 512 512" fill="currentColor" aria-hidden="true"><path d="M242.4 292.5c5.4-5.4 14.7-5.4 20.1 0l77 77c14.2 14.2 33.1 22 53.1 22h15.1l-97.1 97.1c-30.3 29.5-79.5 29.5-109.8 0l-97.5-97.4h9.3c20 0 38.9-7.8 53.1-22l76.7-76.7zm20.1-73.6c-6.4 5.5-14.6 5.6-20.1 0l-76.7-76.7c-14.2-15.1-33.1-22-53.1-22h-9.3l97.4-97.44c30.4-30.346 79.6-30.346 109.9 0l97.2 97.14h-15.2c-20 0-38.9 7.8-53.1 22l-77 77zm-149.9-76.2c13.8 0 26.5 5.6 37.1 15.4l76.7 76.7c7.2 6.3 16.6 10.8 26.1 10.8 9.6 0 19-4.5 26.2-10.8l77-77c9.8-9.7 23.3-15.3 37.1-15.3h37.7l58.3 58.3c30.3 30.3 30.3 79.5 0 109.8l-58.3 58.3h-37.7c-13.8 0-27.3-5.6-37.1-15.4l-77-77c-13.9-13.9-38.2-13.9-52.1.1l-76.7 76.6c-10.6 10.7-23.3 15.4-37.1 15.4H80.78l-58.02-58c-30.346-30.3-30.346-79.5 0-109.8l58.02-58.1h31.8z"/></svg>';
const pad2 = n => String(n).padStart(2, '0');
let ckT = null, noCheckout = false;
function ckFim() { clearInterval(ckT); ckT = null; noCheckout = false; document.body.classList.remove('claro', 'spm', 'ckesc'); }
/* 1º "voltar" do celular no pagamento abre a tela de saída */
addEventListener('popstate', () => { if (!noCheckout || S.saidaVista || S.ped) return; ckFim(); saida(); });
function campo(b, { label, ph, mode, max, auto, err, help }) { const f = el('div', 'mp-f', `<label>${label}</label><div class="in"><input aria-label="${label}" placeholder="${ph}" ${mode ? `inputmode="${mode}"` : ''} maxlength="${max}" autocomplete="${auto}" enterkeyhint="next"><span class="ok">${ic('check')}</span></div><span class="err">${err}</span>${help ? `<span class="help">${help}</span>` : ''}`);
  b.appendChild(f); return f; }
const nomeOk = v => v.trim().split(/\s+/).filter(p=>p.length>1).length >= 2;
const soDigitos = v => v.replace(/\D/g, '').replace(/^55(?=\d{10,11}$)/, '');
const telOk = v => /^[1-9][0-9]9?[0-9]{8}$/.test(soDigitos(v));
const primeiro = n => { const p = (n || '').trim().split(/\s+/)[0] || ''; return p.charAt(0).toUpperCase() + p.slice(1).toLowerCase(); };
function spBar(b, v, label, cb) { const f = el('div', 'sp-bar', `<div class="sp-tot"><small>${T.checkout.total}</small><b>${R$(v)}</b></div>`); const bt = el('button', 'sp-go', label); bt.onclick = cb; f.appendChild(bt); b.appendChild(f); return bt; }
function spHead(b, t, voltar) { const hd = el('div', 'sp-hd', `<button class="sp-back" aria-label="Voltar">${ic('back')}</button><b>${t}</b>`); hd.querySelector('button').onclick = voltar; b.appendChild(hd); }

function checkout(v) { const C = T.checkout; $('top').hidden = true; S.preco = v; noCheckout = (v === P.principal);
  if (noCheckout && !S.saidaVista && !S.ped && !(history.state && history.state.pagamento)) history.pushState({ pagamento: 1 }, '');
  document.body.classList.add('claro', 'spm', 'ckesc'); const b = screen(14); b.classList.add('sp');
  b.appendChild(el('p','teste-aviso','Ambiente de teste · nenhum valor será cobrado. Use dados fictícios.'));
  spHead(b, C.topo, () => { ckFim(); if (S.preco === P.principal && !S.saidaVista) saida(); else guardado(); });
  const tm = el('div', 'sp-tm', `${ic('clock')}<span class="tx">${C.reservado}</span><span class="cron"><b class="m"></b>:<b class="s"></b></span>`); b.appendChild(tm);
  if (!S.ckIni) S.ckIni = Date.now();
  const tk = () => { const r = Math.max(0, P.minutosReserva * 60 - Math.floor((Date.now() - S.ckIni) / 1000)); tm.querySelector('.m').textContent = pad2(Math.floor(r / 60)); tm.querySelector('.s').textContent = pad2(r % 60);
    if (r === 0) { tm.classList.add('fim'); tm.querySelector('.tx').textContent = C.ultimaChance; tm.querySelector('.cron').style.display = 'none'; } };
  clearInterval(ckT); tk(); ckT = setInterval(tk, 1000);
  const nomeSigno = S.sg != null ? T.signos[S.sg] : '';
  b.appendChild(el('div', 'ck-edna', `<div class="ck-fala"><img src="${IMG.dona}" alt="${T.geral.primeiroNome}"><p>${C.fala}</p></div>
    <div class="ck-ret"><img src="${IMG.borrado}" alt=""><span>${C.embaixoDaFoto}${nomeSigno ? tx(C.embaixoDaFotoSigno, { signo: nomeSigno }) : ''}</span></div>`));
  b.appendChild(el('div', 'sp-chega', `${ic('bolt')}<span>${C.entrega}</span>`));
  /* dados de quem compra */
  const dd = el('div', 'sp-box sp-lin'); dd.appendChild(el('div', 'sp-tit', `${ic('user')}${C.tituloDados}`)); b.appendChild(dd);
  const fn = campo(dd, { label: C.nome, ph: C.nomeExemplo, auto: 'name', max: 80, err: C.nomeErro });
  const nome = fn.querySelector('input'); nome.autocapitalize = 'words'; if (S.nome) nome.value = S.nome;
  const ft = campo(dd, { label: C.whats, ph: C.whatsExemplo, mode: 'tel', auto: 'tel-national', max: 16, err: C.whatsErro, help: ic('lock') + C.whatsAjuda });
  const tel = ft.querySelector('input'); tel.type = 'tel'; tel.enterKeyHint = 'done'; if (S.tel) tel.value = S.tel;
  tel.oninput = () => { const d = soDigitos(tel.value).slice(0, 11);
    tel.value = d.length > 6 ? `(${d.slice(0, 2)}) ${d.slice(2, d.length - 4)}-${d.slice(-4)}` : d.length > 2 ? `(${d.slice(0, 2)}) ${d.slice(2)}` : d;
    ft.classList.remove('erro'); ft.classList.toggle('valido', telOk(tel.value)); S.tel = tel.value; };
  tel.onblur = () => { if (tel.value && !telOk(tel.value)) ft.classList.add('erro'); };
  tel.onkeydown = e => { if (e.key === 'Enter' && !e.isComposing) { e.preventDefault(); tel.blur(); } };
  if (tel.value) tel.oninput();
  nome.oninput = () => { fn.classList.remove('erro'); fn.classList.toggle('valido', nomeOk(nome.value)); S.nome = nome.value; };
  nome.onblur = () => { if (nome.value && !nomeOk(nome.value)) fn.classList.add('erro'); };
  nome.onkeydown = e => { if (e.key === 'Enter' && !e.isComposing) { e.preventDefault(); tel.focus(); } };
  if (nome.value) nome.oninput();
  /* produto */
  b.appendChild(el('div', 'sp-box', `<div class="sp-loja">${ic('store')}<b>${C.loja}</b><span>${C.lojaPor}</span></div>
    <div class="sp-it"><div class="th"><img src="${IMG.borrado}" alt=""></div><div class="tx"><b>${C.item}</b>
      <small>${nomeSigno ? tx(C.itemSigno, { signo: nomeSigno }) : C.itemSemSigno}</small><div class="pq"><span>${v < P.principal ? `<s>${R$(P.principal)}</s> ` : ''}<b class="pv">${R$(v)}</b></span><em>x1</em></div></div></div>
    <div class="sp-sub"><span>${C.totalItem}</span><b>${R$(v)}</b></div>`));
  b.appendChild(el('div', 'sp-box', `<div class="sp-tit">${ic('wallet')}${C.metodo}</div>
    <div class="sp-chips"><span class="chip on"><span class="pxi">${PIXSVG}</span>Pix<i>${ic('check')}</i></span></div>
    <div class="sp-row"><span>${C.aprovacao}</span><span class="dir gr2">${C.aprovacaoValor}</span></div>`));
  b.appendChild(el('div', 'sp-leg', C.termos));
  const falta = (f, inp) => { f.classList.add('erro'); inp.focus(); f.scrollIntoView({ behavior: 'smooth', block: 'center' }); };
  const bt = spBar(b, v, C.botao, () => { if (!nomeOk(nome.value)) return falta(fn, nome); if (!telOk(tel.value)) return falta(ft, tel);
    S.nome = nome.value.trim(); S.tel = tel.value; geraPixDeMentira(v, bt); }); }
/* Pagamento simulado: servidor local ou fallback para arquivo. Não gera Pix real. */
async function geraPixDeMentira(v, bt) {
  const r=run, D=window.PAGAMENTO_DEMO;
  if(!D?.ativo) {
    if(S.ped&&S.pixValor===v)return pix();
    S.ped=null;S.pixAte=null;bt.disabled=true;bt.innerHTML=`<span class="spin2"></span>${T.checkout.gerando}`;
    setTimeout(()=>{if(r!==run||!bt.isConnected)return;S.ped='TESTE'+Date.now().toString().slice(-6);S.pixValor=v;S.pixAte=Date.now()+P.minutosPix*60e3;pix();},1200);return;
  }
  const antes=bt.innerHTML;bt.disabled=true;bt.innerHTML=T.checkout.gerando;
  try{
    const o=await D.order(v===P.saida?'downsell':'principal');
    if(r!==run||!bt.isConnected)return;
    S.ped=o.id;S.pixValor=S.preco=o.valor/100;S.pixAte=o.expira;
    if(o.status==='paid')return pago();
    pix();
  }catch(e){bt.disabled=false;bt.innerHTML=antes;toast(e.message,3500);}
}
function pix() { const X = T.pix; if (!S.ped || !S.pixAte || !(S.preco > 0)) return checkout(P.principal);
  const b = screen(14); b.classList.add('sp'); b.appendChild(el('p','teste-aviso','Pix simulado · não envie dinheiro.')); document.body.classList.add('claro', 'spm', 'ckesc'); const v = S.preco;
  spHead(b, X.topo, () => checkout(v));
  const hora = new Date(S.pixAte).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
  const top = el('div', 'sp-box sp-pz', `<small>${X.pagueEm}</small><div class="cron"><b class="m"></b>:<b class="s"></b></div><small>${tx(X.prazo, { hora })}</small>`); b.appendChild(top);
  const tk = () => { const s = Math.max(0, Math.floor((S.pixAte - Date.now()) / 1000));
    if (s === 0) { top.classList.add('fim'); top.innerHTML = `<b class="ult">${X.ultima}</b><small>${X.ultimaFrase}</small>`; clearInterval(ckT); return; }
    top.querySelector('.m').textContent = pad2(Math.floor(s / 60)); top.querySelector('.s').textContent = pad2(s % 60); };
  clearInterval(ckT); ckT = setInterval(tk, 1000); tk();
  const px = el('div', 'sp-box sp-px', `<div class="sp-tit"><span class="pxi">${PIXSVG}</span>Pix</div>
    <div class="sp-row"><span>${X.valor}</span><b class="val">${R$(v)}</b></div>
    <div class="sp-cod"><span>${X.codigo}</span></div>
    <div class="sp-qr qr-mentira">${X.qr}</div>`); b.appendChild(px);
  const cp = el('button', 'sp-copy', `${ic('copy')}${X.copiar}`); px.appendChild(cp);
  cp.onclick = async () => { try { if (!navigator.clipboard || !navigator.clipboard.writeText) throw Error(); await navigator.clipboard.writeText(X.codigo); cp.innerHTML = `${ic('check')}${X.copiado}`; cp.classList.add('ok'); setTimeout(() => { cp.innerHTML = `${ic('copy')}${X.copiar}`; cp.classList.remove('ok'); }, 3000); } catch(_) { toast('Código de demonstração: '+X.codigo, 3500); } };
  const PXP = PIXSVG.replace('class="pix"', ''), [p1, p2, p3, p4] = X.passos;
  b.appendChild(el('div', 'sp-box', `<div class="sp-tit" style="justify-content:center">${X.comoPagar}</div>
    <p class="sp-hint">${X.comoPagarFrase}</p>
    <ol class="gsteps">
      <li><div class="gp"><div class="mg"><i></i><i></i><i></i><i class="on">${PXP}<span>Pix</span></i><i></i><i></i></div></div><p><b>1</b>${p1}</p></li>
      <li><div class="gp"><div class="ml"><i></i><i class="on">Copia e Cola</i><i></i></div></div><p><b>2</b>${p2}</p></li>
      <li><div class="gp"><div class="mc"><i class="fld">0002012658…</i><i class="on">Colar</i></div></div><p><b>3</b>${p3}</p></li>
      <li><div class="gp"><div class="mc"><i class="val">${R$(v)}</i><i class="on">Pagar</i></div></div><p><b>4</b>${p4}</p></li>
    </ol>
    <div class="sp-agu"><i></i>${X.aguardando}</div>`));
  spBar(b, v, X.botao, async () => {
    const D=window.PAGAMENTO_DEMO;
    if(D?.ativo){try{const o=await D.confirm(S.ped);if(o.status!=='paid')throw Error('Pagamento não confirmado.');}catch(e){toast(e.message,3500);return;}}
    pago();
  }); }

/* ===== quem tenta sair ===== */
async function saida() { S.saidaVista = 1; const r = run, X = T.saida; $('top').hidden = true; const b = screen(14); try {
  b.appendChild(el('div', 'rc-ed', `<img src="${IMG.dona}" alt="${T.geral.primeiroNome}"><span><b>${T.geral.primeiroNome}</b>${X.esperando}</span>`));
  h(b, X.titulo);
  await say(b, X.falas, r);
  if (r !== run) return;
  const [di, dc] = P.saida.toFixed(2).split('.');
  const manda = tx(X.mandaValor, { preco: R$(P.saida) });
  b.appendChild(el('div', 'rc-of', `<span class="tg">${X.etiqueta}</span>
    <div class="pr"><s>${R$(P.principal)}</s><b><sup>R$</sup>${di}<small>,${dc}</small></b></div>
    <p>${manda} ${X.completo}</p>
    <ul>${X.lista.map(l => `<li>${l}</li>`).join('')}</ul>`));
  btn(b, tx(X.botao, { preco: R$(P.saida) }), () => checkout(P.saida));
  const n = el('button', 'pular', X.recusar); n.onclick = () => guardado(); b.appendChild(n); } catch (e) {} }
async function guardado() { const r = run, X = T.guardado; $('top').hidden = true; const b = screen(14); try {
  b.appendChild(el('div', 'rc-gd', `<div class="im"><img src="${IMG.borrado}" alt=""><span>${ic('lock')}</span></div>`));
  h(b, X.titulo);
  await say(b, X.falas, r);
  if (r !== run) return;
  b.appendChild(el('div', 'rc-lista', X.lista.map(l => `<div><i>✦</i><span>${l}</span></div>`).join('')));
  const v = P.principal; /* referência: após recusar a oferta de saída, o retorno é ao preço normal */ btn(b, tx(X.botao, { preco: R$(v) }), () => checkout(v)); } catch (e) {} }

/* ===== pagamento aprovado ===== */
async function pago() { if (!S.ped) return checkout(P.principal);
  const D=window.PAGAMENTO_DEMO;if(D?.ativo){try{const a=await D.session();if(!a.principal||a.principal.id!==S.ped)throw Error('Pedido ainda não confirmado.');}catch(e){toast(e.message,3500);return checkout(P.principal);}}
  garanteJanela(); const X = T.pago; ckFim(); run++; const r = run; $('top').hidden = true; const b = screen(TOTAL);
  b.appendChild(el('div', 'pg-ok', ic('check')));
  h(b, tx(X.titulo, { nome: seguro(primeiro(S.nome)) || X.semNome }));
  b.appendChild(el('div', 'foot', tx(X.pedido, { pedido: S.ped, preco: R$(S.preco || P.principal) })));
  img(b, IMG.borrado, 'sm');
  try { await say(b, X.falas, r); } catch (e) { return; }
  if (r !== run) return;
  btn(b, X.botao, () => { regrava(); if (P.linkEntrega) location.href = P.linkEntrega; else toast(X.avisoSemLink, 3500); });
  b.appendChild(el('div', 'foot', X.rodape)); }

/* ===== carrega antes para não travar ===== */
function preImgs() { if (preImgs.ok) return; preImgs.ok = 1; const lista = Object.values(IMG); let k = 0;
  const prox = () => { if (k >= lista.length) return; const im = new Image(); im.decoding = 'async'; im.onload = im.onerror = prox; im.src = lista[k++]; }; prox(); prox(); }
const jaPre = {};
function preVid(us) { if (location.protocol === 'file:') return; us.forEach(u => { if (jaPre[u]) return; jaPre[u] = 1; fetch(u, { priority: 'low' }).catch(() => {}); }); }
function preDesenho() { preVid([VID.desenhoCompleto]); }
function preVsl() { preVid(VID.recado); }

/* ===== volta de onde parou (salvo só neste navegador, vale 7 dias) =====
   Toda tela grava {tela, args, S}. Para recomeçar do zero, abra a página com ?recomecar no fim do endereço. */
const RET = 'nossa-progresso', RET_DIAS = 7;
const TELAS = ['cartas', 'capa', 'apres', 'q2', 'nasc', 'mapa', 'quer', 'abre', 'padrao', 'olhar', 'virou', 'depo', 'avisoSom', 'desenho', 'borrado', 'data', 'papel', 'vsl', 'saida', 'guardado', 'checkout', 'pix', 'pago'];
const COM_TOPO = ['apres', 'q2', 'nasc', 'mapa', 'quer', 'abre', 'padrao', 'olhar', 'virou', 'depo'];
TELAS.forEach(n => { const f = window[n]; window[n] = function (...a) { try { localStorage.setItem(RET, JSON.stringify({ tela: n, args: a, S, quando: Date.now() })); } catch (e) {} return f.apply(this, a); }; });
/* o S muda dentro da tela (nome, prazo do Pix): regrava a cada 2 s e ao sair da página */
function regrava() { try { const g = JSON.parse(localStorage.getItem(RET)); if (g) { g.S = S; localStorage.setItem(RET, JSON.stringify(g)); } } catch (e) {} }
function retoma() { let g; try { g = JSON.parse(localStorage.getItem(RET)); } catch (e) {} if (!g || !TELAS.includes(g.tela) || Date.now() - g.quando > RET_DIAS * 864e5) return false;
  const t = g.tela === 'desenho' ? 'avisoSom' : g.tela;   /* a voz não toca sozinha depois de recarregar: volta no "aumenta o volume" */
  run++; S = g.S || {}; $('top').hidden = !COM_TOPO.includes(t);
  window[t](...(g.args || [])); return true; }

/* ===== começo ===== */
document.title = T.geral.tituloDaAba;
$('avTop').src = IMG.dona; $('nomeTop').textContent = T.geral.nomeDona; $('prodTop').textContent = T.geral.produto;
document.documentElement.style.setProperty('--emblema-carta', `url("${new URL(IMG.emblemaCarta, location.href).href}")`);
if (new URLSearchParams(location.search).has('recomecar')) { try { localStorage.removeItem(RET); localStorage.removeItem('nossa-app'); sessionStorage.removeItem('app-janelas'); } catch (e) {} history.replaceState(null, '', location.pathname); }
setInterval(regrava, 2000); addEventListener('pagehide', regrava); document.addEventListener('visibilitychange', regrava);
if (!retoma()) cartas();
