# Super Soccer: 3D arcade football
Solo vs CPU, 2 players on one screen, and online 1v1. Static site (three.js + PeerJS from CDNs), no build step.

## Run locally
`npx serve .` then open the printed URL.

## Deploy to Vercel
1. Push this folder to a GitHub repo.
2. vercel.com/new, import the repo, Framework Preset: **Other**, leave build/output blank, click Deploy.
   Or from this folder: `npm i -g vercel && vercel --prod`.

## Online play
Host picks "Host online" and shares the 4-letter code. Friend enters it and taps Join.
Uses WebRTC via PeerJS's free broker. Strict NATs or school/office networks may block it (a TURN server would fix that).

## Layout
js/sim.js rules, physics, CPU AI. js/render.js 3D scene. js/net.js online. js/main.js menu, input, HUD.
