// Three programs for a keypad robot. Run with Node 20+ to regenerate the README game.
import { writeFileSync } from 'node:fs'
import { pathToFileURL } from 'node:url'
import { resolve } from 'node:path'

export const programs = {
  amber: 'UULUURUUUS',
  violet: 'UULURUULURUS',
  mint: 'UULURUUULUS'
}
const obstacles = new Map([['3,0','tape'],['5,1','fern'],['1,1','books'],['3,2','keyboard']])
const offsets = [[1,0],[0,1],[-1,0],[0,-1]]
export function drive(keys){
  let x=0, y=2, facing=0
  const frames=[{x,y,facing}]
  for (const key of keys){
    if (!'UDRLS'.includes(key)) throw new Error('Unexpected key')
    const frame = {key,x,y,facing}
    if (key==='S') return {frames:[...frames,frame],result:x===5&&y===0?'coffee':'short'}
    if (key==='L' || key==='R') facing = (facing+(key==='L'?3:1))%4
    if (key==='U'||key==='D') {
      const [dx,dy]=offsets[facing], dir=key==='U'?1:-1
      const nextX=x+dx*dir, nextY=y+dy*dir
      const hit = obstacles.get([nextX,nextY].join(',')) || (nextX<0||nextX>5||nextY<0||nextY>2?'edge':null)
      if(hit) return {frames:[...frames,{...frame,hit}],result:hit}
      x=nextX
      y=nextY
    }
    frames.push({key,x,y,facing})
  }
  return {frames,result:'short'}
}

