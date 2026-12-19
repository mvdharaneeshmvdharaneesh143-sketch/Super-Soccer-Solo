// Online play: WebRTC through PeerJS' free public broker, so Vercel only serves static files.
// Host runs the match and sends snapshots (~30/s). Guest sends its controls and mirrors the host.
SS.Net=(m,code,cb)=>{let conn;const n={rin:{x:0,z:0,sh:0,pa:0},f:0,q:[]};
const ready=c=>{conn=c;c.on('open',()=>cb.ready());c.on('data',d=>m=='host'?n.rin=d:cb.snap(d))},err=e=>alert('Connection problem: '+e.type);
if(m=='host'){code=Math.random().toString(36).slice(2,6).toUpperCase();const p=new Peer('ssoccer-'+code);p.on('open',()=>cb.code(code));p.on('connection',ready);p.on('error',err)}
else{const p=new Peer();p.on('open',()=>ready(p.connect('ssoccer-'+code)));p.on('error',err)}
n.snap=s=>{n.q.push(...s.ev);if(++n.f%2||!conn||!conn.open)return;const d=s.get();d.ev=n.q;n.q=[];conn.send(d)};
n.send=i=>conn&&conn.open&&conn.send(i);return n};
