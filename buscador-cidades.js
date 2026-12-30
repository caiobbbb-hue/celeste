/* Autocompletar offline: todos os municípios cadastrados pelo IBGE. */
(function () {
  const normaliza = valor => String(valor || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
  const base = (window.MUNICIPIOS_IBGE || []).map(([id, nome, uf, estado]) => ({
    id, nome, uf, estado, rotulo: nome + ' - ' + uf, n: normaliza(nome), u: normaliza(uf), e: normaliza(estado)
  }));
  const estados = [...new Map(base.map(c=>[c.u,{uf:c.u,nome:c.e}])).values()].sort((a,b)=>b.nome.length-a.nome.length);
  function busca(consulta, limite = 12) {
    const q = normaliza(consulta); if (q.length < 2) return [];
    let nome = q, estado = null;
    // Sufixo "UF" ou nome completo do estado, sem mostrar outros municípios só por terem a mesma UF.
    for (const e of estados) {
      if(q.endsWith(' '+e.uf)){nome=q.slice(0,-(e.uf.length+1));estado=e.uf;break;}
      if(q.endsWith(' '+e.nome)){nome=q.slice(0,-(e.nome.length+1));estado=e.uf;break;}
    }
    const termos = nome.split(' ');
    return base.map(c => {
      if(estado && c.u!==estado)return null;
      if (!termos.every(t => c.n.split(' ').some(w => w.startsWith(t))) && !c.n.includes(nome)) return null;
      const pontuacao = c.n === nome ? 0 : c.n.startsWith(nome) ? 1 : c.n.includes(nome) ? 2 : 3;
      return { c, pontuacao };
    }).filter(Boolean).sort((a,b) => a.pontuacao - b.pontuacao || a.c.nome.localeCompare(b.c.nome,'pt-BR') || a.c.uf.localeCompare(b.c.uf)).slice(0,limite).map(x=>x.c);
  }
  function montar(container, { valor = '', codigo = null, onChange = () => {} } = {}) {
    const input = document.createElement('input'); input.className = 'cidade-nasc'; input.type = 'text';
    input.id = 'cidade-nasc'; input.autocomplete = 'off'; input.placeholder = 'Digite tua cidade'; input.maxLength = 100;
    input.required = true; input.setAttribute('role','combobox'); input.setAttribute('aria-autocomplete','list');
    input.setAttribute('aria-controls','cidade-lista'); input.setAttribute('aria-expanded','false'); input.setAttribute('aria-label','Cidade de nascimento');
    const wrap = document.createElement('div'); wrap.className='cidade-busca';
    const lista = document.createElement('div'); lista.id='cidade-lista'; lista.className='cidade-lista'; lista.setAttribute('role','listbox'); lista.hidden=true;
    const status = document.createElement('div'); status.className='cidade-status'; status.setAttribute('aria-live','polite');
    const escolhaInicial = base.find(c=> c.id === Number(codigo) || (valor && normaliza(c.rotulo)===normaliza(valor)));
    let escolhido = escolhaInicial || null, encontrados = [], ativo = -1;
    input.value = escolhido ? escolhido.rotulo : valor;
    function fecha(){lista.hidden=true; input.setAttribute('aria-expanded','false'); input.removeAttribute('aria-activedescendant'); ativo=-1;}
    function seleciona(c){escolhido=c;input.value=c.rotulo;fecha();status.textContent='';onChange(); }
    function marca(i){ativo=i; [...lista.children].forEach((b,j)=>{b.classList.toggle('ativo',i===j);b.setAttribute('aria-selected',String(i===j));}); if(i>=0){input.setAttribute('aria-activedescendant','cidade-opcao-'+i);lista.children[i].scrollIntoView({block:'nearest'});} }
    function render(){
      encontrados=busca(input.value);lista.replaceChildren();ativo=-1;input.removeAttribute('aria-activedescendant');
      if(escolhido){fecha();status.textContent='';return;}
      if(normaliza(input.value).length<2){fecha();status.textContent='Digite pelo menos 2 letras.';return;}
      if(!encontrados.length){fecha();status.textContent='Nenhum município encontrado. Confira o nome ou a UF.';return;}
      status.textContent='Selecione tua cidade na lista.';
      encontrados.forEach((c,i)=>{const opt=document.createElement('button');opt.type='button';opt.className='cidade-opcao';opt.id='cidade-opcao-'+i;opt.tabIndex=-1;opt.setAttribute('role','option');opt.setAttribute('aria-selected','false');opt.textContent=c.rotulo;opt.addEventListener('pointerdown',e=>e.preventDefault());opt.addEventListener('click',()=>{seleciona(c);input.focus();});lista.appendChild(opt);});
      lista.hidden=false;input.setAttribute('aria-expanded','true');
    }
    input.addEventListener('input',()=>{escolhido=null;render();onChange();});
    input.addEventListener('focus',()=>{if(!escolhido)render();});
    input.addEventListener('blur',()=>{setTimeout(()=>{if(!wrap.contains(document.activeElement))fecha();},100);});
    input.addEventListener('keydown',e=>{
      if(e.key==='Escape'){fecha();return;}
      if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();if(lista.hidden)render();if(encontrados.length&&!lista.hidden){marca(ativo<0?(e.key==='ArrowDown'?0:encontrados.length-1):(ativo+(e.key==='ArrowDown'?1:-1)+encontrados.length)%encontrados.length);}return;}
      if(e.key==='Enter'&&!lista.hidden&&ativo>=0){e.preventDefault();seleciona(encontrados[ativo]);}
    });
    wrap.append(input,lista,status);container.appendChild(wrap);
    return {input, selecionada:()=>escolhido};
  }
  window.BuscadorCidades={busca,montar};
})();
