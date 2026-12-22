// Publish only reviewed, regular Git blobs. Never package a checkout or an installation directory.
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { mkdirSync, writeFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { runInNewContext } from 'node:vm'

const repo = fileURLToPath(new URL('../../', import.meta.url))
const source = '🆕新系统配置/官网/'
const assets = ['index.html','style.css','Words.js','app.js','Scene.runtime.js','Preview.png','Vendor/LICENSE']
const git = (args,input) => execFileSync('git',args,{cwd:repo,input,maxBuffer:8*1024*1024})
const entries = git(['ls-files','--stage','-z','--',source]).toString().split('\0').filter(Boolean)
const index = new Map(entries.map(row=>{
  const [mode,sha,stage] = row.slice(0,row.indexOf('\t')).split(' ')
  const path = row.slice(row.indexOf('\t')+1)
  assert.equal(stage,'0',path)
  return [path,{mode,sha}]
}))
assert(index.size,'Missing website')
const attr = git(['check-attr','--cached','-z','--stdin','jobs-pages'],[...index.keys()].join('\0')+'\0').toString().split('\0')
const publish = []
for(let i=0;i<attr.length-1;i+=3) if(attr[i+2]==='set') publish.push(attr[i])
assert.deepEqual(publish.sort(),assets.map(file=>source+file).sort(),'Public files must match the allowlist')
const blobs = new Map()
for(const file of assets) {
  const {mode,sha} = index.get(source+file)
  assert.equal(mode,'100644','Expected a regular file: '+file)
  const blob = git(['cat-file','blob',sha])
  assert(blob.length && !blob.toString('utf8',0,80).includes('git-lfs.github.com/spec'),file)
  blobs.set(file,blob)
}
const html = blobs.get('index.html').toString()
assert(html.includes('<h1') && html.includes('src="./Scene.runtime.js"'))
assert.equal((html.match(/<button(?: aria-pressed="true")?>[a-zA-Z]+<\/button>/g)||[]).length,8)
for (const [,url] of html.matchAll(/(?:src|href)="([^"]+)"/g)) {
  if (url.startsWith('#')) assert(html.includes('id="'+url.slice(1)+'"'),url)
  else if (url.startsWith('./')) assert(blobs.has(url.slice(2)),url)
  else assert(url.startsWith('https://github.com/JobsKits/JobsConfigOS') || url==='https://jobskits.github.io/',url)
}
for (const [link] of html.matchAll(/<a [^>]*href="https:[^>]+>/g)) {
  assert(link.includes('target="_blank"') && link.includes('rel="noopener'),link)
}
const {keys,words} = runInNewContext(blobs.get('Words.js').toString()+'\n;({keys,words})',{}, {timeout:1000})
assert.equal(Object.keys(words).length,10)
for (const [lang,text] of Object.entries(words)) {
  assert.equal(text.split('|').length,keys.length,lang)
  assert(text.split('|').every(word=>word.trim()),lang)
}
for(const [,key] of html.matchAll(/data-(?:word|label)="([^"]+)"/g)) assert(keys.includes(key),key)
assert(process.argv[2],'Pass a new output directory')
const destination = resolve(process.argv[2])
mkdirSync(destination)
for (const [file,data] of blobs) {
  const output = join(destination,file)
  mkdirSync(dirname(output),{recursive:true})
  writeFileSync(output,data,{flag:'wx'})
}
console.log('GitHub Pages:',source,blobs.size,'static files')
