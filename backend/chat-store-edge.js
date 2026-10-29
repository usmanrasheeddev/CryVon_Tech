const EXPECTED_HASH = "abc44bea1ac99c27bb46f64360dae028d539f0dc4dfd5699645f17277a4d518a";
const json = (data, status=200) => Response.json(data, {status});
async function digest(text) { const bytes=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(text));return Array.from(new Uint8Array(bytes),b=>b.toString(16).padStart(2,"0")).join(""); }
Deno.serve(async (req) => {
 if(req.method!=="POST") return json({error:"Method not allowed"},405);
 if(await digest(req.headers.get("x-cryvon-key")||"")!==EXPECTED_HASH) return json({error:"Unauthorized"},401);
 const url=Deno.env.get("SUPABASE_URL"), key=Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
 async function db(path,method="GET",body=null) {
  const r=await fetch(url+"/rest/v1/"+path,{method,headers:{apikey:key,Authorization:"Bearer "+key,"Content-Type":"application/json",Prefer:"return=representation"},body:body===null?undefined:JSON.stringify(body)});
  if(!r.ok) {const error=new Error("Storage request failed");error.status=r.status;throw error;}return r.status===204?null:r.json();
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
  if(action==="admin_sessions") return json(await db("rpc/cryvon_chat_admin_list","POST",{
   p_offset:Math.max(0,Number(data.offset)||0),p_folder:data.folder||"all",p_search:(data.search||"").slice(0,200),
   p_from:data.from||null,p_until:data.until||null,p_sort:data.sort||"newest"
  }));
  if(action==="admin_update") {
   if(!Array.isArray(data.ids)||data.ids.length<1||data.ids.length>100||data.ids.some(id=>! /^[a-f0-9-]{36}$/i.test(id))||!["move","trash","restore"].includes(data.operation))return json({error:"Invalid selection"},400);
   return json({updated:await db("rpc/cryvon_chat_admin_update","POST",{p_ids:data.ids,p_action:data.operation,p_folder:data.folderId||null})});
  }
  if(action==="admin_folder") {
   const name=typeof data.name==="string"?data.name.trim():"";
   if(!name||name.length>40||data.id&&!/^[a-f0-9-]{36}$/i.test(data.id))return json({error:"Invalid folder"},400);
   // Names are data, never interpolated into PostgREST expressions.
   const existing=await db("cryvon_chat_folders?select=id,name");
   if(existing.some(f=>f.name.toLowerCase()===name.toLowerCase()&&f.id!==data.id))return json({error:"A folder with this name already exists"},409);
   const rows=await db(data.id?"cryvon_chat_folders?id=eq."+data.id:"cryvon_chat_folders",data.id?"PATCH":"POST",{name});
   return rows.length?json({folder:rows[0]}):json({error:"Folder not found"},404);
  }
  if(action==="turns") {
   if(!/^[a-f0-9-]{36}$/.test(data.sessionId))return json({error:"Invalid session"},400);
   const offset=Math.max(0,Number(data.offset)||0);
   return json({turns:await db("cryvon_chat_turns?session_id=eq."+data.sessionId+"&select=id,user_text,assistant_text,status,created_at,completed_at&order=created_at.asc,id.asc&limit=100&offset="+offset)});
  }
  return json({error:"Unknown action"},400);
 } catch(error) { return error.status===409?json({error:"A folder with this name already exists"},409):json({error:"Chat storage unavailable"},503); }
});
