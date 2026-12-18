/*
  Maen Kahoot — lógica del juego.

  Dos papeles en la misma partida:
  - Pantalla (/kahoot/pantalla): manda. Lleva preguntas, tiempo y puntos, y
    cada 2 s emite el estado completo por el canal en directo.
  - Móvil (/kahoot): elige nombre, recibe el estado y manda su respuesta.

  El canal en directo lo monta Kahoot.tsx con Supabase Realtime y lo deja en
  window.MAEN_ROOM: emit(evento, datos), on(evento, fn), track(presencia),
  people() y onPeople(fn). Si no hay canal, la pantalla sigue sirviendo en el
  modo "sin móviles".
*/
(function(){
const TEAM=window.MAEN_TEAM||[],Q=window.MAEN_Q||[];
const R=window.MAEN_ROOM||null;
const isHost=window.MAEN_ROL==='pantalla';
const C=['red','blue','yel','grn'],SH=['▲','◆','●','■'];
const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
const app=()=>$('#mh-app');
const logo=(r='')=>`<div class="mh-top"><span class="mh-logo">MAEN<b>HOOT!</b></span>${r}</div>`;
const store={get(k){try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
let ac=null,tick=null;

function beep(f,d){try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();const o=ac.createOscillator(),g=ac.createGain();o.frequency.value=f;o.type='square';g.gain.value=.05;o.connect(g);g.connect(ac.destination);o.start();o.stop(ac.currentTime+d)}catch(e){}}
function fanfare(){[523,659,784,1047].forEach((f,k)=>setTimeout(()=>beep(f,.18),k*140))}
function confetti(){
 const cv=$('#mh-cf');if(!cv||matchMedia('(prefers-reduced-motion:reduce)').matches)return;
 const x=cv.getContext('2d');cv.width=innerWidth;cv.height=innerHeight;
 const cols=['#e21b3c','#1368ce','#d89e00','#26890c','#ffd23f','#fff'];
 const ps=Array.from({length:180},()=>({x:Math.random()*cv.width,y:-Math.random()*cv.height,v:2+Math.random()*4,r:Math.random()*6,c:cols[Math.random()*6|0],w:6+Math.random()*8}));
 let f=0;(function loop(){if(!document.body.contains(cv))return;x.clearRect(0,0,cv.width,cv.height);ps.forEach(p=>{p.y+=p.v;p.r+=.1;if(p.y>cv.height)p.y=-10;x.save();x.translate(p.x+Math.sin(p.r)*10,p.y);x.rotate(p.r);x.fillStyle=p.c;x.fillRect(0,0,p.w,p.w/2);x.restore()});if(++f<900)requestAnimationFrame(loop)})();
}
const ranked=pl=>[...pl].sort((a,b)=>b.s-a.s);

/* ===================== PANTALLA ===================== */
let S;
const freshHost=()=>({mode:'phones',ph:'lobby',i:0,pl:[],hit:[],ans:{},gain:{},t0:0,manual:TEAM.map(n=>({n,s:0}))});
const save=()=>store.set('maenhoot-host',{...S,ph:S.ph==='question'?'reveal':S.ph});

function joined(){
 if(!R)return [];
 const seen=new Set(),out=[];
 for(const p of R.people()){const n=p.nm;if(p.role==='p'&&typeof n==='string'&&n.trim()&&!seen.has(n)){seen.add(n);out.push(n.slice(0,24))}}
 return out;
}
const players=()=>S.mode==='manual'?S.manual:S.pl;
const left=()=>Math.max(0,Math.ceil((S.t0+Q[S.i].t*1000-Date.now())/1000));

function hLobby(){
 const j=joined();
 return logo(`<span class="mh-pill">${R?(R.connected()?'Sala abierta':'Conectando…'):'Sin conexión en directo'}</span>`)+`
 <div class="hero"><div>
  <h1>Cena Maen<br><span>2026</span></h1>
  <div class="url">maenstudios.com/kahoot</div>
  <ol class="steps"><li><b>1</b>Entra desde el móvil en esa dirección</li><li><b>2</b>Elige tu nombre</li><li><b>3</b>Responde rápido: acertar pronto da más puntos</li></ol>
  <div class="mh-row"><button class="btn" id="start" ${j.length?'':'disabled'}>Empezar con ${j.length} jugador${j.length===1?'':'es'}</button><button class="btn ghost" id="manual">Jugar sin móviles</button></div>
 </div>
 <div class="names"><h2><span>${j.length}</span> dentro</h2>
  <div class="chips">${j.length?j.map(n=>`<span class="chip">${esc(n)}</span>`).join(''):'<p class="mh-mut">Esperando a que entre la gente…</p>'}</div>
 </div></div>`;
}

function hQuestion(){
 const q=Q[S.i],rev=S.ph==='reveal',ph=S.mode==='phones';
 const n=Object.keys(S.ans).length,tot=S.pl.length;
 const dist=[0,0,0,0];Object.values(S.ans).forEach(a=>dist[a.a]++);
 const mx=Math.max(1,...dist);
 return logo(`<span class="mh-pill">Pregunta ${S.i+1} / ${Q.length}</span>`)+`
 <div class="mh-stage">
  <div class="qbox">${q.x?'<span class="x2">PUNTOS DOBLES</span><br>':''}<h2>${esc(q.q)}</h2></div>
  <div class="mid">${rev?`<div class="rv">${esc(q.r)}</div>${ph?`<div class="dist">${dist.map((d,k)=>`<div class="bg-${C[k]}" style="height:${12+d/mx*100}px">${d}</div>`).join('')}</div>`:''}`
   :`<div class="clock ${left()<=5?'low':''}" id="clock">${left()}</div>${ph?`<div class="cnt"><b id="cnt">${n}</b>de ${tot} respuestas</div>`:''}<button class="btn ghost" id="skip">Revelar ya</button>`}</div>
  <div class="ans">${q.a.map((t,k)=>`<div class="a bg-${C[k]} ${rev?(k===q.c?'ok':'off'):''}"><i>${SH[k]}</i>${esc(t)}</div>`).join('')}</div>
  ${rev?(ph?`<div class="mh-row"><button class="btn" id="score">Ver ranking</button></div>`
   :`<div class="who"><p>¿Quién ha acertado? Tócalos y suma.</p><div class="tg">${S.manual.map((p,k)=>`<button data-hit="${k}" class="${S.hit.includes(k)?'on':''}">${esc(p.n)}</button>`).join('')}</div>
   <div class="mh-row" style="margin-top:12px"><button class="btn" id="score">Ver ranking</button></div></div>`):''}
 </div>`;
}

function hBoard(){
 const rk=ranked(players()),max=Math.max(1,rk[0]?.s||0),last=S.i===Q.length-1;
 return logo(`<span class="mh-pill">Pregunta ${S.i+1} / ${Q.length}</span>`)+`
 <div class="mh-stage bd"><h2>Ranking</h2>
 <div class="rk">${rk.map((p,n)=>`<div class="r"><span>${n+1}</span><div>${esc(p.n)}${S.gain[p.n]?`<em>+${S.gain[p.n]}</em>`:''}<div class="bar" style="width:${Math.max(2,p.s/max*100)}%"></div></div><span>${p.s}</span></div>`).join('')}</div>
 <div class="mh-row"><button class="btn" id="next">${last?'¡Al podio!':'Siguiente pregunta'}</button></div></div>`;
}

function hPodium(){
 const rk=ranked(players()),p=[rk[1],rk[0],rk[2]];
 return logo()+`<canvas id="mh-cf"></canvas>
 <div class="pd"><h1>Y el ganador<br>es… <span>${esc(rk[0]?.n||'')}</span></h1>
 <div class="pds">${p.map((x,k)=>x?`<div class="st s${[2,1,3][k]}"><span>${[2,1,3][k]}</span><b>${esc(x.n)}</b>${x.s} pts</div>`:'<div></div>').join('')}</div>
 <div class="mh-row"><button class="btn ghost" id="again">Jugar otra vez</button></div></div>`;
}

function hRender(){
 app().innerHTML=({lobby:hLobby,question:hQuestion,reveal:hQuestion,board:hBoard,podium:hPodium})[S.ph]();
 if(S.ph==='podium')setTimeout(confetti,1700);
 save();broadcast();
}

function broadcast(){
 if(!R)return;
 const rk=ranked(S.pl),res={};
 rk.forEach((p,k)=>res[p.n]={s:p.s,r:k+1,g:S.gain[p.n]||0,a:S.ans[p.n]?S.ans[p.n].a:-1});
 R.emit('state',{ph:S.mode==='manual'?'off':S.ph,i:S.i,res,n:rk.length,got:Object.keys(S.ans)});
}

function startQ(){
 S.ph='question';S.hit=[];S.ans={};S.gain={};S.t0=Date.now();hRender();
 clearInterval(tick);
 tick=setInterval(()=>{const l=left();if(l<=5&&l>0)beep(880,.08);
  if(l<=0){reveal();return}
  const c=$('#clock');if(c){c.textContent=l;c.classList.toggle('low',l<=5)}},1000);
}
function reveal(){
 if(S.ph!=='question')return;
 clearInterval(tick);S.ph='reveal';
 if(S.mode==='phones'){const q=Q[S.i];
  for(const [n,a] of Object.entries(S.ans)){const p=S.pl.find(x=>x.n===n);if(!p)continue;
   if(a.a===q.c){const el=Math.min(1,a.ms/(q.t*1000));const g=Math.round(1000*(1-el/2))*(q.x||1);S.gain[n]=g;p.s+=g}}}
 beep(660,.15);setTimeout(()=>beep(990,.25),150);hRender();
}

function onAnswer(d){
 if(!d||S.mode!=='phones'||S.ph!=='question'||d.i!==S.i)return;
 const n=typeof d.nm==='string'?d.nm.trim().slice(0,24):'',a=d.a;
 if(!n||!Number.isInteger(a)||a<0||a>3||S.ans[n])return;
 if(!S.pl.find(p=>p.n===n))S.pl.push({n,s:0});
 S.ans[n]={a,ms:Date.now()-S.t0};
 const c=$('#cnt');if(c)c.textContent=Object.keys(S.ans).length;
 broadcast();
 if(Object.keys(S.ans).length>=S.pl.length)reveal();
}

function startHost(){
 const prev=store.get('maenhoot-host');
 S=prev&&prev.ph&&prev.ph!=='lobby'?prev:freshHost();
 document.addEventListener('click',e=>{
  const b=e.target.closest('#maenhoot button');if(!b)return;
  if(b.id==='start'){S.mode='phones';S.pl=joined().map(n=>({n,s:0}));S.i=0;startQ()}
  else if(b.id==='manual'){S.mode='manual';S.manual=TEAM.map(n=>({n,s:0}));S.i=0;startQ()}
  else if(b.id==='skip')reveal();
  else if(b.dataset.hit){const k=+b.dataset.hit,j=S.hit.indexOf(k);j<0?S.hit.push(k):S.hit.splice(j,1);b.classList.toggle('on')}
  else if(b.id==='score'){if(S.mode==='manual'){const pts=1000*(Q[S.i].x||1);S.hit.forEach(k=>{S.manual[k].s+=pts;S.gain[S.manual[k].n]=pts})}S.ph='board';hRender()}
  else if(b.id==='next'){if(S.i<Q.length-1){S.i++;startQ()}else{S.ph='podium';hRender();setTimeout(fanfare,1600)}}
  else if(b.id==='again'){clearInterval(tick);S=freshHost();hRender()}
 });
 if(R){
  R.track({role:'h'});
  R.on('ans',onAnswer);
  R.on('hola',()=>broadcast());
  R.onPeople(()=>{if(S.ph==='lobby'&&S.mode==='phones')hRender()});
  setInterval(broadcast,2000);
 }
 hRender();
}

/* ===================== MÓVIL ===================== */
const P={nm:store.get('maenhoot-nm')||'',st:null,ansI:-1,ans:-1};

function pRender(){
 const st=P.st,me=st&&st.res?st.res[P.nm]:null;
 let h=logo(P.nm?`<span class="mh-pill">${esc(P.nm)}${me?` · ${me.s} pts`:''}</span>`:'')+'<div class="ph">';
 if(!R){
  h+=`<h1>Sin conexión</h1><p>No se ha podido conectar con la partida. Recarga la página.</p>`;
 }else if(!P.nm){
  h+=`<h1>¿Quién eres?</h1><div class="pick">${TEAM.map(n=>`<button data-nm="${esc(n)}">${esc(n)}</button>`).join('')}</div>
  <form class="own" id="ownf"><input id="ownn" maxlength="24" placeholder="Otro nombre" autocomplete="off"><button class="btn ghost" type="submit">Entrar</button></form>`;
 }else if(!st||st.ph==='lobby'){
  h+=`<h1>¡Estás dentro, ${esc(P.nm)}!</h1><p>Mira la pantalla grande. En cuanto empiece, aquí te salen los botones.</p><button class="btn ghost" id="chg">Cambiar nombre</button>`;
 }else if(st.ph==='off'){
  h+=`<h1>Se juega en la pantalla</h1><p>Esta partida va sin móviles. Responde levantando la mano.</p>`;
 }else if(st.ph==='question'){
  const q=Q[st.i];
  if(P.ansI===st.i&&P.ans>=0)h+=`<div class="res bg-${C[P.ans]}"><i style="font-style:normal;font-size:64px">${SH[P.ans]}</i><div class="big">Enviado</div><p>A ver si has acertado…</p></div>`;
  else h+=`<p>Pregunta ${st.i+1} de ${Q.length}</p><div class="pad">${q.a.map((t,k)=>`<button class="bg-${C[k]}" data-ans="${k}"><i>${SH[k]}</i>${esc(t)}</button>`).join('')}</div>`;
 }else if(st.ph==='reveal'){
  const q=Q[st.i],ok=me&&me.a===q.c,none=!me||me.a<0;
  h+=`<div class="res ${ok?'ok':'ko'}"><div class="big">${ok?'¡Correcto!':none?'Ni has contestado':'Nooo'}</div>${ok?`<div class="pos">+${me.g} puntos</div>`:`<p>Era: ${esc(q.a[q.c])}</p>`}${me?`<p>Vas el ${me.r}.º de ${st.n}</p>`:''}</div>`;
 }else if(st.ph==='board'){
  h+=me?`<h1>Vas el ${me.r}.º</h1><div class="pos">${me.s} puntos</div><p>${me.r===1?'Que no se te suba.':me.r<=3?'En el podio. Aguanta.':'Todavía se puede remontar.'}</p>`:`<h1>Mira el ranking</h1>`;
 }else if(st.ph==='podium'){
  h+=me?`<h1>${me.r===1?'¡HAS GANADO!':me.r<=3?`¡${me.r}.º puesto!`:`Puesto ${me.r}`}</h1><div class="pos">${me.s} puntos</div><p>${me.r===1?'Esta noche invitas tú.':'Gracias por jugar. Ahora, a la cena.'}</p>`:`<h1>¡Fin!</h1>`;
 }
 app().innerHTML=h+'</div>';
}

function pSetName(n){
 n=String(n).trim().slice(0,24);if(!n)return;P.nm=n;store.set('maenhoot-nm',n);
 R&&R.track({role:'p',nm:n});pRender();
}
function sendAns(){R&&R.emit('ans',{nm:P.nm,i:P.ansI,a:P.ans})}

function startPlayer(){
 document.addEventListener('click',e=>{
  const b=e.target.closest('#maenhoot button');if(!b)return;
  if(b.dataset.nm)pSetName(b.dataset.nm);
  else if(b.id==='chg'){P.nm='';store.set('maenhoot-nm','');R&&R.track({role:'p'});pRender()}
  else if(b.dataset.ans&&P.st&&P.st.ph==='question'&&P.nm){P.ansI=P.st.i;P.ans=+b.dataset.ans;sendAns();pRender()}
 });
 document.addEventListener('submit',e=>{if(e.target.id==='ownf'){e.preventDefault();pSetName($('#ownn').value)}});
 if(R){
  if(P.nm)R.track({role:'p',nm:P.nm});
  R.on('state',d=>{if(!d||typeof d!=='object')return;
   const prev=P.st;P.st=d;
   /* Si mandé respuesta y la pantalla aún no la tiene, la reenvío. */
   if(d.ph==='question'&&P.ansI===d.i&&P.ans>=0&&Array.isArray(d.got)&&!d.got.includes(P.nm))sendAns();
   if(!prev||prev.ph!==d.ph||prev.i!==d.i||(d.ph!=='question'&&JSON.stringify(prev.res)!==JSON.stringify(d.res)))pRender()});
  R.onReady(()=>R.emit('hola',{}));
 }
 pRender();
}

isHost?startHost():startPlayer();
})();
