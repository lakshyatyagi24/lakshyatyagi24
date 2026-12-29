// The GitHub Actions job has no third-party runtime dependencies.
import { readFileSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import { city } from './skyline.mjs'

const owner='lakshyatyagi24'
const origin=`https://github.com/${owner}`
const marker=/<!-- skyline:begin -->[\s\S]*?<!-- skyline:end -->/g
const dataSource='https://api.github.com'
const maxPages=100
const pageSize=100

export async function paged(path,params,request=fetch){
  const url=new URL(path,dataSource)
  if(url.origin!==dataSource) throw new Error('Unexpected API origin')
  url.search=new URLSearchParams({...params,per_page:pageSize})
  const headers={Accept:'application/vnd.github+json','User-Agent':'lakshyatyagi24-profile'}
  if (process.env.GITHUB_TOKEN) headers.Authorization=`Bearer ${process.env.GITHUB_TOKEN}`
  const all=[]
  for(let page=1;page<=maxPages;page++){
    url.searchParams.set('page',page)
    const response=await request(url.toString(),{headers,redirect:'error',signal:AbortSignal.timeout(25_000)})
    if (!response.ok) throw new Error(`GitHub returned ${response.status} at page ${page}`)
    const rows=await response.json()
    if (!Array.isArray(rows)) throw new Error('Unexpected response')
    all.push(...rows)
    if(rows.length<pageSize) return all
  }
  throw new Error('Stopped before publishing a partial response')
}

export function guestCount(rows){
  const authors=new Set()
  for(const r of rows){
    if(r.state!=='open'||r.pull_request||r.user?.type!=='User'||!Number.isSafeInteger(r.user.id))continue
    if(typeof r.title==='string'&&/^\[guestbook\](?:\s|$)/i.test(r.title)) authors.add(r.user.id)
  }
  return authors.size
}
const validInt=x=>Number.isSafeInteger(x)&&x>=0
export function select(rows){
  const repos=new Map()
  for(const r of rows){
    if(r.private!==false||r.fork!==false||r.owner?.login?.toLowerCase()!==owner)continue
    if(typeof r.name!=='string'||!/^[a-z0-9_.-]+$/i.test(r.name)||/^\.{1,2}$/.test(r.name)) throw new Error('Unexpected repository name')
    if(r.name.toLowerCase()===owner)continue
    if(![r.id,r.size,r.forks_count,r.stargazers_count].every(validInt)||!Number.isFinite(Date.parse(r.created_at))) throw new Error('Incomplete public metadata')
    if(r.language!=null&&typeof r.language!=='string') throw new Error('Invalid language')
    repos.set(r.id,r)
  }
  return [...repos.values()].sort((a,b)=>Date.parse(a.created_at)-Date.parse(b.created_at)||a.id-b.id)
}
function escapeCell(s){
  return s.replace(/[&<>|\x60\\\[\]*_\r\n]/g,c=>'&#'+c.charCodeAt(0)+';')
}
function total(repos,field){return repos.reduce((n,r)=>n+r[field],0)}
function count(n,unit){return `**${n}** ${unit}${n===1?'':'s'}`}
export function build(repos,guests,readme){
  if(!repos.length) throw new Error('No public repositories. Retaining the previous skyline.')
  if(readme.match(marker)?.length!==1) throw new Error('The skyline must have exactly one stats region')
  const stats=[count(repos.length,'repo'),count(total(repos,'stargazers_count'),'star'),count(total(repos,'forks_count'),'fork')]
  if(guests>0)stats.push(count(guests,'guest'))
  const line=stats.join('  ·  ')
  const rows=repos.map((r,i)=>`| ${i+1} | [${escapeCell(r.name)}](${origin}/${encodeURIComponent(r.name)}) | ${r.created_at.slice(0,10)} | ${escapeCell(r.language||'—')} | ${r.size} | ${r.stargazers_count} | ${r.forks_count} |`)
  const guide=`# The skyline index

[Back to the workbench](README.md)

![Pune at dusk, with one tower per public repo](assets/studio/pune.svg)

${line}

Read the buildings from left to right. GitHub's reported repository size sets each height on a logarithmic scale. The window colours follow the main language. Gold marks JavaScript, blue marks TypeScript, mint marks Python and coral marks C++. Pale lavender marks projects without a primary language or a dedicated colour.

Each unique visitor with an open public issue whose title starts with \`[Guestbook]\` lights a paper lantern on the next refresh. Only the first 24 lanterns fit on screen. The count includes everyone. Closing your last note removes your lantern at the next refresh.

| Tower | Repository | Created | Language | Size (KiB) | Stars | Forks |
| ---: | :--- | :--- | :--- | ---: | ---: | ---: |
${rows.join('\n')}

Only public, non-fork repositories owned by [${owner}](${origin}) are included. The profile repository itself is excluded. [View the generator](scripts/refresh.mjs)
`
  return new Map([
    ['assets/studio/pune.svg',city(repos,guests)],
    ['CITY.md',guide],
    ['README.md',readme.replace(marker,`<!-- skyline:begin -->\n${line}\n<!-- skyline:end -->`)]
  ])
}
export function publishFiles(repositories,issues){
  const root=new URL('../',import.meta.url)
  const files=build(select(repositories),guestCount(issues),readFileSync(new URL('README.md',root),'utf8'))
  for(const [path,data] of files)writeFileSync(new URL(path,root),data)
}
if(process.argv[1]&&pathToFileURL(resolve(process.argv[1])).href===import.meta.url){
  const repos=await paged(`/users/${owner}/repos`,{type:'owner',sort:'full_name',direction:'asc'})
  const issues=await paged(`/repos/${owner}/${owner}/issues`,{state:'open',sort:'created',direction:'asc'})
  publishFiles(repos,issues)
}
