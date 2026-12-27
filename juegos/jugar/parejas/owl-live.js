/* Búho del búho: motor de animación con física (muelles, inercia, péndulo y gravedad).
   Uso: const o=new Owl(svgElement); o.act('win'|'lose'|'think'|'hint'|'hola'|'wow'); o.look(x,y) */
(function(){
const NS='http://www.w3.org/2000/svg';
const OWL_SVG=`<svg viewBox="0 0 400 400" class="owlRig" aria-hidden="true" overflow="visible">
<defs>
 <radialGradient id="ogB" cx="40%" cy="28%" r="85%"><stop offset="0" stop-color="#CF9258"/><stop offset=".55" stop-color="#9C6032"/><stop offset="1" stop-color="#6A3B1B"/></radialGradient>
 <radialGradient id="ogW" cx="35%" cy="25%" r="90%"><stop offset="0" stop-color="#B27443"/><stop offset="1" stop-color="#63381A"/></radialGradient>
 <linearGradient id="ogG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFE490"/><stop offset=".5" stop-color="#E9B23A"/><stop offset="1" stop-color="#B9800F"/></linearGradient>
 <radialGradient id="ogL" cx="35%" cy="25%" r="85%"><stop offset="0" stop-color="#FFFFFF"/><stop offset="1" stop-color="#E8E1D4"/></radialGradient>
 <radialGradient id="ogC" cx="38%" cy="32%" r="70%"><stop offset="0" stop-color="#FFF0BF"/><stop offset="1" stop-color="#E3A11C"/></radialGradient>
 <clipPath id="ocL"><circle cx="151" cy="179" r="26"/></clipPath><clipPath id="ocR"><circle cx="249" cy="179" r="26"/></clipPath>
 <radialGradient id="ogY" cx="40%" cy="30%" r="80%"><stop offset="0" stop-color="#F9E2BA"/><stop offset="1" stop-color="#E9C48C"/></radialGradient>
</defs>
<ellipse data-p="shadow" cx="200" cy="388" rx="108" ry="11" fill="rgba(0,0,0,.28)"/>
<g data-p="body">
 <g data-p="footL"><ellipse data-tint="1" cx="162" cy="372" rx="36" ry="17" fill="#7A4521"/><path d="M140 378 l6 -8 M160 382 l0 -10 M180 378 l-6 -8" stroke="#5A3115" stroke-width="4" stroke-linecap="round"/></g>
 <g data-p="footR"><ellipse data-tint="1" cx="238" cy="372" rx="36" ry="17" fill="#7A4521"/><path d="M220 378 l6 -8 M240 382 l0 -10 M260 378 l-6 -8" stroke="#5A3115" stroke-width="4" stroke-linecap="round"/></g>
 <ellipse data-tint="1" cx="200" cy="238" rx="128" ry="138" fill="url(#ogB)"/>
 <ellipse cx="200" cy="288" rx="80" ry="78" fill="url(#ogY)"/>
 <g fill="none" stroke="#C69760" stroke-width="5" stroke-linecap="round"><path d="M158 270 q11 12 21 0 q10 12 21 0 q10 12 21 0"/><path d="M168 302 q11 12 21 0 q10 12 21 0"/></g>
 <g data-p="wingL"><path data-tint="1" d="M114 228 C62 246 52 318 96 348 C116 326 124 276 118 236 Z" fill="url(#ogW)"/>
  <g transform="rotate(-10 78 300)"><rect x="46" y="262" width="62" height="84" rx="11" fill="url(#ogL)" stroke="#D9A21A" stroke-width="6"/><circle cx="77" cy="304" r="14" fill="url(#ogC)"/></g></g>
 <g data-p="wingR"><path data-tint="1" d="M286 228 C338 246 348 318 304 348 C284 326 276 276 282 236 Z" fill="url(#ogW)"/>
  <g transform="rotate(10 322 300)"><rect x="292" y="262" width="62" height="84" rx="11" fill="url(#ogL)" stroke="#D9A21A" stroke-width="6"/><circle cx="323" cy="304" r="14" fill="url(#ogC)"/></g></g>
 <g data-p="head">
  <path data-tint="1" d="M92 146 L74 72 Q100 92 136 112 Z" fill="#7E4824"/><path data-tint="1" d="M308 146 L326 72 Q300 92 264 112 Z" fill="#7E4824"/>
  <ellipse data-p="cheekL" cx="136" cy="234" rx="17" ry="10" fill="#F28B8B" opacity=".65"/><ellipse data-p="cheekR" cx="264" cy="234" rx="17" ry="10" fill="#F28B8B" opacity=".65"/>
  <g data-p="glasses">
   <rect x="106" y="128" width="90" height="102" rx="19" fill="url(#ogL)" stroke="url(#ogG)" stroke-width="10"/>
   <rect x="204" y="128" width="90" height="102" rx="19" fill="url(#ogL)" stroke="url(#ogG)" stroke-width="10"/>
   <path d="M190 160 q10 -8 20 0" stroke="url(#ogG)" stroke-width="8" fill="none"/>
  </g>
  <g data-p="eyeL"><circle cx="151" cy="179" r="25" fill="#2A1A10"/><g data-p="pupL"><circle cx="159" cy="170" r="8" fill="#fff"/><circle cx="146" cy="188" r="3.5" fill="#fff" opacity=".7"/></g></g>
  <g data-p="eyeR"><circle cx="249" cy="179" r="25" fill="#2A1A10"/><g data-p="pupR"><circle cx="257" cy="170" r="8" fill="#fff"/><circle cx="244" cy="188" r="3.5" fill="#fff" opacity=".7"/></g></g>
  <g clip-path="url(#ocL)"><rect data-tint="1" data-p="lidL" x="120" y="148" width="62" height="64" fill="#A86A39"/></g>
  <g clip-path="url(#ocR)"><rect data-tint="1" data-p="lidR" x="218" y="148" width="62" height="64" fill="#A86A39"/></g>
  <path data-p="wink" d="M224 186 q25 17 50 0" stroke="#2A1A10" stroke-width="8" fill="none" stroke-linecap="round"/>
  <g data-p="happy" stroke="#2A1A10" stroke-width="8" fill="none" stroke-linecap="round" opacity="0"><path d="M130 188 q21 -26 42 0"/><path d="M228 188 q21 -26 42 0"/></g>
  <g data-p="sad" stroke="#5A3115" stroke-width="7" fill="none" stroke-linecap="round" opacity="0"><path d="M130 160 q14 -6 34 -14"/><path d="M270 160 q-14 -6 -34 -14"/></g>
  <path data-p="tear" d="M268 200 q9 15 0 22 q-9 -7 0 -22z" fill="#86CCFF" opacity="0"/>
  <g data-p="beak"><ellipse data-p="mouth" cx="200" cy="244" rx="9" ry="1" fill="#5A1E12"/><path data-p="jaw" d="M190 240 L210 240 L200 256 Z" fill="#E08E28" stroke="#B86A0E" stroke-width="3" stroke-linejoin="round"/><path d="M184 226 L216 226 L200 248 Z" fill="#F4A73C" stroke="#C97A12" stroke-width="3" stroke-linejoin="round"/></g>
  <g data-p="cap"><path d="M118 112 L200 80 L282 112 L200 142 Z" fill="#2B2B3A"/><path d="M118 112 L200 142 L282 112" stroke="#44445A" stroke-width="3" fill="none"/>
   <path d="M150 117 L150 137 Q200 158 250 137 L250 117 L200 135 Z" fill="#1E1E2A"/><circle cx="200" cy="108" r="5" fill="#E7B533"/>
   <g data-p="tassel"><path d="M200 108 Q236 104 262 112 L262 146" stroke="#E7B533" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M254 146 h16 l-3 18 h-10 z" fill="#E7B533"/></g></g>
 </g>
</g>
<g data-p="fx"></g>
</svg>`;

/* muelle crítico/subamortiguado */
class Spring{constructor(v,k,d){this.v=v;this.t=v;this.vel=0;this.k=k;this.d=d}
 step(dt){const a=this.k*(this.t-this.v)-this.d*this.vel;this.vel+=a*dt;this.v+=this.vel*dt}
 kick(x){this.vel+=x}}

class Owl{
 constructor(host,opts={}){
  const uid='o'+(Owl._n=(Owl._n||0)+1)+'_';host.insertAdjacentHTML('beforeend',OWL_SVG.replace(/id="(o[gc][A-Z])"/g,'id="'+uid+'$1"').replace(/url\(#(o[gc][A-Z])\)/g,'url(#'+uid+'$1)'));this.svg=host.lastElementChild;this.P={};
  this.svg.querySelectorAll('[data-p]').forEach(e=>this.P[e.dataset.p]=e);
  this.P.body.appendChild(this.P.wingL);this.P.body.appendChild(this.P.wingR);
  if(opts.hue)this.svg.querySelectorAll('[data-tint]').forEach(e=>e.style.filter=`hue-rotate(${opts.hue}deg) saturate(${opts.sat||1.15})`);
  const S=(v,k,d)=>new Spring(v,k,d);
  this.s={by:S(0,180,18),bsx:S(1,260,14),bsy:S(1,260,14),brot:S(0,120,14),
   hrot:S(0,140,13),hx:S(0,140,14),hy:S(0,160,15),
   wl:S(0,90,9),wr:S(0,90,9),px:S(0,520,30),py:S(0,520,30),
   cy:S(0,200,16),crot:S(0,160,12),lid:S(0,900,45),eyeS:S(1,300,16)};
  this.tas={a:0,v:0};this.cap={free:false,y:0,vy:0,r:0,vr:0};
  this.mode='normal';this.busy=0;this.t=0;this.lastHx=0;this.lastHrot=0;
  this.nextBlink=1+Math.random()*2;this.nextIdle=2+Math.random()*2;this.lookT=null;this.flap=0;this.wave=0;this.tap=0;
  this.talkT=0;this.reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
  this._loop=this._loop.bind(this);this.prev=performance.now();requestAnimationFrame(this._loop);
 }
 _loop(now){if(this.dead)return;if(this.isHidden&&this.isHidden()){this.prev=now;requestAnimationFrame(this._loop);return}let dt=Math.min(.033,(now-this.prev)/1000);this.prev=now;this.t+=dt;
  if(this.reduced)dt=dt; const s=this.s;
  /* respiración con variación */
  const br=Math.sin(this.t*2.3)*.012+Math.sin(this.t*.9)*.006;
  if(!this.busy){s.bsy.t=1+br;s.bsx.t=1-br*.8;}
  /* parpadeo natural, a veces doble */
  if(this.t>this.nextBlink&&this.mode!=='happy'&&this.mode!=='sad'){this.blink();if(Math.random()<.25)setTimeout(()=>this.blink(),180);this.nextBlink=this.t+2.2+Math.random()*3.8}
  /* gestos espontáneos en reposo */
  if(!this.busy&&this.t>this.nextIdle){this._idle();this.nextIdle=this.t+2.5+Math.random()*4}
  /* aleteo / saludo / golpecito */
  if(this.flap>0){this.flap-=dt;const f=Math.sin(this.t*28);s.wl.t=40+f*30;s.wr.t=-40-f*30;if(this.flap<=0){s.wl.t=0;s.wr.t=0}}
  if(this.wave>0){this.wave-=dt;const amp=Math.min(1,this.wave/0.6);s.wr.t=-95+Math.sin(this.t*13)*28*amp;if(this.wave<=0)s.wr.t=0}
  if(this.tap>0){this.tap-=dt;s.wl.t=-104-Math.max(0,Math.sin(this.t*9))*7;if(this.tap<=0)s.wl.t=0}
  if(this.tap>0){}
  let jo=0;if(this.talkT>0){this.talkT-=dt;jo=Math.abs(Math.sin(this.t*15))*(.55+.45*Math.sin(this.t*3.7));}this.jaw=(this.jaw||0)+(jo-(this.jaw||0))*Math.min(1,dt*30);
  for(const k in s)s[k].step(dt);
  /* borla: péndulo que reacciona a la aceleración de la cabeza */
  const dd=Math.max(dt,1/240),hax=((s.hx.v-(this.lastHx||0))/dd)||0, har=((s.hrot.v-(this.lastHrot||0))/dd)||0;this.lastHx=s.hx.v;this.lastHrot=s.hrot.v;
  const T=this.tas;T.v+=(-38*Math.sin(T.a*Math.PI/180)*57.3/57.3 - 2.2*T.v - hax*0.35 - har*0.6 - s.by.vel*0.05)*dt*4;T.a+=T.v*dt*4;T.a=Math.max(-70,Math.min(70,T.a));if(!isFinite(T.a)||!isFinite(T.v)){T.a=0;T.v=0}
  /* birrete lanzado con gravedad */
  const C=this.cap;if(C.free){C.vy+=900*dt;C.y+=C.vy*dt;C.r+=C.vr*dt;if(C.y>=0&&C.vy>0){C.y=0;C.free=false;C.r=0;s.cy.v=0;s.cy.kick(-180);s.crot.v=(Math.random()-.5)*20;s.bsy.kick(-1.2);s.hy.kick(160)}}
  this._render();requestAnimationFrame(this._loop)}
 _render(){const s=this.s,P=this.P,a=(e,v)=>e&&e.setAttribute('transform',v);
  a(P.body,`translate(0 ${s.by.v}) translate(200 388) rotate(${s.brot.v}) scale(${s.bsx.v} ${s.bsy.v}) translate(-200 -388)`);
  const sh=1-Math.min(.5,-s.by.v/160);a(P.shadow,`translate(200 388) scale(${sh} ${sh}) translate(-200 -388)`);P.shadow.setAttribute('opacity',sh);
  a(P.head,`translate(${s.hx.v} ${s.hy.v}) rotate(${s.hrot.v} 200 250)`);
  a(P.wingL,`rotate(${s.wl.v} 112 236)`);a(P.wingR,`rotate(${s.wr.v} 288 236)`);
  const px=s.px.v,py=s.py.v;a(P.pupL,`translate(${px} ${py})`);a(P.pupR,`translate(${px} ${py})`);
  const es=s.eyeS.v;a(P.eyeL,`translate(151 179) scale(${es}) translate(-151 -179)`);a(P.eyeR,`translate(249 179) scale(${es}) translate(-249 -179)`);
  const lid=Math.max(0,Math.min(1,s.lid.v));a(P.lidL,`translate(0 ${-64+64*lid})`);a(P.lidR,`translate(0 ${-64+64*lid})`);
  P.lidL.style.clipPath=P.lidR.style.clipPath='';
  const C=this.cap;a(P.cap,`translate(0 ${s.cy.v+C.y}) rotate(${s.crot.v+C.r} 200 112)`);
  const j=this.jaw||0;a(P.jaw,`translate(0 ${j*7})`);P.mouth.setAttribute('ry',1+j*6);
  a(P.tassel,`rotate(${this.tas.a} 200 108)`);
  const m=this.mode,R=(m==='wow'||m==='both'||m==='sad');P.happy.setAttribute('opacity',m==='happy'?1:0);P.sad.setAttribute('opacity',m==='sad'?1:0);
  P.eyeL.setAttribute('opacity',m==='happy'?0:1);P.lidL.setAttribute('opacity',m==='happy'?0:1);
  P.eyeR.setAttribute('opacity',R?1:0);P.lidR.setAttribute('opacity',R?1:0);P.wink.setAttribute('opacity',m==='normal'?1:0);}
 talk(ms){this.talkT=ms/1000}
 blink(){const l=this.s.lid;const keep=this.mode==='sad'?.45:0;l.t=1;setTimeout(()=>l.t=keep,90)}
 look(x,y){if(this.busy&&this.lockEyes)return;const m=Math.hypot(x,y)||1,r=Math.min(1,m/300)*9;this.s.px.t=x/m*r;this.s.py.t=y/m*r}
 _idle(){const s=this.s,r=Math.random();
  if(r<.35){/* mira a un lado y vuelve */const ang=Math.random()*Math.PI*2;s.px.t=Math.cos(ang)*8;s.py.t=Math.sin(ang)*6;s.hrot.t=Math.cos(ang)*4;setTimeout(()=>{if(!this.busy){s.px.t=0;s.py.t=0;s.hrot.t=0}},900+Math.random()*900)}
  else if(r<.55){/* cambia el peso de pata */const d=Math.random()<.5?-1:1;s.brot.t=d*2.5;s.hrot.t=-d*3;setTimeout(()=>{if(!this.busy){s.brot.t=0;s.hrot.t=0}},1200)}
  else if(r<.7){/* sacude las plumas */s.bsx.kick(2.2);s.wl.kick(-90);s.wr.kick(90);s.hrot.kick(40)}
  else if(r<.85){/* ladea la cabeza con curiosidad */const d=Math.random()<.5?-1:1;s.hrot.t=d*9;s.hy.t=-3;setTimeout(()=>{if(!this.busy){s.hrot.t=0;s.hy.t=0}},1400)}
  else{/* coloca las cartas */s.wl.t=-12;s.wr.t=12;setTimeout(()=>{s.wl.t=0;s.wr.t=0},380)}}
 _fx(kind,n,spread){const g=this.P.fx,cols=['#FFD34D','#FF7AA8','#7CE0FF','#9BF08A','#FFFFFF','#FFA94D'];
  for(let i=0;i<n;i++){let e;const c=cols[i%cols.length];
   if(kind==='star'&&i%3==0){e=document.createElementNS(NS,'path');e.setAttribute('d','M0 -14 L4 -4 L14 -4 L6 3 L9 13 L0 7 L-9 13 L-6 3 L-14 -4 L-4 -4 Z');e.setAttribute('fill','#FFD34D');e.setAttribute('stroke','#E09A12');e.setAttribute('stroke-width','2')}
   else if(kind==='star'){e=document.createElementNS(NS,'rect');e.setAttribute('x',-5);e.setAttribute('y',-3);e.setAttribute('width',10);e.setAttribute('height',6);e.setAttribute('rx',1.5);e.setAttribute('fill',c)}
   else if(kind==='bang'){e=document.createElementNS(NS,'path');e.setAttribute('d','M-3 -16 h6 l-1 18 h-4 z M-3 6 h6 v6 h-6 z');e.setAttribute('fill','#FFE14D');e.setAttribute('stroke','#B37400');e.setAttribute('stroke-width','1.5')}
   else{e=document.createElementNS(NS,'circle');e.setAttribute('r',5);e.setAttribute('fill','#fff');e.setAttribute('opacity','.8')}
   g.appendChild(e);const ang=-Math.PI/2+(Math.random()-.5)*spread,v=kind==='bang'?260:300+Math.random()*260;
   let x=kind==='bang'?(i?60:-60):0,y=0,vx=Math.cos(ang)*v,vy=Math.sin(ang)*v,r=0,vr=(Math.random()-.5)*900,life=0;const x0=200,y0=kind==='bang'?120:170,L=kind==='bang'?.7:1.5;
   const step=()=>{life+=1/60;vy+=(kind==='bang'?300:650)/60;vx*=.99;x+=vx/60;y+=vy/60;r+=vr/60;const sc=kind==='bang'?Math.min(1.4,life*6):1;
    e.setAttribute('transform',`translate(${x0+x} ${y0+y}) rotate(${r}) scale(${sc} ${kind==='star'&&i%3?Math.cos(life*12):sc})`);e.setAttribute('opacity',Math.max(0,1-life/L));if(life<L)requestAnimationFrame(step);else e.remove()};requestAnimationFrame(step)}}
 _done(ms){clearTimeout(this._dt);this._dt=setTimeout(()=>{const s=this.s;this.busy=0;this.mode='normal';this.lockEyes=false;s.hrot.t=0;s.hx.t=0;s.hy.t=0;s.brot.t=0;s.by.t=0;s.wl.t=0;s.wr.t=0;s.px.t=0;s.py.t=0;s.lid.t=0;s.eyeS.t=1;s.cy.t=0;s.crot.t=0;this.P.tear.setAttribute('opacity',0)},ms)}
 quick(name){const s=this.s;if(this.busy===1)return;this.busy=2;clearTimeout(this._q);
  if(name==='yay'){s.bsy.t=.9;s.bsx.t=1.08;setTimeout(()=>{this.mode='happy';s.bsy.t=1.06;s.bsx.t=.95;s.by.kick(-320);this.flap=.35},110);setTimeout(()=>{s.bsy.t=1;s.bsx.t=1},380)}
  else{this.mode='wow';s.eyeS.t=1.16;s.eyeS.kick(2);s.brot.kick(-60);s.hy.kick(-90);s.wl.kick(-120);s.wr.kick(120)}
  this._q=setTimeout(()=>{this.mode='normal';s.eyeS.t=1;if(this.busy===2)this.busy=0},650)}
 act(name){if(name==='yay'||name==='oh')return this.quick(name);this.talk({win:1400,lose:1200,think:900,hint:1000,hola:1100,wow:700}[name]||800);const s=this.s,at=(ms,f)=>setTimeout(f,ms);this.busy=1;this.flap=this.wave=this.tap=0;this.mode='normal';clearTimeout(this._dt);
  if(name==='win'){/* anticipación, salto, aleteo, birrete al aire, aterrizaje */
   s.bsy.t=.86;s.bsx.t=1.12;s.by.t=6;s.hy.t=8;
   at(160,()=>{this.mode='happy';s.bsy.t=1.1;s.bsx.t=.92;s.by.t=-70;s.by.kick(-500);this.flap=.9;this.cap.free=true;this.cap.vy=-540;this.cap.vr=(Math.random()<.5?-1:1)*520;this._fx('star',26,2.6)});
   at(520,()=>{s.by.t=0;s.bsy.t=1;s.bsx.t=1});
   at(760,()=>{s.bsy.v=.82;s.bsx.v=1.16;s.bsy.t=1;s.bsx.t=1;s.hy.kick(220)});
   at(1050,()=>{s.by.kick(-260);s.bsy.kick(-.8)});
   at(1300,()=>{s.hrot.t=-8;this.wave=1.2});this._done(2900)}
  else if(name==='lose'){/* suspiro y se desinfla */
   s.bsy.t=1.05;s.by.t=-4;s.hy.t=-4;
   at(380,()=>{this.mode='sad';s.lid.t=.45;s.bsy.t=.92;s.bsx.t=1.05;s.by.t=6;s.hy.t=14;s.hrot.t=-4;s.wl.t=-16;s.wr.t=16;s.py.t=5;s.cy.t=5;s.crot.t=-8});
   at(900,()=>{this.P.tear.setAttribute('opacity',1);const tr=this.P.tear;let y=0;const st=()=>{y+=1.6;tr.setAttribute('transform',`translate(0 ${y})`);tr.setAttribute('opacity',Math.max(0,1-y/60));if(y<60)requestAnimationFrame(st);else tr.setAttribute('transform','')};requestAnimationFrame(st)});
   at(1200,()=>s.hrot.t=4);at(1600,()=>s.hrot.t=-4);at(2000,()=>s.hrot.t=2);this._done(3200)}
  else if(name==='think'){this.lockEyes=true;
   s.hrot.t=-3;at(200,()=>{s.hrot.t=11;s.hx.t=6;s.px.t=7;s.py.t=-7;this.tap=2.2;s.brot.t=-2});
   at(1300,()=>{s.px.t=-6;s.py.t=-7});at(2000,()=>{s.px.t=7;s.py.t=-5;s.hrot.t=7});this._done(2800)}
  else if(name==='hint'){this.lockEyes=true;
   s.hrot.t=-4;s.brot.t=-3;at(180,()=>{s.brot.t=4;s.hx.t=8;s.wr.t=-82;s.px.t=9;s.py.t=3});
   at(650,()=>{s.hy.t=6});at(820,()=>{s.hy.t=-2});at(1000,()=>{s.hy.t=6});at(1180,()=>{s.hy.t=0});this._done(2200)}
  else if(name==='hola'){this.mode='both';
   s.bsy.t=.95;at(120,()=>{s.bsy.t=1.03;s.hrot.t=-9;this.wave=1.6;this.mode='happy'});at(900,()=>{this.mode='normal'});this._done(2100)}
  else if(name==='wow'){/* retrocede y abre mucho los ojos */
   s.bsy.t=.94;s.hy.t=4;
   at(90,()=>{this.mode='wow';s.eyeS.t=1.22;s.eyeS.kick(3);s.by.t=-14;s.bsy.t=1.08;s.bsx.t=.94;s.brot.t=-4;s.hy.t=-6;s.cy.kick(-520);s.crot.kick(-160);s.wl.t=-30;s.wr.t=30;this._fx('bang',2,.2)});
   at(500,()=>{s.by.t=0;s.bsy.t=1;s.bsx.t=1;s.brot.t=0});at(1200,()=>{s.eyeS.t=1});this._done(1900)}
 }
}
window.Owl=Owl;
})();
/* Búho vivo: pone el búho articulado encima de cada imagen del búho del juego (la imagen sigue debajo, invisible, para que los toques y menús funcionen igual) */
(function(){
if(!window.Owl)return;
const SKIP='.game,.gcard,.gico,.mg,.more,.party,.owlfly,.exlooks,[data-noowl]';
const live=new Map();let mainOwl=null;
function isOwlImg(im){const s=im.getAttribute('src')||'';return /buho\.png$/.test(s)&&!im.closest(SKIP)&&!(im.getAttribute('style')||'').includes('filter')&&!im.dataset.live}
const LUMO={ru:'Лумо',ja:'ルモ',ko:'루모',zh:'卢莫'};const lumoName=()=>{const l=typeof LANG!=='undefined'?LANG:'es';return LUMO[l]||'Lumo'};
const HI={es:'¡Hola! Soy Lumo, tu búho 🦉',en:'Hi! I’m Lumo, your owl 🦉',pt:'Olá! Sou o Lumo, sua coruja 🦉',it:'Ciao! Sono Lumo, il tuo gufo 🦉',fr:'Salut ! Je suis Lumo, ton hibou 🦉',de:'Hallo! Ich bin Lumo, deine Eule 🦉',nl:'Hoi! Ik ben Lumo, je uil 🦉',pl:'Cześć! Jestem Lumo, twoja sowa 🦉',ru:'Привет! Я Лумо, ваша сова 🦉',ja:'こんにちは！フクロウのルモです 🦉',ko:'안녕하세요! 부엉이 루모예요 🦉',zh:'你好！我是猫头鹰卢莫 🦉'};
const HOME='#vHome .owlwrap img,#homeQ img.owl,#welcome img.owl,.home .owlwrap img';
(function(){const st=document.createElement('style');st.textContent=`.lumoTag{position:absolute;z-index:2;transform:translate(-50%,-30%);pointer-events:none;font:900 15px/1 "Fredoka","Nunito",system-ui,sans-serif;letter-spacing:.06em;color:#3A2A08;background:linear-gradient(180deg,#FFE7A3,#F2B321);padding:5px 14px 6px;border-radius:999px;box-shadow:0 3px 0 #B9861A,0 6px 12px rgba(0,0,0,.18),inset 0 1px 0 rgba(255,255,255,.7);white-space:nowrap;animation:lumoIn .6s cubic-bezier(.3,1.6,.5,1) both .3s}@keyframes lumoIn{from{transform:translate(-50%,-30%) scale(.3);opacity:0}}`;(document.head||document.documentElement).appendChild(st)})();
function place(im,box){if(!im.isConnected){box.remove();if(box._tag)box._tag.remove();return false}
 if(box._tag){const w0=im.offsetWidth;box._tag.style.left=(im.offsetLeft+w0/2)+'px';box._tag.style.top=(im.offsetTop+im.offsetHeight*.93)+'px';box._tag.style.display=w0?'':'none';const n=lumoName();if(box._tag.textContent!==n)box._tag.textContent=n}
 const w=im.offsetWidth,h=im.offsetHeight;box.style.width=w+'px';box.style.height=h+'px';box.style.left=im.offsetLeft+'px';box.style.top=im.offsetTop+'px';const f=getComputedStyle(im).filter;if(box._f!==f){box._f=f;box.style.filter=f==='none'?'':f}return true}
function attach(im){im.dataset.live=1;const box=document.createElement('span');box.className='owlLive';box.setAttribute('aria-hidden','true');
 box.style.cssText='position:absolute;pointer-events:none;display:block;z-index:1';im.after(box);
 const par=im.parentElement;if(par&&getComputedStyle(par).position==='static'&&im.offsetParent!==par){/* se coloca respecto al mismo padre de posición que la imagen */}
 const o=new Owl(box);o.isHidden=()=>document.hidden||!im.isConnected||im.offsetWidth===0;o.im=im;
 if(im.matches(HOME)){const tg=document.createElement('span');tg.className='lumoTag';tg.textContent=lumoName();box.after(tg);box._tag=tg}
 im.style.opacity='0';live.set(im,{o,box});place(im,box);
 if(im.id==='sowl'||im.classList.contains('sowl'))mainOwl=o;
 o.vis=false;
 return o}
function sheetMood(sh){const tx=sh.textContent||'';let lt=[];try{lt=[typeof t==='function'?t('lose_t'):'',window.G&&G.loseT].filter(x=>typeof x==='string'&&x.length>2)}catch(e){}if(lt.some(x=>x&&tx.includes(x)))return 'lose';
 if(/⭐|★/.test(tx)||sh.querySelector('.starsr,.stars,.confetti'))return 'win';return 'hola'}
function scan(root){(root.querySelectorAll?root:document).querySelectorAll('img').forEach(im=>{if(isOwlImg(im)){if(im.complete&&im.naturalWidth)attach(im);else im.addEventListener('load',()=>{if(!im.dataset.live)attach(im)},{once:true})}})}
function tick(){for(const [im,{o,box}] of live){if(!place(im,box)){o.dead=true;live.delete(im);if(mainOwl===o)mainOwl=null;continue}
 const v=im.offsetWidth>0&&!document.hidden;if(v&&!o.vis){const sh=im.closest('.sheet,.ov,.modal,.winwrap,[role=dialog]');if(sh)setTimeout(()=>o.act(sheetMood(sh)),200)}o.vis=v}requestAnimationFrame(tick)}
function best(){if(mainOwl&&!mainOwl.isHidden())return mainOwl;for(const {o} of live.values())if(!o.isHidden())return o;return null}
function hook(){
 const oR=window.owlReact;if(typeof oR==='function'&&!oR._live){const f=function(c){try{oR.apply(this,arguments)}catch(e){}const o=best();if(o)o.act(c==='oh'?'oh':'yay')};f._live=1;window.owlReact=f}
 const oS=window.say;if(typeof oS==='function'&&!oS._live){const f=function(s){const r=oS.apply(this,arguments);const o=best();if(o&&s)o.talk(Math.min(1600,300+String(s).length*45));return r};f._live=1;window.say=f}
 const oW=window.owlDraw;if(typeof oW==='function'&&!oW._live){const f=function(){const r=oW.apply(this,arguments);const o=best();if(o)o.act('think');return r};f._live=1;window.owlDraw=f}
}
window.OwlLive={act:(a)=>{const o=best();if(o)o.act(a)},all:()=>[...live.values()].map(v=>v.o)};
addEventListener('pointermove',e=>{for(const {o,box} of live.values()){const r=box.getBoundingClientRect();if(!r.width)continue;o.look(e.clientX-(r.left+r.width/2),e.clientY-(r.top+r.height*.45))}},{passive:true});
addEventListener('pointerdown',e=>{for(const {o,box} of live.values()){const r=box.getBoundingClientRect();if(e.clientX>=r.left&&e.clientX<=r.right&&e.clientY>=r.top&&e.clientY<=r.bottom)o.act('yay')}},{passive:true});
function start(){scan(document);hook();try{if(!localStorage.getItem('lumoHi')){localStorage.setItem('lumoHi','1');setTimeout(()=>{try{const l=typeof LANG!=='undefined'?LANG:'es';if(typeof toast==='function')toast(HI[l]||HI.en);const o=best();if(o){o.act('hola');o.talk(1400)}}catch(e){}},2200)}}catch(e){}new MutationObserver(ms=>{for(const m of ms)for(const n of m.addedNodes)if(n.nodeType===1){if(n.tagName==='IMG'){if(isOwlImg(n))(n.complete&&n.naturalWidth)?attach(n):n.addEventListener('load',()=>{if(!n.dataset.live)attach(n)},{once:true})}else scan(n)}}).observe(document.body,{childList:true,subtree:true});requestAnimationFrame(tick)}
if(document.readyState==='loading')addEventListener('DOMContentLoaded',start);else start();
setTimeout(hook,500);
})();