// Small square-pixel alphabet. Dashes separate scan lines.
const glyphs = {
 A:'01110-10001-10001-11111-10001-10001-10001', B:'11110-10001-10001-11110-10001-10001-11110',
 C:'01111-10000-10000-10000-10000-10000-01111', D:'11110-10001-10001-10001-10001-10001-11110',
 E:'11111-10000-10000-11110-10000-10000-11111', F:'11111-10000-10000-11110-10000-10000-10000',
 G:'01111-10000-10000-10111-10001-10001-01110', H:'10001-10001-10001-11111-10001-10001-10001',
 I:'11111-00100-00100-00100-00100-00100-11111', J:'00111-00010-00010-00010-00010-10010-01100',
 K:'10001-10010-10100-11000-10100-10010-10001', L:'10000-10000-10000-10000-10000-10000-11111',
 M:'10001-11011-10101-10101-10001-10001-10001', N:'10001-11001-11001-10101-10011-10011-10001',
 O:'01110-10001-10001-10001-10001-10001-01110', P:'11110-10001-10001-11110-10000-10000-10000',
 Q:'01110-10001-10001-10001-10101-10010-01101', R:'11110-10001-10001-11110-10100-10010-10001',
 S:'01111-10000-10000-01110-00001-00001-11110', T:'11111-00100-00100-00100-00100-00100-00100',
 U:'10001-10001-10001-10001-10001-10001-01110', V:'10001-10001-10001-10001-10001-01010-00100',
 W:'10001-10001-10001-10101-10101-11011-10001', X:'10001-10001-01010-00100-01010-10001-10001',
 Y:'10001-10001-01010-00100-00100-00100-00100', Z:'11111-00001-00010-00100-01000-10000-11111',
 '!':'1-1-1-1-1-0-1', ' ':'000'
}
function type(text,x,y,unit,fill){
 let d='', cursor=0
 for(const l of text){
   const rows=glyphs[l].split('-')
   rows.forEach((row,j)=>{for(const m of row.matchAll(/1+/g)) d+=`M${cursor+m.index} ${j}h${m[0].length}v1h-${m[0].length}Z`})
   cursor+=rows[0].length+1
 }
 return `<path fill="${fill}" transform="translate(${x} ${y}) scale(${unit})" d="${d}"/>`
}
const palette = {k:'#13112f',n:'#26204d',b:'#55418b',v:'#957be5',p:'#ef9dcc',m:'#ff6e81',c:'#66ede2',s:'#36aaa7',d:'#296274',w:'#fff9dd',e:'#ffdd9d',y:'#ffb951',o:'#ef7236',r:'#ab4143',t:'#6a333e',l:'#9ee89f',g:'#4caf83',h:'#25746b',i:'#335580',u:'#a8b8f7',a:'#ebedff'}
function sprite(lines,scale=4){
 const paths={}
 for(const [j,line] of lines.entries()){
   for(const m of line.matchAll(/([a-z])\1*/g)){
     const c=m[1]
     if(!palette[c]) throw new Error('Invalid pixel '+c)
     paths[c]=(paths[c]||'')+`M${m.index} ${j}h${m[0].length}v1h-${m[0].length}Z`
   }
 }
 const w=Math.max(...lines.map(r=>r.length))
 return `<g transform="translate(${-w*scale/2} ${-lines.length*scale/2}) scale(${scale})">${Object.entries(paths).map(([c,d])=>`<path d="${d}" fill="${palette[c]}"/>`).join('')}</g>`
}
const bot = [
 '.....kk...........', '....kyok..........', '.....kk...........', '.....kt...........',
 '...kkkkkkkkkkkk...', '..kwwwwwwwwweeek..', '.kwweeeeeeeeeeeek.', '.kweeyykkkkkkkkkk.',
 '.kweoykknnnnnnnnk.', '.kyroyknnccnnccnk.', '.kykoyknnccnnccnk.', '.kyroyknnccnnccnk.',
 '.keyyykknnnnnnnnk.', '..keeyeekkkkkkkk..', '...kkkkkkkkkkkk...', '..knnbbkwwwwyknk..',
 '.kbnkbkkyyyyokkbk.', '.kvkbnkweeeeykknk.', '.kbnnbkrooorrknbk.', '..knnkkkkkkkknnk..',
 '...kkk.......kk...'
]
const mug=[
 '............kkk..','...........kmmmk.','..........kmpkk..','..........kmk....','.....kkkkkmkkkk..',
 '....kwwwwpwwweek.','...kewaaaaawwwyek','..kwwwwwwwwwwwwyk','..kkkkkkkkkkkkkkk',
 '...kaewyyweeeeyk.','...kuyeooooeyork.','...kuwootrrtyork.','...kuwyoorrryork.',
 '...kuyeoooooyork.','....kwsrrrrrsck..','....kccccccccck..','....kccsaaascck..',
 '....kcsawwwasck..','....kccccccccck..','.....kuwwwwwek...','.....kkkkkkkkk...'
]
const fern=[
 '.......kkk.......','......klggk..kkk.','..kkk..klghkklgk.','.klggk..kghklghk.',
 '.kkllgk.kghkghk..','...kklgkkhkhgkkk.','..kkkklgkgklggggk','..kglggghglkkhhkk',
 '..kkhhkgghk.khk..','....kkkghgkkkk...','...kyyyyyyyyok...','...koooooooork...',
 '...kkkkkkkkkkk...','....keooooork....','....kyoooorrk....','.....kyooork.....','.....kkkkkkk.....'
]
const tape=[
 '..kkkkkkkkkkkkk..','.kvvvvvvvvvvvvbk.','.kvwwwwwwwwwwybk.','.kvwkkwwwwkkkkbk.',
 '.kvmmmmmmmmmmmbk.','.kppkkkkkkkkkppk.','.kvknwnbubnwnkvk.','.kvknknnunknnkvk.',
 '.kvknwnbubnwnkvk.','.kvvkkkkkkkkkvbk.','.kvvvvvvvvvvvvvk.','.kbkbbuuuuubbkbk.',
 '.kbbbbbbbbbbbbbk.','..kkkkkkkkkkkkk..'
]
const books=[
 '....kkkkkkkkkkk..','...kcccccccccck..','...kseeeeeeeekk..','...ksewwwwwwwwk..','..kkkkkkkkkkkkk..',
 '..kppppppppppppk.','.kmmmmmmmmmmmrrk.','.kewwwwwwwwwwrrk.','.kyyyyyyyyyyyrrk.','.kmmmmmmmmmmmmmk.',
 '..kkkkkkkkkkkkk..','..kvvvvvvvvvvvvbk','..kbnwwwwwwwwwknk','..kbnwwwwwwwwwknk','..kvvvvvvvvvvvvbk','...kkkkkkkkkkkkk.'
]
const keyboard=[
 '...kkkkkkkkkkkkkkkk..','..kwwwwwwwwwwwwweeek.','..kwuvuvuvuvuvuvuyek.','..kwibibibibibibonrk.',
 '.kwwvuvuvuvuvuvuyerk.','.kwbibibibibibibrbrk.','.kwwuvuvuvuvuvuvyyrk.','kwvibibibibibibiorrk.',
 'kwvvbwwwwwwwbuvvyrk..','keeeeeeeeeeeeeeeyrk..','krrroooooooooorrrk...','.kkkkkkkkkkkkkkkk....'
]
const iconDefs=Object.entries({bot,mug,books,fern,tape,keyboard}).map(([key,lines])=>
  `<g id="${key}">${sprite(lines,key==='bot'?3.5:key==='mug'?3.5:4)}</g>`).join('')
