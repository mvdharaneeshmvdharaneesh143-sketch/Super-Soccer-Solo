// Menu, input (keyboard + touch), sound, HUD and the main loop.
(()=>{const $=s=>document.querySelector(s),K={},TC={x:0,z:0,sh:0,pa:0},R=SS.Render($('#c'));let sim,mode,net,last=0,au;
addEventListener('keydown',e=>{K[e.code]=1;if(e.code.startsWith('Arrow')||e.code=='Space')e.preventDefault()});addEventListener('keyup',e=>K[e.code]=0);
const kb=(l,r,u,d,s,p)=>({x:!!K[r]-!!K[l],z:!!K[d]-!!K[u],sh:!!K[s],pa:!!K[p]}),
P1=()=>kb('KeyA','KeyD','KeyW','KeyS','KeyF','KeyG'),P2=()=>kb('ArrowLeft','ArrowRight','ArrowUp','ArrowDown','KeyK','KeyL'),
mine=()=>{const a=P1(),b=P2();return{x:a.x||b.x||TC.x,z:a.z||b.z||TC.z,sh:a.sh||b.sh||!!K.Space||!!TC.sh,pa:a.pa||b.pa||!!K.ShiftLeft||!!TC.pa}};
let o0;addEventListener('touchstart',e=>{for(const t of e.changedTouches)if(t.clientX<innerWidth/2&&!o0)o0=[t.clientX,t.clientY,t.identifier]},{passive:true});
addEventListener('touchmove',e=>{for(const t of e.changedTouches)if(o0&&t.identifier==o0[2]){const x=(t.clientX-o0[0])/40,z=(t.clientY-o0[1])/40,m=Math.max(1,Math.hypot(x,z));TC.x=x/m;TC.z=z/m}},{passive:true});
addEventListener('touchend',e=>{for(const t of e.changedTouches)if(o0&&t.identifier==o0[2]){o0=0;TC.x=TC.z=0}});
[['#bs','sh'],['#bp','pa']].forEach(([s,k])=>{const b=$(s);b.ontouchstart=e=>{e.preventDefault();TC[k]=1};b.ontouchend=()=>TC[k]=0});
const beep=(f,d=.08,dl=0)=>{try{au=au||new AudioContext();const o=au.createOscillator(),g=au.createGain(),t=au.currentTime+dl;o.type='square';o.frequency.value=f;g.gain.value=.04;o.connect(g);g.connect(au.destination);o.start(t);o.stop(t+d)}catch(e){}};
const fx=ev=>ev.forEach(v=>v=='kick'?beep(180,.06):v=='goal'?[523,659,784,1046].forEach((f,i)=>beep(f,.18,i*.14)):beep(1400,.4));
const start=(m,cfg)=>{mode=m;cfg=cfg||{time:+$('#mn').value*60,lv:+$('#lv').value};sim=new SS.Sim({...cfg,ai:[false,m=='solo']});$('#menu').hidden=1;$('#hud').hidden=0;if(m=='host'||m=='guest')$('#b1').hidden=0};
const online=m=>{$('#info').textContent='Connecting...';net=SS.Net(m,$('#code').value.toUpperCase(),{code:c=>$('#info').textContent='Room code: '+c+'. Send it to a friend and wait.',
ready:()=>{if(m=='host')start('host')},snap:d=>{if(!sim)start('guest',{time:120,lv:1});sim.apply(d);fx(d.ev)}})};
document.querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>{const m=b.dataset.m;m=='solo'||m=='two'?start(m):online(m)});
const hud=()=>{const s=sim,m=Math.max(0,s.time|0);$('#s0').textContent=s.score[0];$('#s1').textContent=s.score[1];$('#tm').textContent=(m/60|0)+':'+String(m%60).padStart(2,'0');
$('#msg').textContent=s.phase=='kick'?Math.ceil(s.pt):s.phase=='goal'?'GOAL!':'';$('#b0 u').style.width=s.ch[0]*100+'%';$('#b1 u').style.width=s.ch[1]*100+'%';
if(s.phase=='end'&&$('#end').hidden){$('#end').hidden=0;$('#res').textContent=s.score[0]==s.score[1]?'DRAW':s.score[0]>s.score[1]?'BLUE WINS':'WHITE WINS'}};
const loop=t=>{requestAnimationFrame(loop);const dt=Math.min(.05,(t-last)/1e3);last=t;if(!sim)return;
if(mode=='guest')net.send(mine());else{sim.step(dt,mode=='two'?[P1(),P2()]:[mine(),mode=='host'?net.rin:null]);fx(sim.ev);if(net)net.snap(sim)}
R.draw(sim,dt);hud()};requestAnimationFrame(loop);
$('#b1').hidden=1})();
