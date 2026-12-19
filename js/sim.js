// Game rules + physics. No rendering here, so the host can run it and the guest can mirror it.
(()=>{const L=50,W=30,GW=7,GH=4,R=.8,H=[[-46,0],[-28,0],[-15,-11],[-6,10]];
class Sim{
constructor(o){this.o=o;this.score=[0,0];this.time=o.time;this.ctl=[1,1];this.ch=[0,0];this.pv=[[0,0],[0,0]];this.pl=[];
for(let t=0;t<2;t++)for(let i=0;i<4;i++)this.pl.push({t,i,x:0,z:0,vx:0,vz:0,fx:1,fz:0,cd:0,hold:0});this.place()}
place(){this.ball={x:0,y:R,z:0,vx:0,vy:0,vz:0,own:null};this.pl.forEach(p=>{const s=p.t?-1:1;p.x=H[p.i][0]*s;p.z=H[p.i][1]*s;p.vx=p.vz=0;p.fx=s;p.fz=0;p.cd=0});this.phase='kick';this.pt=2.5;this.ev=[]}
get(){const B=this.ball;return{b:[B.x,B.y,B.z],p:this.pl.map(p=>[p.x,p.z,p.fx,p.fz]),s:this.score,t:this.time,ph:this.phase,pt:this.pt,c:this.ctl,ch:this.ch}}
apply(d){const B=this.ball;[B.x,B.y,B.z]=d.b;d.p.forEach((a,i)=>{const p=this.pl[i];[p.x,p.z,p.fx,p.fz]=a});this.score=d.s;this.time=d.t;this.phase=d.ph;this.pt=d.pt;this.ctl=d.c;this.ch=d.ch}
can(p){const B=this.ball;return B.own==p||(!B.own&&Math.hypot(B.x-p.x,B.z-p.z)<2.6&&B.y<2.2)}
near(t,not){const B=this.ball;let b=null,bd=1e9;this.pl.forEach(p=>{if(p.t==t&&p.i>0&&p!=not){const d=Math.hypot(B.x-p.x,B.z-p.z);if(d<bd){bd=d;b=p}}});return b}
kick(p,pw,pa){const B=this.ball,s=p.t?-1:1;let dx=p.fx,dz=p.fz,v=20+pw*36,vy=1.5+pw*8;
if(pa){let best=null,bd=1e9;this.pl.forEach(q=>{if(q.t==p.t&&q.i>0&&q!=p){const ex=q.x-p.x,ez=q.z-p.z,d=Math.hypot(ex,ez);if((ex*dx+ez*dz)/d>.3&&d<bd){bd=d;best=q}}});
if(best){dx=best.x-p.x;dz=best.z-p.z;const d=Math.hypot(dx,dz);dx/=d;dz/=d;v=Math.min(38,12+d*1.2);if(!this.o.ai[p.t])this.ctl[p.t]=best.i}else v=22;vy=0}
else{const gx=s*L-p.x,gz=-p.z,d=Math.hypot(gx,gz);if((gx*dx+gz*dz)/d>.82){dx=gx/d;dz=gz/d}}
B.vx=dx*v;B.vz=dz*v;B.vy=vy;B.own=null;p.cd=.4;p.hold=0;this.ev.push('kick')}
phys(dt){const B=this.ball;
if(B.own){const p=B.own;if(p.cd>0||Math.hypot(B.x-p.x,B.z-p.z)>3.2)B.own=null;else{const k=Math.min(1,15*dt);B.x+=(p.x+p.fx*1.6-B.x)*k;B.z+=(p.z+p.fz*1.6-B.z)*k;B.vx=p.vx;B.vz=p.vz;B.y=R;B.vy=0;return}}
B.vy-=36*dt;B.x+=B.vx*dt;B.y+=B.vy*dt;B.z+=B.vz*dt;
if(B.y<R){B.y=R;B.vy=Math.abs(B.vy)>3?-B.vy*.5:0}
if(B.y<=R+.01){const f=Math.max(0,1-.8*dt);B.vx*=f;B.vz*=f}
if(Math.abs(B.z)>W){B.z=Math.sign(B.z)*W;B.vz*=-.7}
if(Math.abs(B.x)>L){if(!(Math.abs(B.z)<GW&&B.y<GH)){B.x=Math.sign(B.x)*L;B.vx*=-.7}
else{if(this.phase=='play'){this.score[B.x>0?0:1]++;this.phase='goal';this.pt=3;this.ev.push('goal')}if(Math.abs(B.x)>L+4){B.x=Math.sign(B.x)*(L+4);B.vx*=-.2}}}}
step(dt,inp){const B=this.ball,pl=this.pl;this.ev=[];if(this.phase=='end')return;
if(this.phase!='play'){this.pt-=dt;if(this.phase=='goal')this.phys(dt);if(this.pt<=0){if(this.phase=='goal')this.place();else{this.phase='play';this.ev.push('whistle')}}return}
this.time-=dt;if(this.time<=0){this.time=0;this.phase='end';this.ev.push('whistle');return}
for(let t=0;t<2;t++){const i=inp[t];if(!i||this.o.ai[t])continue;const c=pl[t*4+this.ctl[t]],pv=this.pv[t];
if(i.sh)this.ch[t]=Math.min(1,this.ch[t]+dt*1.3);else if(pv[0]){if(this.can(c))this.kick(c,this.ch[t],0);this.ch[t]=0}
if(i.pa&&!pv[1]){if(this.can(c))this.kick(c,0,1);else{const n=this.near(t,c);if(n)this.ctl[t]=n.i}}
if((!B.own||B.own.t!=t)&&Math.hypot(B.x-c.x,B.z-c.z)>12){const n=this.near(t);if(n)this.ctl[t]=n.i}
pv[0]=i.sh;pv[1]=i.pa}
const ch=[0,1].map(t=>{let b=null,bd=1e9;pl.forEach(p=>{if(p.t==t&&p.i>0&&!(!this.o.ai[t]&&this.ctl[t]==p.i)){const d=Math.hypot(B.x-p.x,B.z-p.z);if(d<bd){bd=d;b=p}}});return b});
pl.forEach(p=>{p.cd-=dt;const t=p.t,s=t?-1:1,ai=this.o.ai[t];let dx=0,dz=0,sp=15*(ai?this.o.lv:.9);
if(!ai&&this.ctl[t]==p.i&&p.i>0){const i=inp[t];dx=i.x;dz=i.z;sp=15.5}
else{let tx,tz;const mine=B.own==p;
if(p.i==0){const d=Math.hypot(B.x-p.x,B.z-p.z);if(d<10&&B.x*s<-(L-20)&&!(B.own&&B.own.t==t&&B.own!=p)){tx=B.x;tz=B.z}else{tx=-s*(L-3);tz=Math.max(-5.5,Math.min(5.5,B.z))}}
else if(mine){tx=s*L;tz=Math.sin(this.time*1.3+p.i)*8}
else if(ch[t]==p){tx=B.x+B.vx*.2;tz=B.z+B.vz*.2}
else{const hx=H[p.i][0]*s;tx=hx+(B.x-hx)*.45;tz=H[p.i][1]*s+B.z*.3}
if(mine){p.hold+=dt;if(p.hold>(p.i==0?.6:.5)&&(p.i==0||Math.abs(s*L-p.x)<24)){p.fz+=(Math.random()-.5)*.35;this.kick(p,p.i==0?.8:.4+Math.random()*.6,0)}}
dx=tx-p.x;dz=tz-p.z;const d=Math.hypot(dx,dz);if(d<.8)dx=dz=0;else if(d<4){dx*=d/4/d;dz*=d/4/d}else{dx/=d;dz/=d}}
const k=Math.min(1,10*dt);p.vx+=(dx*sp-p.vx)*k;p.vz+=(dz*sp-p.vz)*k;
p.x=Math.max(-L-1,Math.min(L+1,p.x+p.vx*dt));p.z=Math.max(-W,Math.min(W,p.z+p.vz*dt));
if(Math.hypot(dx,dz)>.1){const m=Math.hypot(dx,dz);p.fx=dx/m;p.fz=dz/m}});
this.phys(dt);
if(this.phase=='play'){const sp=Math.hypot(B.vx,B.vz);pl.forEach(p=>{if(p.cd<=0&&B.y<1.8&&Math.hypot(B.x-p.x,B.z-p.z)<1.9&&sp<(p.i?26:40)){
if(!B.own)B.own=p;else if(B.own.t!=p.t&&Math.random()<4*dt){B.own.cd=.6;B.own=p}}})}}}
SS.Sim=Sim;SS.C={L,W,GW,GH,R}})();