const use=(key,x=0,y=0,extra='')=>`<use xlink:href="#${key}" x="${x}" y="${y}" ${extra}/>`
const square=(x,y,w,h,color,extra='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${color}" ${extra}/>`
const floor=(x,y)=>[494+90*x,89+90*y]
const spot=(x,y)=>floor(x,y).join(' ')
function board(){
 let svg=''
 for(let y=0;y<3;y++)for(let x=0;x<6;x++){
  const [X,Y]=floor(x,y), item=obstacles.get(x+','+y),goal=x===5&&y===0, start=x===0&&y===2
  const bg=goal?'#834f55':start?'#2c5f71':item?'#302448':(x+y)%2?'#453d74':'#3f396e'
  const border=goal?'#ffb457':start?'#70ecd6':item?'#514062':'#61548c'
  svg+=`<g transform="translate(${X} ${Y})">
  <path d="M-42-36h5v-5h74v5h5v73h-5v5h-74v-5h-5Z" fill="${bg}"/>
  <path d="M-41 32v-68h5v-5h72v5h5v14" fill="none" stroke="${border}" stroke-width="3"/>
  <path d="M-37 39h74" stroke="#221c46" stroke-width="4"/>
  ${item||goal?`<ellipse cx="1" cy="27" rx="33" ry="8" fill="#18112e" opacity=".62"/>`:square(-3,-3,6,6,'#756899')}
  ${item?use(item):''}${goal?`<g class="float">${use('mug')}<path d="M-30-33v14m-7-7h14M31 10v15m-7-7h14" stroke="#fff1af" stroke-width="4"/></g>`:''}
  </g>`
 }
 return svg
}
function heading(a,b){
 const line=(w,x,y,u)=>type(w,x+5,y+11,u,'#110f2c')+type(w,x+3,y+6,u,'#b94d67')+type(w,x,y,u,'url(#gold)')
 return line(a,49,72,Math.min(10,352/(a.length*6-1)))+line(b,49,162,Math.min(10,352/(b.length*6-1)))
}
function plates(){
 let skyline='', stars=''
 for(let i=0;i<26;i++){
  const x=i*18,h=13+((i*71+13)%41)
  skyline+=square(x,358-h,18,h,'#211a46')
  for(let j=0;j<3;j++){
    if((j+2*i)%3) skyline+=square(x+4+6*(j%2),364-h+(j*8),3,4,(i+j)%4?'#785384':'#ffad81')
  }
 }
 for(let i=0;i<66;i++){
   const x=(i*227+23)%432,y=(i*131+6)%317
   if((x>36&&x<380&&y>=58&&y<=237)||(x>30&&x<415&&y>=243&&y<=308)) continue
   stars+=square(x,y,3,3,i%2?'#d1afe5':'#ffffff')
 }
 return stars+skyline
}
function movement(frames){
 const last=frames.at(-1)
 const percent=i=> Number((i/(frames.length-1)*73).toFixed(2))
 const pos=f=>{const [x,y]=floor(f.x,f.y);return `transform:translate(${x}px,${y-3}px)`}
 const move=frames.map((f,i)=>`${percent(i)}%{${pos(f)}}`).join('')+`100%{${pos(last)}}`
 const angle=frames.map((f,i)=>`${percent(i)}%{transform:rotate(${90*f.facing}deg)}`).join('')
 const scale=frames.map((f,i)=>`${percent(i)}%{transform:scaleX(${f.facing===2?-1:1})}`).join('')
 // The underlying path and final pose remain useful when animation is disabled.
 const trail=frames.map((f,i)=>`${i?'L':'M'}${spot(f.x,f.y)}`).join('')
 const moved=f=>(f.key==='U'||f.key==='D')&&!f.hit
 const count=frames.filter(moved).length
 const progress=frames.map((f,i)=>`${percent(i)}%{stroke-dashoffset:${(count-frames.slice(0,i+1).filter(moved).length)*90}}`).join('')
 const css=`@keyframes drive{${move}}@keyframes heading{${angle}}@keyframes face{${scale}}@keyframes draw{${progress}}
 #rover{animation:drive 8s ease-in-out infinite}#bearing{animation:heading 8s steps(1) infinite}#face{animation:face 8s steps(1) infinite}#route{animation:draw 8s ease-in-out infinite}`
 return {css,trail,length:count*90,pose:pos(last),angle:last.facing*90}
}

export function render(keys){
 const session=keys?drive(keys):null
 const win=session?.result==='coffee'
 const [top,bottom]=!session?['COFFEE','RUN']:win?['COFFEE','SECURED!']:session.result==='tape'?['TAPE','JAM!']:['FERN','AHEAD!']
 const color=win?'#80ffe6':'#ffbc75'
 const {css,trail,length,pose,angle}=movement(session?.frames||[{x:0,y:2,facing:0},{x:0,y:2,facing:0}])
 const desc=session?`Program ${keys}. ${win?'Reached the glass and stopped.':session.result==='tape'?'The cassette blocks the way.':'The fern blocks the way.'}`:'Six columns and three rows. Robot starts bottom left facing right. Coffee top right. Blocked squares are D1, B2, F2 and D3.'
 const outcome=session?`<path id="route" d="${trail}" fill="none" stroke="${color}" stroke-linecap="round" stroke-linejoin="round" stroke-width="8" stroke-dasharray="${length}"/>`:''
 return `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="1040" height="358" viewBox="0 0 1040 358" role="img" aria-labelledby="t d">
<title id="t">${top} ${bottom}</title><desc id="d">${desc}</desc>
<defs>
 <linearGradient id="night" x2="0" y2="1"><stop stop-color="#19184b"/><stop offset=".5" stop-color="#35266a"/><stop offset="1" stop-color="#b4598b"/></linearGradient>
 <linearGradient id="gold" x2="0" y2="1"><stop stop-color="#fffee3"/><stop offset=".5" stop-color="#ffdf93"/><stop offset=".51" stop-color="#ffbd6a"/><stop offset="1" stop-color="#fc8753"/></linearGradient>
 <pattern id="lines" width="5" height="4" patternUnits="userSpaceOnUse"><path d="M0 3h5" stroke="#090627" opacity=".09"/></pattern>
 <style>
 @keyframes float{0%,100%{transform:translateY(1px)}50%{transform:translateY(-3px)}}
 .float{animation:float 2.7s ease-in-out infinite}
 @keyframes look{0%,100%{transform:translateX(2px)}50%{transform:translateX(10px)}}
 .go{animation:look 1.45s ease-in-out infinite}
 ${session?css:''}
 @media(prefers-reduced-motion:reduce){svg *{animation:none!important}}
 </style>${iconDefs}
</defs>
<rect width="1040" height="358" fill="url(#night)"/>
<g shape-rendering="crispEdges">
${plates()}
${heading(top,bottom)}
${!session?`<path d="M278 169h16v8h8v-8h16v8h8v16h-8v8h-8v8h-8v8h-8v-8h-8v-8h-8v-8h-8v-16h8z" fill="#ff8c99"/><path d="M278 177h8v8h-8z" fill="#fff0b3"/>`:''}
${type(keys||'KEYPAD BOT',51,264,keys?4:4.5,session?color:'#b9fff2')}
<rect x="423" y="20" width="592" height="324" rx="24" fill="#110e2c"/>
<rect x="423" y="16" width="592" height="321" rx="24" fill="#54488a" stroke="#17112f" stroke-width="5"/>
<rect x="431" y="24" width="576" height="305" rx="19" fill="#292348" stroke="#9880c9" stroke-width="3"/>
<rect x="440" y="34" width="558" height="286" rx="10" fill="#1f183c"/>
${board()}${outcome}
<g id="rover" style="${pose}">
<ellipse cy="32" rx="31" ry="7" fill="#16102a" opacity=".64"/>
<g id="face"><g class="${session?'':'float'}">${use('bot')}</g></g>
<g id="bearing" style="transform:rotate(${angle}deg)"><g class="${session?'':'go'}"><path d="M35 -12h7v6h7v5h6v6h-6v5h-7v6h-7v-7h5v-5h5v-3h-5v-5h-5z" fill="#fff6a8" stroke="#25122c" stroke-width="2"/></g></g>
</g>
</g><rect width="1040" height="358" fill="url(#lines)"/>
</svg>`
}
if (process.argv[1]&&pathToFileURL(resolve(process.argv[1])).href===import.meta.url) {
 for(const [name,keys] of Object.entries({board:null,...programs})){
   writeFileSync(new URL(`../assets/studio/coffee-${name}.svg`,import.meta.url),render(keys))
 }
}
