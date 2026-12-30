import { createHash, randomBytes } from 'node:crypto';
const COOKIE='celeste_db_demo';
const random=()=>randomBytes(32).toString('hex');
const hash=t=>createHash('sha256').update(t).digest('hex');
const tokenFormat=t=>typeof t==='string' && /^[a-f0-9]{64}$/.test(t);
const getToken=req=>req.headers.get('cookie')?.split(';').map(s=>s.trim()).find(s=>s.startsWith(COOKIE+'='))?.slice(COOKIE.length+1);
const methods={session:'GET',catalog:'GET',order:'POST',confirm:'POST',reset:'POST'};
const respond=(status,body,token)=>Response.json(body,{status,headers:{
  'Cache-Control':'no-store','X-Content-Type-Options':'nosniff',
  ...(token?{'Set-Cookie':COOKIE+'='+token+'; Path=/; Secure; HttpOnly; SameSite=Strict; Max-Age=604800'}:{})
}});
async function rpc(args,env,fetcher) {
  const key=env.SUPABASE_DEMO_SECRET;
  if(!key || !key.startsWith('sb_secret_')) throw Error('missing server config');
  const r=await fetcher('https://wrcqsfqjgzuulfodipst.supabase.co/rest/v1/rpc/celeste_demo_dispatch',{
    method:'POST',headers:{apikey:key,'Content-Type':'application/json'},body:JSON.stringify(args),signal:AbortSignal.timeout(8000),redirect:'error'
  });
  if(!r.ok) throw Error('rpc failed');
  const j=await r.json();
  if(![200,201,400,403,404,409,429].includes(j?.status)||!j.body||typeof j.body!=='object')throw Error('rpc invalid');
  return j;
}
export function handler(env=process.env,fetcher=fetch){
 return async function request(req) {
  const u=new URL(req.url),action=u.searchParams.get('action');
  if(!Object.hasOwn(methods,action))return respond(404,{erro:'Rota inexistente.'});
  if(req.method!==methods[action])return respond(405,{erro:'Método não permitido.'});
  if(u.protocol!=='https:'||u.username||u.password)return respond(403,{erro:'Conexão inválida.'});
  let target=null;
  if(req.method==='POST'){
    if(req.headers.get('origin')!==u.origin)return respond(403,{erro:'Origem inválida.'});
    if(!/^application\/json(?:;|$)/i.test(req.headers.get('content-type')||''))return respond(415,{erro:'Use JSON.'});
    let body;
    try {
      const reader=req.body?.getReader();const parts=[];let n=0;
      if(reader)while(true){const {value,done}=await reader.read();if(done)break;n+=value.byteLength;if(n>4096){await reader.cancel();return respond(413,{erro:'Requisição excessiva.'});}parts.push(value);}
      body=JSON.parse(Buffer.concat(parts).toString('utf8')||'{}');
      if(!body||Array.isArray(body)||typeof body!=='object')throw Error();
    } catch{return respond(400,{erro:'JSON inválido.'});}
    const field=action==='order'?'sku':action==='confirm'?'id':null;
    if(field){target=body[field];if(Object.keys(body).length!==1||typeof target!=='string'||target.length>64)return respond(400,{erro:'Dados inválidos.'});}
    else if(Object.keys(body).length)return respond(400,{erro:'Dados inválidos.'});
  }
  let token=getToken(req);
  const hadToken=tokenFormat(token);
  if(!hadToken&&['order','confirm'].includes(action))return respond(409,{erro:'Recomece o teste.'});
  if(!hadToken)token=random();
  const next=action==='reset'?random():null;
  try{
    let j=await rpc({p_hash:hash(token),p_action:action,p_target:target,p_reset_hash:next?hash(next):null},env,fetcher);
    if(j.body.code==='session_expired'&&['session','catalog'].includes(action)){
      token=random();j=await rpc({p_hash:hash(token),p_action:action,p_target:null,p_reset_hash:null},env,fetcher);
    }
    return respond(j.status,j.body,j.status<300?(next||token):null);
  }catch{return respond(503,{erro:'Banco de teste indisponível. Tente novamente.'});}
 };
}
export default { fetch: handler() };
