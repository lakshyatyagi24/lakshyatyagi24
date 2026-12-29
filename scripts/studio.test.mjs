import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, existsSync } from 'node:fs'
import { build, guestCount, paged, select } from './refresh.mjs'
import { city } from './skyline.mjs'
import { drive, programs, render } from './coffee-run.mjs'

const root=new URL('../',import.meta.url)
const read=p=>readFileSync(new URL(p,root),'utf8')
const readme=read('README.md')
const repo={id:12,owner:{login:'lakshyatyagi24'},private:false,fork:false,name:'demo',
            size:70,language:'C++',created_at:'2021-05-04T16:07:00Z',stargazers_count:1,forks_count:2}
const issue={state:'open',title:'[Guestbook] A hello',user:{id:517,type:'User'}}
test('only unique owned, public, non-fork projects make it onto the map',()=>{
 const older={...repo,id:21,name:'old_demo',created_at:'2020-01-01T00:00:00Z'}
 const rows=[repo,repo,older,{...repo,id:31,private:true},{...repo,id:32,fork:true},
             {...repo,id:33,private:undefined},{...repo,id:34,name:'LakshyaTyagi24'},
             {...repo,id:35,owner:{login:'other'}}]
 assert.deepEqual(select(rows),[older,repo])
 assert.throws(()=>select([{...repo,name:'<script>'}]))
 assert.throws(()=>select([{...repo,size:-1}]))
})
test('one lantern per human with an open guestbook issue',()=>{
 assert.equal(guestCount([issue,issue,{...issue,title:'[guestbook] Hi',user:{id:2,type:'User'}},
 {...issue,user:{type:'Bot',id:3}}, {...issue,state:'closed',user:{type:'User',id:4}},
 {...issue,pull_request:{},user:{type:'User',id:5}},
 {...issue,title:'hello [Guestbook]',user:{type:'User',id:6}}]),2)
 assert.equal(guestCount([]),0)
 const full=city([repo],27)
 assert.equal(full.match(/class="lantern"/g).length,24)
 assert.match(full,/27 guestbook visitors/)
 assert.ok(!full.includes('A hello'))
})
test('generated data is stable and markdown is isolated from repository input',()=>{
 const entries=build([{...repo,language:'A|B <b>C</b>'}],1,readme)
 const updated=entries.get('README.md')
 assert.match(updated,/\*\*1\*\* repo  ·  \*\*1\*\* star  ·  \*\*2\*\* forks  ·  \*\*1\*\* guest/)
 assert.equal(entries.get('assets/studio/pune.svg').match(/id="plot-\d+"/g).length,1)
 assert.doesNotMatch(entries.get('CITY.md'),/A\|B|<b>/)
 assert.equal(build([repo],1,updated).get('README.md'),updated)
 assert.throws(()=>build([],0,readme))
 assert.throws(()=>build([repo],0,'no markers'))
 assert.throws(()=>build([repo],0,readme+readme))
})
test('pagination continues past page one and rejects failed or malformed results',async()=>{
 const calls=[]
 const data=await paged('/users/test/repos',{},async url=>{
   const page=new URL(url).searchParams.get('page')
   calls.push(page)
   return {ok:true,json:async()=>page==='1'?Array(100).fill(repo):[repo]}
 })
 assert.equal(data.length,101)
 assert.deepEqual(calls,['1','2'])
 await assert.rejects(paged('/test',{},async()=>({ok:false,status:403})))
 await assert.rejects(paged('/test',{},async()=>({ok:true,json:async()=>({})})))
 await assert.rejects(paged('https://example.com/test',{}))
})
test('all three programs have distinct endings and one reaches the drink',()=>{
 const results=Object.values(programs).map(drive)
 assert.deepEqual(results.map(r=>r.result),['tape','coffee','fern'])
 assert.deepEqual(results[1].frames.at(-1),{key:'S',x:5,y:0,facing:0})
 assert.equal(drive('D').result,'edge')
 assert.equal(drive('USU').result,'short')
 assert.throws(()=>drive('X'))
 for(const keys of Object.values(programs)) assert.ok(readme.includes(keys.split('').join(' ')))
})
test('every game visual matches the simulator and contains a still fallback',()=>{
 for(const [name,keys] of Object.entries({board:null,...programs})){
   const svg=read(`assets/studio/coffee-${name}.svg`)
   assert.equal(render(keys),svg)
   assert.ok(svg.includes('prefers-reduced-motion'))
   if(keys)assert.ok(svg.includes('id="route"'))
 }
})
test('local links, accessible descriptions and all disclosure pairs are present',()=>{
 for(const a of readme.matchAll(/<img [^>]+>/g)){
   const src=a[0].match(/src="([^"]+)"/)[1]
   assert.ok(existsSync(new URL(src,root)),src)
   assert.match(a[0],/alt="[^"]+"/)
   assert.doesNotMatch(read(src),/<script\b|<foreignObject\b|\bonload=/i)
 }
 for(const m of readme.matchAll(/\]\(([\w./-]+\.md)\)/g)) assert.ok(existsSync(new URL(m[1],root)))
 assert.equal((readme.match(/<details>/g)||[]).length,(readme.match(/<\/details>/g)||[]).length)
 assert.ok(readme.includes('## Pune after hours')&&readme.includes('## Drive my first robot'))
})

