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
  assert.equal(names.length,12)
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
