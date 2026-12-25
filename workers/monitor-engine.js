export default {
 async fetch() {
  return Response.json({service:"OWLERT monitoring engine",status:"ready_for_secrets"});
 },
 async scheduled(_event,env,ctx) { ctx.waitUntil(run(env)); }
};
const headers = k => ({apikey:k,Authorization:"Bearer "+k,"Content-Type":"application/json",Prefer:"return=representation"});
async function run(env) {
 const key=env.SUPABASE_SERVICE_ROLE_KEY, base=(env.SUPABASE_URL||"https://mcbwffafkeamvunqwzfh.supabase.co").replace(/\/$/,"");
 if(!key){console.log("Missing SUPABASE_SERVICE_ROLE_KEY; checks skipped.");return;}
 const h=headers(key);
 const response=await fetch(base+"/rest/v1/owlert_monitors?select=id,owner_id,name,target_url,interval_seconds,timeout_ms,expected_status&is_active=eq.true&limit=50",{headers:h});
 if(!response.ok) throw new Error("Monitor query failed: "+response.status);
 for(const m of await response.json()) {
  try {
   if(!safeUrl(m.target_url)) {console.log("Blocked unsafe monitor URL:",m.id);continue;}
   const lr=await fetch(base+"/rest/v1/owlert_checks?select=checked_at&monitor_id=eq."+m.id+"&order=checked_at.desc&limit=1",{headers:h});
   if(!lr.ok) continue;
   const last=(await lr.json())[0]?.checked_at;
   if(last && Date.now()-Date.parse(last)<m.interval_seconds*1000) continue;
   let result=await probe(m);
   if(!result.up){await new Promise(r=>setTimeout(r,2500));const second=await probe(m);if(second.up)result=second;}
   const saved=await fetch(base+"/rest/v1/owlert_checks",{method:"POST",headers:h,body:JSON.stringify({monitor_id:m.id,checked_at:new Date().toISOString(),is_up:result.up,status_code:result.statusCode,response_time_ms:result.ms,error_message:result.error,region:"cloudflare-global"})});
   if(!saved.ok) throw new Error("Check insert failed: "+saved.status);
   const ir=await fetch(base+"/rest/v1/owlert_incidents?select=id&monitor_id=eq."+m.id+"&resolved_at=is.null&limit=1",{headers:h});
   if(!ir.ok) continue;
   const incident=(await ir.json())[0];
   if(!result.up&&!incident){
    const created=await fetch(base+"/rest/v1/owlert_incidents",{method:"POST",headers:h,body:JSON.stringify({monitor_id:m.id,cause:result.error||"Unexpected response",last_status_code:result.statusCode})});
    if(created.ok) await notify(env,base,h,m,"down",result);
   } else if(result.up&&incident){
    const resolved=await fetch(base+"/rest/v1/owlert_incidents?id=eq."+incident.id,{method:"PATCH",headers:h,body:JSON.stringify({resolved_at:new Date().toISOString()})});
    if(resolved.ok) await notify(env,base,h,m,"recovered",result);
   }
  } catch(e){console.log("Monitor error",m.id,e?.message||e);}
 }
}
function safeUrl(raw){
 try{
  const u=new URL(raw);if(!["http:","https:"].includes(u.protocol)||u.username||u.password)return false;
  const host=u.hostname.toLowerCase();
  if(host==="localhost"||host.endsWith(".localhost")||host.endsWith(".local")||host==="metadata.google.internal")return false;
  if(/^127\.|^10\.|^192\.168\.|^169\.254\./.test(host))return false;
  const x=host.match(/^172\.(\d+)\./);if(x&&+x[1]>=16&&+x[1]<=31)return false;
  if(host==="::1"||host.startsWith("fc")||host.startsWith("fd")||host.startsWith("fe80:"))return false;
  return true;
 }catch{return false;}
}
async function probe(m){
 const start=Date.now(),c=new AbortController(),timer=setTimeout(()=>c.abort(),Math.max(1000,m.timeout_ms||10000));
 try{
  const r=await fetch(m.target_url,{method:"GET",redirect:"follow",signal:c.signal,headers:{"User-Agent":"OWLERT-Monitor/1.0"}});
  const ms=Date.now()-start,up=m.expected_status? r.status===m.expected_status : r.status>=200&&r.status<400;
  return {up,statusCode:r.status,ms,error:up?null:"Unexpected HTTP status "+r.status};
 }catch(e){return {up:false,statusCode:null,ms:Date.now()-start,error:e?.name==="AbortError"?"Request timed out":"Connection failed"};}
 finally{clearTimeout(timer);}
}
async function notify(env,base,h,m,event,result){
 if(!env.RESEND_API_KEY)return;
 const p=await fetch(base+"/rest/v1/owlert_notification_preferences?select=email_enabled,alert_on_down,alert_on_recovery,notification_email&user_id=eq."+m.owner_id+"&limit=1",{headers:h});
 if(!p.ok)return;
 const pref=(await p.json())[0]||{email_enabled:true,alert_on_down:true,alert_on_recovery:true};
 if(!pref.email_enabled||(event==="down"?!pref.alert_on_down:!pref.alert_on_recovery))return;
 const u=await fetch(base+"/auth/v1/admin/users/"+m.owner_id,{headers:{apikey:env.SUPABASE_SERVICE_ROLE_KEY,Authorization:"Bearer "+env.SUPABASE_SERVICE_ROLE_KEY}});
 const user=u.ok?await u.json():null,to=pref.notification_email||user?.email;if(!to)return;
 const down=event==="down",subject=down?"[OWLERT] "+m.name+" is down":"[OWLERT] "+m.name+" has recovered";
 const text=down?"OWLERT verified that "+m.name+" ("+m.target_url+") is unavailable. "+(result.error||"Unexpected response")+".":"OWLERT detected that "+m.name+" ("+m.target_url+") is responding again. Response time: "+result.ms+" ms.";
 await fetch("https://api.resend.com/emails",{method:"POST",headers:{Authorization:"Bearer "+env.RESEND_API_KEY,"Content-Type":"application/json"},body:JSON.stringify({from:"OWLERT Alerts <alerts@paxora.icu>",to:[to],subject,text:text+"\n\nAlways watching. Always alert.\nOWLERT"})});
}