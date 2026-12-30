/* Simulador de pagamentos. Nenhuma chamada a provedor financeiro. */
(function(){
 const remoto=location.protocol==='https:';
 const local=location.protocol==='http:'&&['127.0.0.1','localhost'].includes(location.hostname);
 if(!remoto&&!local){window.PAGAMENTO_DEMO={ativo:false};return;}
 async function call(action,method='GET',body){
   const path=remoto?'/api/demo?action='+action:'/api/demo/'+(action==='confirm'?'order/'+encodeURIComponent(body.id)+'/confirm':action);
   const r=await fetch(path,{method,credentials:'same-origin',headers:method==='POST'?{'Content-Type':'application/json'}:{},body:method==='POST'?JSON.stringify(!remoto&&action==='confirm'?{}:body||{}):undefined,cache:'no-store'});
   let j;try{j=await r.json();}catch{throw Error('Servidor de teste desatualizado.');}
   if(!r.ok||j.erro)throw Error(j.erro||'Falha no servidor de teste.');
   return j;
 }
 const ready=new URLSearchParams(location.search).has('recomecar')?call('reset','POST'):call('session');
 ready.catch(()=>{});
 window.PAGAMENTO_DEMO={ativo:true,ready,session:async()=>{await ready;return call('session');},
  order:async sku=>{await ready;return call('order','POST',{sku});},
  confirm:async id=>{await ready;return call('confirm','POST',{id});}};
})();
