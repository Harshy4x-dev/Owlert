(()=>{const c=document.getElementById('chat'),M=[['','psst… your site just stopped responding 👀'],['me','wait WHAT'],['','checking again before we panic'],['','yep, it’s down. sent you the details 📩'],['me','fixing it rn'],['','and we’re back ✨ you ate that']];let k=0;
function add(){if(k===M.length){k=0;c.textContent=''}const d=document.createElement('div');d.className=M[k][0];d.textContent=M[k][1];c.append(d);if(c.children.length>4)c.firstChild.remove();k++;setTimeout(add,k===M.length?3500:1500)}add()})();

const $=i=>document.getElementById(i),r=document.documentElement;
$('th').onclick=()=>{const d=r.dataset.theme?r.dataset.theme==='dark':matchMedia('(prefers-color-scheme:dark)').matches;r.dataset.theme=d?'light':'dark'};
const cards=a=>a.map(x=>`<div class="c"><h3>${x[0]}</h3><p class="mu">${x[1]}</p></div>`).join('');
const rows=a=>a.map(x=>`<div class="row"><div>${x[0]}<small class="mu" style="display:block">${x[1]}</small></div><span class="s ${x[3]||'mu'}">${x[2]}</span></div>`).join('');
$('fg').innerHTML=cards([['Uptime checks','Scheduled checks for websites and APIs.'],['Response history','Track uptime and response time over time.'],['Failure verification','Repeat failed checks before raising an alarm.'],['Email alerts','Hear when a service goes down.'],['Incident management','A record of each problem from start to recovery.'],['Status pages','Show your users how services are doing.'],['Client workspace','Group monitors by client and project.'],['Reports','Share a professional summary of service health.'],['AI diagnostics (later)','Plain-language help understanding incidents, planned after launch.']]);
$('pg').innerHTML=cards([['Starter','For one developer watching a few sites.'],['Pro','More monitors, faster checks and more notifications.'],['Agency','Client projects, reports and agency features.']]);
const V={monitors:['Monitors',rows([['Main Website','example.com','● Operational','ok'],['Payment API','api.example.com','● Operational','ok'],['Customer Portal','portal.example.com','▲ Degraded','wa']])],
incidents:['Incidents',rows([['Customer Portal is slow','Response time above normal. Checks repeated.','▲ Ongoing','wa'],['Payment API timeout','Resolved after 4 minutes.','● Resolved','ok']])],
analytics:['Analytics','<p class="mu">Average response time, last 14 days</p><div class="bars" role="img" aria-label="Sample response times, mostly 120 to 190 milliseconds">'+[130,142,128,150,138,160,145,133,190,155,140,136,148,142].map(v=>`<i style="height:${v/2}%" title="${v}ms"></i>`).join('')+'</div>'],
status:['Status pages',rows([['Website','Public','● Operational','ok'],['Payments','Public','● Operational','ok'],['Customer portal','Public','▲ Degraded','wa']])],
clients:['Clients & Projects',rows([['Sample Client A','Online store','2 monitors'],['Sample Client B','Customer portal','1 monitor']])],
notifications:['Notifications',rows([['Email: down alerts','you@example.com','On'],['Email: recovery alerts','you@example.com','On']])],
billing:['Billing',rows([['Current plan','Pricing to be announced','Preview']])],
settings:['Settings',rows([['Workspace name','My workspace','Sample'],['Check interval','5 minutes','Sample'],['Time zone','Africa/Lagos','Sample']])]};
function go(){let h=location.hash.slice(1)||'home';if(['how','demo'].includes(h))return;
const dash=h==='overview'||V[h],au=h==='login'||h==='signup';
if(!dash&&!au&&!$('p-'+h))h='home';
const id=dash?'dash':au?'login':h;
document.querySelectorAll('.pg').forEach(e=>e.classList.toggle('on',e.id==='p-'+id));
$('tabs').innerHTML=[['overview','Overview'],...Object.entries(V).map(([k,v])=>[k,v[0]])].map(([k,t])=>`<a href="#${k}" ${k===h?'aria-current="page"':''}>${t}</a>`).join('');
$('ov').hidden=h!=='overview';$('view').hidden=!V[h];
if(V[h])$('view').innerHTML=`<h2>${V[h][0]}</h2><p class="mu">Sample data</p>${V[h][1]}`;
if(au){const n=h==='signup';$('at').textContent=$('ab').textContent=n?'Create account':'Log in';$('as').textContent=n?'I already have an account':'Create an account';$('as').href=n?'#login':'#signup'}
scrollTo(0,0)}
const nv=document.querySelector('nav'),dk=document.createElement('div');dk.id='dock';
nv.querySelectorAll('a.l:not([href="#login"])').forEach(a=>dk.append(a));nv.insertBefore(dk,$('th'));
const me=nv.querySelector('a[href="#login"]');me.id='me';me.setAttribute('aria-label','Profile and log in');me.innerHTML='<svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-7 8-7s8 3 8 7z"/></svg>';
$('th').textContent='◐';$('th').setAttribute('aria-label','Switch light or dark');
const mark=()=>{const h=location.hash||'#home';dk.querySelectorAll('a').forEach(a=>a.classList.toggle('on',a.hash===h||(a.hash==='#overview'&&!['#home','#features','#pricing','#login','#signup'].includes(h))))};
addEventListener('hashchange',mark);mark();
if(!matchMedia('(prefers-reduced-motion:reduce)').matches)document.querySelectorAll('#gz,.c').forEach(el=>{const t=el.id==='gz'?$('bud'):el;el.addEventListener('pointermove',e=>{const b=el.getBoundingClientRect(),X=(e.clientX-b.left)/b.width-.5,Y=(e.clientY-b.top)/b.height-.5;if(t.id==='bud')t.style.animation='none';t.style.transform=`perspective(600px) rotateY(${X*24}deg) rotateX(${-Y*18}deg)`});el.addEventListener('pointerleave',()=>{t.style.transform='';t.style.animation=''})});
$('bud').style.filter='drop-shadow(10px 14px 0 rgba(0,0,0,.28))';
const bc=document.createElement('canvas');bc.setAttribute('aria-hidden','true');bc.style.cssText='position:fixed;inset:0;width:100%;height:100%;z-index:-1;pointer-events:none';document.body.prepend(bc);
const bx=bc.getContext('2d'),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;let drops=[];
function rain(){const W=bc.clientWidth,H=bc.clientHeight;if(bc.width!==W||bc.height!==H){bc.width=W;bc.height=H;drops=Array.from({length:Math.ceil(W/22)},()=>({y:Math.random()*H,v:2+Math.random()*4}))}
bx.clearRect(0,0,W,H);bx.font='13px "Geist Mono",monospace';bx.fillStyle=getComputedStyle(r).getPropertyValue('--em').trim();
drops.forEach((d,i)=>{for(let k=0;k<12;k++){bx.globalAlpha=.3*(1-k/12);bx.fillText(Math.random()<.5?'0':'1',i*22+6,d.y-k*17)}d.y+=d.v*3;if(d.y>H+200)d.y=-Math.random()*H*.5});bx.globalAlpha=1}
rain();if(!calm)setInterval(rain,80);
addEventListener('hashchange',go);go();
$('li').src=document.querySelector('nav img').src;setTimeout(()=>$('ld')&&$('ld').remove(),3300);
$('af').onsubmit=e=>{e.preventDefault();e.target.reset();location.hash='overview'};
let n=24;$('f').onsubmit=e=>{e.preventDefault();const v=$('u').value.trim();if(!v)return;const li=document.createElement('li'),d=document.createElement('div'),sm=document.createElement('small'),b=document.createElement('span');d.textContent='New monitor';sm.textContent=v;d.append(sm);b.className='s mu';b.textContent='○ Demo only';li.append(d,b);$('list').append(li);$('t').textContent=++n;$('m').textContent='Added to this preview. Nothing is being checked.';$('u').value=''};
