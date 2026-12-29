// Pune at dusk. One tower per repository. No external assets or scripts in the generated SVG.
const W = 1280
const H = 394
const bottom = 291
const range = (n, fn) => Array.from({length: n}, (_,i)=>fn(i)).join('')
const rect = (x,y,w,h,c,attr='') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}"${attr}/>`
const path = (d,c,attr='') => `<path fill="${c}" d="${d}"${attr}/>`
const at = (x,y,s) => `<g transform="translate(${x} ${y})">${s}</g>`
const use = (id,x,y,attr='') => `<use xlink:href="#${id}" x="${x}" y="${y}"${attr}/>`
function random(seed) {
  let state = seed >>> 0
  return n => {
    state = (Math.imul(1664525,state) + 1013904223) >>> 0
    return Math.floor((state/4294967296) * n)
  }
}

export const lights = {
 JavaScript:'#ffdd86', TypeScript:'#82e4ff', 'C++':'#ff9f99', Python:'#90f4c3',
 HTML:'#ff9d62', CSS:'#f7aee9', 'C#':'#b6c4ff', Ruby:'#ff8493', Java:'#ffb367',
 Kotlin:'#dfb5ff', MDX:'#c1cafa'
}
function defs(){
 return `<defs>
 <linearGradient id="sky" x2="0" y2="1">
  <stop stop-color="#171343"/><stop offset=".21" stop-color="#342775"/>
  <stop offset=".33" stop-color="#7746a4"/><stop offset=".46" stop-color="#e87c9e"/>
  <stop offset=".6" stop-color="#ffb67d"/><stop offset="1" stop-color="#ffcc85"/>
 </linearGradient>
 <linearGradient id="lake" x2="0" y2="1"><stop stop-color="#493772"/><stop offset="1" stop-color="#181439"/></linearGradient>
 <radialGradient id="haze"><stop stop-color="#ffbaa3" stop-opacity=".68"/><stop offset="1" stop-color="#fa797e" stop-opacity="0"/></radialGradient>
 <radialGradient id="shine"><stop stop-color="#fffad7" stop-opacity=".65"/><stop offset="1" stop-color="#ffb787" stop-opacity="0"/></radialGradient>
 <radialGradient id="fire"><stop stop-color="#ff9d22"/><stop offset="1" stop-color="#ff9410" stop-opacity="0"/></radialGradient>
 <pattern id="dither" patternUnits="userSpaceOnUse" width="4" height="4"><path fill="#ffddd2" opacity=".06" d="M0 0h1v1H0zM2 2h1v1H2z"/></pattern>
 <g id="light"><path fill="#fff5d3" d="M0-6h2v5h5v2H2v5H0V1h-5v-2h5z"/></g>
 <g id="lamp"><circle fill="url(#fire)" r="26" opacity=".58"/>
   <path fill="#f19045" d="M-7-10h14v2h2v13h-2v4H-7V5h-2V-8h2Z"/>
   <path fill="#ffe79c" d="M-6-8H6V6H-6Z"/><path fill="#fffbe0" d="M-3-7H3V4H-3Z"/>
   <path fill="#ff755c" d="M-5 8H5v3H-5zM-1 11H1v6H-1z"/>
 </g>
 <g id="coach">
   <path fill="#131231" d="M0 1h107v25H0z"/>
   <path fill="#e9cbfb" d="M1 3h105V21H1z"/>
   <path fill="#982e86" d="M1 16h105v5H1z"/>
   <path fill="#f88462" d="M2 15h103v2H2z"/>
   <path fill="#7765ac" d="M11 0h86v3H11z"/>
   ${[6,36,51,81].map(x=>at(x,6,rect(0,0,13,8,'#291a4b')+rect(1,1,10,5,'#ffbc68')+rect(1,1,5,5,'#fff1ac'))).join('')}
   ${[22,66,95].map(x=>at(x,5,rect(0,0,9,16,'#544683')+rect(1,1,3,6,'#f6ac85')+rect(5,1,3,6,'#ffdfac'))).join('')}
 </g>
 <g id="pine"><path d="M-3 1v-19h-9v-7h-6v-8h6v-7h4v-5h4v-6h7v7h6v7h6v7h4v8h-8v7H4V1Z" fill="#161439"/></g>
 <style>
 @keyframes ride{0%{transform:translateX(-915px)}100%{transform:translateX(1285px)}}
 @keyframes bob{0%,100%{transform:translateY(3px)}50%{transform:translateY(-5px)}}
 @keyframes shimmer{0%,100%{opacity:.28}50%{opacity:1}}
 .train{animation:ride 37s linear -22s infinite}.blink{animation:shimmer 3s ease-in-out infinite}
 .lantern{animation:bob 6s ease-in-out infinite}
 @media(prefers-reduced-motion:reduce){svg *{animation:none!important}}
 </style>
 </defs>`
}
function hills(seed,y,color){
 const rnd=random(seed)
 let d=`M0 ${H}V${y}`,current=y
 for(let x=0;x<=W+4;x+=4){
  const level= Math.round(y + 17*Math.sin(x/94+seed)+10*Math.cos(x/47+seed*2)+ 5*Math.cos(x/22) + rnd(4))
  const v=level-current
  d+=v?`h4v${v}`:'h4'
  current=level
 }
 return path(d+`V${H}Z`,color)
}
function sky(){
 const rnd=random(43925)
 const sparks=range(135,()=>{const x=rnd(W),y=8+rnd(141)
  return rnd(10)===0?use('light',x,y,` class="blink" style="animation-delay:-${rnd(30)/10}s"`):rect(x,y,2,rnd(3)+1,'#fff5de',` opacity=".${3+rnd(7)}"`)
 })
 const clouds=range(20,i=>{
   const x=rnd(1500)-200, y=63+rnd(127),w=50+rnd(98),c=y<102?'#a686cf':'#f899b2'
   const mass=range(9,()=>rect(rnd(w),-rnd(9)*2,14+rnd(49),5+rnd(5),c))
   const edge=rect(25,7,w,2,'#ffc5b5')+rect(w+49,2,28,2,'#ffa4af')
   return `<g opacity=".${1+i%3}" transform="translate(${x} ${y})">${mass}${edge}</g>`
 })
 const moon=at(961,61,`<circle r="112" fill="url(#shine)" opacity=".5"/>
 <path fill="#ffecb6" d="M-14-37H14V-34H22V-30H27V-25H32V-20H35V-12H38V12H35V20H32V25H27V30H22V34H14V37H-14V34H-22V30H-27V25H-32V20H-35V12H-38V-12H-35V-20H-32V-25H-27V-30H-22V-34H-14Z"/>
 <path fill="#fffbde" d="M-32-12h4v-8h5v-6h10v-5H8v3h-15v6h-10v6h-4v6h-6v18h-5Z"/>
 <path fill="#ffd496" d="M16-13h8v7h-8zM-15 9h12v4h-12zM2 19h9v6H2Z"/>`)
 return rect(0,0,W,H,'url(#sky)')+`<ellipse cx="475" cy="240" rx="589" ry="158" fill="url(#haze)"/>`+sparks+moon+clouds+rect(0,0,W,H,'url(#dither)')+
  hills(7,188,'#ad689b')+hills(12,213,'#724789')+hills(22,232,'#483470')
}

