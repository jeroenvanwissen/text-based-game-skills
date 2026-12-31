import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync, readdirSync, mkdtempSync, rmSync, existsSync, writeFileSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
import {spawnSync} from 'node:child_process'
const read = p => readFileSync(p,'utf8')
const prompts = JSON.parse(read('prompts.json'))
const names = Object.keys(prompts)
test('catalogue matches disk',()=>{
  assert.equal(names.length,16)
  assert.deepEqual(readdirSync('skills').sort(),names.slice().sort())
})
for (const name of names) test(name,()=>{
  const text = read('skills/'+name+'/SKILL.md')
  const [,meta,body] = text.split('---\n')
  const [id,desc] = meta.trim().split('\n')
  assert.match(name,/^[a-z0-9]+(-[a-z0-9]+)*$/)
  assert.equal(id,'name: '+name)
  assert.ok(name.length<=64)
  assert.match(desc,/^description: "/)
  const d = JSON.parse(desc.slice(13))
  assert.ok(d.length>25 && d.length<=1024)
  assert.ok(body.includes('(references/case.md)'))
  assert.ok(read('skills/'+name+'/references/case.md').includes(prompts[name]))
})
function fixture(t) {
  const dir = mkdtempSync(join(tmpdir(),'game skills '))
  t.after(()=>rmSync(dir,{recursive:true,force:true}))
  const run = (...args)=>spawnSync(process.execPath,['install.mjs',dir,...args],{encoding:'utf8'})
  return {dir,run}
}
test('both layouts and repeat installation',t=>{
  const {dir,run}=fixture(t)
  assert.equal(run().status,0)
  assert.match(run().stdout,/ 0 files added/)
  for(const path of ['.agents','.claude']) for(const name of names)
    for(const file of ['SKILL.md','references/case.md']){
      const rel=join('skills',name,file)
      assert.equal(read(join(dir,path,rel)),read(rel))
    }
})
test('selected installation and conflict protection',t=>{
  const {dir,run}=fixture(t)
  assert.equal(run('claude','quest-designer').status,0)
  const base=join(dir,'.claude','skills')
  assert.deepEqual(readdirSync(base),['quest-designer'])
  const file=join(base,'quest-designer','SKILL.md')
  writeFileSync(file,'local changes')
  assert.match(run().stderr,/Conflict/)
  assert.equal(read(file),'local changes')
  assert.ok(!existsSync(join(dir,'.agents')))
})
test('invalid inputs',t=>{
  const {dir,run}=fixture(t)
  assert.equal(run('other').status,2)
  assert.match(run('codex','../bad').stderr,/Unknown skill/)
  assert.deepEqual(readdirSync(dir),[])
})

test('README covers the complete release',()=>{
  const doc = read('README.md')
  const pkg = JSON.parse(read('package.json'))
  assert.equal(pkg.version,'1.1.0')
  assert.ok(doc.includes('v'+pkg.version))
  for (const name of names)
    assert.ok(doc.includes('['+name+'](skills/'+name+'/SKILL.md) | '+prompts[name]+' |'),name)
})

test('each boundary defines scope and constraints within its own folder',()=>{
  const scopes = new Set()
  for (const name of names) {
    const text = read('skills/'+name+'/SKILL.md')
    const sections = text.split('## Responsibility boundaries\n\n')
    assert.equal(sections.length,2,name)
    const paragraphs = sections[1].split('\n## Method')[0].trim().split('\n\n')
    assert.equal(paragraphs.length,2,name)
    assert.ok(paragraphs.every(p=>p.length>40),name)
    scopes.add(paragraphs[0])
    const example = read('skills/'+name+'/references/case.md')
    assert.match(example,/## Prompt[\s\S]+## Example[\s\S]+## Regression challenge\s+\S/)
    const content = text+'\n'+example
    for (const other of names)
      if (other!==name) assert.ok(!content.includes(other),name)
    for (const link of content.matchAll(/\]\(([^)]+)\)/g))
      assert.equal(link[1],'references/case.md',name)
  }
  assert.equal(scopes.size,names.length)
})

test('each new entry installs independently in Codex',t=>{
  for (const name of ['game-narrative-designer','interactive-fiction-designer','game-lore-designer','dialogue-designer']) {
    const {dir,run}=fixture(t)
    assert.equal(run('codex',name).status,0)
    assert.deepEqual(readdirSync(join(dir,'.agents','skills')),[name])
    assert.ok(!existsSync(join(dir,'.claude')))
  }
})

test('upgrade recognises original instructions and protects local edits',t=>{
  const {dir,run}=fixture(t)
  const legacy=Object.keys(JSON.parse(read('v1.0.0-checksums.json')))
  assert.equal(legacy.length,12)
  assert.equal(run('both',...legacy).status,0)
  const file=(target,name)=>join(dir,target,'skills',name,'SKILL.md')
  for (const target of ['.agents','.claude']) for (const name of legacy) {
    const path=file(target,name)
    writeFileSync(path,read(path).replace(/## Responsibility boundaries[\s\S]*?(?=## Method)/,''))
  }
  const last=file('.claude',legacy.at(-1))
  const original=read(last)
  writeFileSync(last,original+'local edit')
  assert.match(run('--upgrade').stderr,/Conflict/)
  assert.equal(read(last),original+'local edit')
  assert.doesNotMatch(read(file('.agents',legacy[0])),/Responsibility boundaries/)
  writeFileSync(last,original)
  assert.match(run().stderr,/Conflict/)
  const result=run('--upgrade')
  assert.equal(result.status,0,result.stderr)
  assert.match(result.stdout,/16 files added, 24 updated/)
  assert.match(run('--upgrade').stdout,/0 files added, 0 updated/)
  for(const target of ['.agents','.claude']) for(const name of names)
    assert.equal(read(file(target,name)),read('skills/'+name+'/SKILL.md'))
})
