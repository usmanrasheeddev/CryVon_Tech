const EXPECTED_HASH = "abc44bea1ac99c27bb46f64360dae028d539f0dc4dfd5699645f17277a4d518a";
const json = (data, status=200) => Response.json(data, {status});
async function digest(text) { const bytes=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(text));return Array.from(new Uint8Array(bytes),b=>b.toString(16).padStart(2,"0")).join(""); }
Deno.serve(async (req) => {
 if(req.method!=="POST") return json({error:"Method not allowed"},405);
 if(await digest(req.headers.get("x-cryvon-key")||"")!==EXPECTED_HASH) return json({error:"Unauthorized"},401);
 const url=Deno.env.get("SUPABASE_URL"), key=Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
 async function db(path,method="GET",body=null) {
  const r=await fetch(url+"/rest/v1/"+path,{method,headers:{apikey:key,Authorization:"Bearer "+key,"Content-Type":"application/json",Prefer:"return=representation"},body:body===null?undefined:JSON.stringify(body)});
  if(!r.ok) throw new Error("Storage request failed "+r.status);return r.status===204?null:r.json();
 }
 try {
  const {action,data={}}=await req.json();
  if(action==="limit") return json({allowed:await db("rpc/cryvon_chat_take_limit","POST",{p_key:data.key,p_max:data.max,p_seconds:data.seconds})});
  if(action==="start") {
   if(!/^[a-f0-9-]{36}$/.test(data.sessionId)||typeof data.text!=="string"||!data.text.trim()||data.text.length>1200)return json({error:"Invalid turn"},400);
   const rows=await db("cryvon_chat_turns","POST",{session_id:data.sessionId,user_text:data.text});return json({id:rows[0].id});
  }
  if(action==="complete") {
   if(!/^[a-f0-9-]{36}$/.test(data.id)||typeof data.text!=="string"||data.text.length>12000)return json({error:"Invalid turn"},400);
   const rows=await db("cryvon_chat_turns?id=eq."+data.id,"PATCH",{assistant_text:data.text,status:data.status==="error"?"error":"complete",completed_at:new Date().toISOString()});
   if(!rows.length)return json({error:"Turn not found"},404);return json({saved:true});
  }
  if(action==="login_create") {
   await db("cryvon_chat_logins","POST",{id:data.id,code_hash:data.hash,purpose:"password-reset",expires_at:new Date(Date.now()+600000).toISOString()});return json({ok:true});
  }
  if(action==="credentials") {
   const rows=await db("cryvon_chat_credentials?id=eq.owner&select=password_hash,version");return json({credentials:rows[0]||null});
  }
  if(action==="password_reset") return json({ok:await db("rpc/cryvon_chat_reset_password","POST",{p_id:data.id,p_hash:data.hash,p_password_hash:data.passwordHash})});
  if(action==="login_verify") return json({ok:await db("rpc/cryvon_chat_verify_login","POST",{p_id:data.id,p_hash:data.hash})});
  if(action==="sessions") return json(await db("rpc/cryvon_chat_sessions","POST",{p_offset:Math.max(0,Number(data.offset)||0)}));
  if(action==="turns") {
   if(!/^[a-f0-9-]{36}$/.test(data.sessionId))return json({error:"Invalid session"},400);
   const offset=Math.max(0,Number(data.offset)||0);
   return json({turns:await db("cryvon_chat_turns?session_id=eq."+data.sessionId+"&select=id,user_text,assistant_text,status,created_at,completed_at&order=created_at.asc,id.asc&limit=100&offset="+offset)});
  }
  return json({error:"Unknown action"},400);
 } catch { return json({error:"Chat storage unavailable"},503); }
});
