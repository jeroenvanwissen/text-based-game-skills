import {readFileSync, lstatSync, realpathSync, mkdirSync, writeFileSync, renameSync} from 'node:fs'
import {createHash, randomUUID} from 'node:crypto'
import {join, dirname} from 'node:path'
import {fileURLToPath} from 'node:url'

const root = dirname(fileURLToPath(import.meta.url))
const prompts = JSON.parse(readFileSync(join(root, 'prompts.json')))
const args = process.argv.slice(2)
const upgrade = args.includes('--upgrade')
const [project, agent = 'both', ...selection] = args.filter(arg => arg !== '--upgrade')
const previous = upgrade ? JSON.parse(readFileSync(join(root, 'v1.0.0-checksums.json'))) : {}
const targets = {both:['.agents','.claude'], codex:['.agents'], claude:['.claude']}
if (!project || !Object.hasOwn(targets, agent)) {
  console.error('Usage: node install.mjs <existing-project> [both|codex|claude] [skill ...] [--upgrade]')
  process.exit(2)
}
const dest = realpathSync(project)
const names = selection.length ? [...new Set(selection)] : Object.keys(prompts)
const pending = []
const stat = p => lstatSync(p, {throwIfNoEntry:false})

// Preflight every target before creating anything.
for (const name of names) {
  if (!Object.hasOwn(prompts,name) || !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(name))
    throw Error('Unknown skill ' + name)
  for (const target of targets[agent]) {
    const base = join(dest,target,'skills',name)
    for (const path of [join(dest,target),dirname(base),base,join(base,'references')]) {
      const current = stat(path)
      if (current && !current.isDirectory()) throw Error('Expected regular directory ' + path)
    }
    for (const rel of ['SKILL.md','references/case.md']) {
      const bytes = readFileSync(join(root,'skills',name,rel))
      const file = join(base,rel)
      const current = stat(file)
      if (!current) pending.push({file,bytes})
      else {
        const original = current.isFile() && readFileSync(file)
        if (original && bytes.equals(original)) continue
        if (!original || rel !== 'SKILL.md' || !previous[name] ||
            createHash('sha256').update(original).digest('hex') !== previous[name])
          throw Error('Conflict, review existing file ' + file)
        pending.push({file,bytes,original})
      }
    }
  }
}
let updated = 0
for (const {file,bytes,original} of pending) {
  mkdirSync(dirname(file),{recursive:true})
  if (original) {
    if (!lstatSync(file).isFile() || !original.equals(readFileSync(file)))
      throw Error('File changed during upgrade ' + file)
    const temp = file + '.' + randomUUID() + '.tmp'
    writeFileSync(temp,bytes,{flag:'wx'})
    renameSync(temp,file)
    updated++
  } else {
    writeFileSync(file,bytes,{flag:'wx'})
  }
}
console.log(names.length,'skills checked for',agent,'in',dest,'—',
  pending.length - updated,'files added,',updated,'updated')
