/* Longitudes eclípticas geocêntricas aproximadas, zodíaco tropical.
   Implementação própria de elementos orbitais e correções lunares de Paul Schlyter:
   https://www.stjarnhimlen.se/comp/ppcomp.html
   Sem hora de nascimento, utiliza 12:00 UTC convencionalmente.
   Não calcula casas ou ascendente; cidade é somente dado declarado pela cliente. */
(function (g) {
  const DEG = Math.PI / 180, DAY = 86400000;
  const normal = a => (a % 360 + 360) % 360;
  const sin = a => Math.sin(a * DEG), cos = a => Math.cos(a * DEG);
  const angle = (y, x) => normal(Math.atan2(y, x) / DEG);
  const signo = a => Math.floor(normal(a) / 30);
  function orbital(N,i,w,a,e,M) {
    M = normal(M) * DEG;
    let E = M;
    for (let k = 0; k < 8; k++) E -= (E - e * Math.sin(E) - M) / (1 - e * Math.cos(E));
    const xp = a * (Math.cos(E) - e), yp = a * Math.sqrt(1-e*e) * Math.sin(E);
    const r = Math.hypot(xp, yp), v = angle(yp, xp), u = v + w;
    return {x:r*(cos(N)*cos(u)-sin(N)*sin(u)*cos(i)),y:r*(sin(N)*cos(u)+cos(N)*sin(u)*cos(i))};
  }
  function pos(timestamp) {
    const d = (timestamp - Date.UTC(1999,11,31)) / DAY;
    const ws=282.9404+4.70935e-5*d, Ms=normal(356.0470+0.9856002585*d);
    const s=orbital(0,0,ws,1,0.016709-1.151e-9*d,Ms);
    const Nm=normal(125.1228-0.0529538083*d), wm=normal(318.0634+0.1643573223*d), Mm=normal(115.3654+13.0649929509*d);
    const m=orbital(Nm,5.1454,wm,60.2666,0.0549,Mm);
    const Lm=Mm+wm+Nm, D=Lm-Ms-ws, F=Lm-Nm;
    const perturb=-1.274*sin(Mm-2*D)+0.658*sin(2*D)-0.186*sin(Ms)-0.059*sin(2*Mm-2*D)-0.057*sin(Mm-2*D+Ms)+0.053*sin(Mm+2*D)+0.046*sin(2*D-Ms)+0.041*sin(Mm-Ms)-0.035*sin(D)-0.031*sin(Mm+Ms)-0.015*sin(2*F-2*D)+0.011*sin(Mm-4*D);
    const v=orbital(76.6799+2.46590e-5*d,3.3946+2.75e-8*d,54.8910+1.38374e-5*d,0.723330,0.006773-1.302e-9*d,48.0052+1.6021302244*d);
    return { sol:angle(s.y,s.x), lua:normal(angle(m.y,m.x)+perturb), venus:angle(v.y+s.y,v.x+s.x) };
  }
  function dataValida(d,m,y, agora = new Date()) {
    if (![d,m,y].every(Number.isInteger) || y<1900 || m<1 || m>12 || d<1 || d>31) return false;
    const t=new Date(y,m-1,d);
    return t.getFullYear()===y && t.getMonth()===m-1 && t.getDate()===d && t<=agora;
  }
  function calcular(d,m,y) {
    if (!dataValida(d,m,y)) throw new RangeError('Data de nascimento inválida');
    const inicio=Date.UTC(y,m-1,d), a=pos(inicio), b=pos(inicio+DAY-1), p=pos(inicio+DAY/2);
    return Object.fromEntries(Object.keys(p).map(k=>[k,{longitude:p[k],signo:signo(p[k]),primeiro:signo(a[k]),ultimo:signo(b[k]),transicao:signo(a[k])!==signo(b[k])}]));
  }
  g.Astros={calcular,dataValida,pos};
})(typeof window === 'undefined' ? globalThis : window);
