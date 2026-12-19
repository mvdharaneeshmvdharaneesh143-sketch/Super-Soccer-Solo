// Three.js scene: pitch, goals, boards, players, ball, broadcast-style camera.
SS.Render=cv=>{const T=THREE,{L,W,GW,GH}=SS.C,r=new T.WebGLRenderer({canvas:cv,antialias:true}),sc=new T.Scene(),cam=new T.PerspectiveCamera(48,1,1,400);
sc.background=new T.Color(0x04233f);sc.add(new T.HemisphereLight(0xffffff,0x336644,.95));const dl=new T.DirectionalLight(0xffffff,.5);dl.position.set(20,40,25);sc.add(dl);
const bx=(w,h,d,x,y,z,c)=>{const m=new T.Mesh(new T.BoxGeometry(w,h,d),new T.MeshLambertMaterial({color:c}));m.position.set(x,y,z);sc.add(m);return m};
const c=document.createElement('canvas');c.width=1024;c.height=614;const g=c.getContext('2d');
for(let i=0;i<10;i++){g.fillStyle=i%2?'#1f9d55':'#27ad60';g.fillRect(i*102.4,0,103,614)}
g.strokeStyle='#fff';g.lineWidth=5;g.strokeRect(8,8,1008,598);g.beginPath();g.moveTo(512,8);g.lineTo(512,606);g.stroke();g.beginPath();g.arc(512,307,70,0,7);g.stroke();
g.strokeRect(8,307-133,164,266);g.strokeRect(852,307-133,164,266);g.strokeRect(8,307-72,60,144);g.strokeRect(956,307-72,60,144);
const pit=new T.Mesh(new T.PlaneGeometry(L*2,W*2),new T.MeshLambertMaterial({map:new T.CanvasTexture(c)}));pit.rotation.x=-Math.PI/2;sc.add(pit);
const out=new T.Mesh(new T.PlaneGeometry(400,300),new T.MeshLambertMaterial({color:0x0f6b45}));out.rotation.x=-Math.PI/2;out.position.y=-.05;sc.add(out);
bx(L*2+8,2,1,0,1,-W-.5,0x0b5fd1);bx(L*2+8,2,1,0,1,W+.5,0x17c964);
[-1,1].forEach(s=>{const e=(W-GW)/2;[-1,1].forEach(q=>bx(1,2,e,s*(L+.5),1,q*(GW+e/2),q>0?0x1f8bff:0xffffff));
[-1,1].forEach(q=>bx(.5,GH,.5,s*L,GH/2,q*GW,0xffffff));bx(.5,.5,GW*2,s*L,GH,0,0xffffff);bx(.3,GH,GW*2,s*(L+4),GH/2,0,0xcfd8e8).material.transparent=true;});
const body=new T.CylinderGeometry(.6,.7,1.7,12),head=new T.SphereGeometry(.5,12,8),ring=new T.RingGeometry(1.1,1.4,24);
const P=SS.pm=[];for(let k=0;k<8;k++){const t=k>3?1:0,gk=k%4==0,gr=new T.Group();
gr.add(Object.assign(new T.Mesh(body,new T.MeshLambertMaterial({color:gk?(t?0x22d3a0:0xff9d00):t?0xf2fff8:0x1f8bff})),{position:new T.Vector3(0,1,0)}));
gr.add(Object.assign(new T.Mesh(head,new T.MeshLambertMaterial({color:0xf2c9a0})),{position:new T.Vector3(0,2.2,0)}));
gr.add(Object.assign(new T.Mesh(new T.BoxGeometry(.5,.3,.7),new T.MeshLambertMaterial({color:0x111111})),{position:new T.Vector3(0,.2,.7)}));
const rg=new T.Mesh(ring,new T.MeshBasicMaterial({color:0xb6ff3b,side:T.DoubleSide}));rg.rotation.x=-Math.PI/2;rg.position.y=.08;gr.add(rg);gr.ring=rg;sc.add(gr);P.push(gr)}
const ball=new T.Mesh(new T.SphereGeometry(.8,16,12),new T.MeshLambertMaterial({color:0xffffff})),sh=new T.Mesh(new T.CircleGeometry(.8,16),new T.MeshBasicMaterial({color:0,transparent:true,opacity:.35}));
sh.rotation.x=-Math.PI/2;sc.add(ball,sh);let cx=0;
const rs=()=>{r.setSize(innerWidth,innerHeight,false);cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix()};addEventListener('resize',rs);rs();
return{draw(s,dt){const k=Math.min(1,15*dt),B=s.ball;
s.pl.forEach((p,i)=>{const m=P[i];m.position.x+=(p.x-m.position.x)*k;m.position.z+=(p.z-m.position.z)*k;m.rotation.y=Math.atan2(p.fx,p.fz);
m.position.y=Math.abs(Math.sin(performance.now()/70+i))*.25*Math.min(1,Math.hypot(p.x-m.position.x,p.z-m.position.z)*6);m.ring.visible=s.ctl[p.t]==p.i&&p.i>0&&!s.o.ai[p.t]});
const q=Math.min(1,25*dt);ball.position.x+=(B.x-ball.position.x)*q;ball.position.y+=(B.y-ball.position.y)*q;ball.position.z+=(B.z-ball.position.z)*q;
ball.rotation.x+=B.vz*dt*.5;ball.rotation.z-=B.vx*dt*.5;sh.position.set(ball.position.x,.06,ball.position.z);
cx+=(Math.max(-30,Math.min(30,ball.position.x*.75))-cx)*Math.min(1,4*dt);const f=Math.max(1,1.3/cam.aspect);
cam.position.set(cx,30*f,36*f);cam.lookAt(cx,0,3);r.render(sc,cam)}}};