function towers(repos){
 const pitch=W/Math.max(1,repos.length)
 const width=Math.max(18,Math.min(64,Math.floor(pitch)-1))
 return repos.map((repo,i)=>{
   const x=i*pitch+Math.max(0,(pitch-width-1)/2),rand=random(repo.id),color=lights[repo.language]||'#dfdcff'
   const h=40+Math.min(137,Math.round(Math.log2(repo.size+1)*6.5))
   const w=width,left=Math.max(3,Math.round(w*.2)),right=Math.max(2,Math.floor(w*.11))
   const wall=['#2b2053','#252150','#352869','#2e275d'][rand(4)]
   const top=rect(0,0,w,h,wall)+rect(0,0,left,h,'#17183b')+rect(w-right,0,right,h,'#6c447e')+rect(-1,-3,w+2,4,'#211a4b')+rect(1,-4,w-1,1,'#db83a6')
   const t=rand(4)
   let roof=''
   if(t===0) roof=rect(w*.43,-21,2,18,'#1f1847')+rect(w*.33,-13,w*.34,2,'#1f1847')+rect(w*.33,-10,w*.34,2,'#1f1847')+rect(w*.43-1,-24,4,4,'#ff8296',' class="blink"')
   if(t===1) roof=rect(3,-10,w*.64,8,'#2c204e')+rect(6,-15,w*.32,6,'#493362')
   if(t===2) roof=rect(3,-16,Math.max(4,w-7),10,'#2a214c')+rect(5,-17,w*.43,2,'#4f316e')+rect(5,-7,2,5,'#211a4b')+rect(w-7,-7,2,5,'#211a4b')
   const panes=['','','','']
   for(let y=6;y<h-5;y+=8){
     for(let j=left+2;j<w-right-2;j+=6){
       const mode=rand(13),bin=mode<6?0:mode<9?1:mode<12?2:3
       panes[bin]+=`M${j} ${y}h4v5h-4Z`
     }
   }
   const windows=path(panes[0],'#544578')+path(panes[1],color,' opacity=".51"')+path(panes[2],color)+path(panes[3],color,` class="blink" style="animation-delay:-${rand(29)/10}s;animation-duration:${rand(5)+5}s"`)
   return `<g id="plot-${i+1}" transform="translate(${+x.toFixed(2)} ${bottom-h}) scale(${Math.min(1,pitch/(w+1)).toFixed(4)} 1)">${top}${roof}${windows}</g>`
 }).join('')
}
function waterfront(){
 const rnd=random(247)
 const water=rect(0,bottom,W,H-bottom,'url(#lake)')+range(390,()=>{
   const y=bottom+rnd(H-bottom)
   return rect(rnd(W),y,rnd(27)+2,rnd(2)+1,['#8e64ac','#e4808d','#7667b4','#ffbb84'][rnd(4)],` opacity=".${rnd(4)+1}"`)
 })
 const reflections=range(34,()=>{const x=rnd(W);return range(7,j=>rect(x-rnd(7),329+j*8,3+rnd(12),1+rnd(2),j%2?'#ed848d':'#ffcc8f',' opacity=".31"'))})
 const shadows=range(20,i=>at(i*74-28,324,rect(0,0,14,54,'#161334')+rect(-6,0,26,7,'#211641')+rect(-6,48,26,5,'#171435')+rect(0,56,16,3,'#21173f')+rect(-5,62,20,2,'#201638')))
 const rail=rect(0,308,W,6,'#211b40')+rect(0,315,W,3,'#b76686')+rect(0,318,W,9,'#211b40')+shadows
 const wires=range(11,i=>at(i*133-2,307,rect(0,-54,3,54,'#191638')+rect(-6,-51,25,3,'#191638')+`<path d="M0-50Q67-31 133-50M0-42Q67-34 133-42" stroke="#21183e" stroke-width="2" fill="none"/>`))
 const train=at(0,282,`<g class="train" style="transform:translateX(345px)">${range(5,i=>use('coach',i*109,0))}
  <path fill="#ffd7be" d="M542 3h6v5h5v6h3v7h-14Z"/><path d="M544 7h4v4h4v4h-8Z" fill="#251d4a"/><circle cx="556" cy="18" r="16" fill="url(#shine)"/><path fill="#ffe6b8" d="M556 17l75 13h-75Z" opacity=".28"/>
 </g>`)
 const trees=range(35,i=>{const x= i<15?rnd(130):W-rnd(185);return at(x,409-rnd(24),`<g transform="scale(${(rnd(18)+9)/10})">${use('pine',0,0)}</g>`)})
 return water+reflections+wires+rail+train+trees
}
function lanterns(count){
 return range(Math.min(24,count),i=>{
   const x=72+(i*293)%1140, y=41+((i*41)%73)
   const dx=i%4===3?84:0
   return at(x+dx,y,`<g class="lantern" style="animation-delay:-${i%6}s">${use('lamp',0,0)}</g>`)
 })
}
export function city(repos,visitors){
 return `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-labelledby="title desc">
 <title id="title">Pune after hours</title>
 <desc id="desc">${repos.length} public repositories drawn as towers by the river, in creation order. A train crosses the bridge. ${visitors} guestbook visitors.</desc>
 ${defs()}
 <g shape-rendering="crispEdges">${sky()}${towers(repos)}${waterfront()}${lanterns(visitors)}</g>
</svg>
`
}
