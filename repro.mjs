// Builds the same project from the same directory, spelled with a lowercase and an uppercase
// drive letter, and reports how many copies of `axios` end up in the bundle.
import { spawnSync } from 'node:child_process'
import { readdirSync, readFileSync, readlinkSync } from 'node:fs'
import { join } from 'node:path'

const dir = import.meta.dirname
const version = (pkg) => JSON.parse(readFileSync(join(dir, 'node_modules', pkg, 'package.json'), 'utf8')).version
console.log(`vite ${version('vite')}, axios ${version('axios')}, node ${process.version}`)
console.log(`node_modules/linked-dep -> ${readlinkSync(join(dir, 'node_modules/linked-dep'))}`)

for (const drive of [dir[0].toLowerCase(), dir[0].toUpperCase()]) {
  const cwd = drive + dir.slice(1)
  const build = spawnSync('npx vite build', { cwd, shell: true, encoding: 'utf8' })
  if (build.status !== 0) throw new Error(build.stdout + build.stderr)

  const assets = join(cwd, 'dist', 'assets')
  const bundle = readdirSync(assets).find((f) => f.endsWith('.js'))
  const code = readFileSync(join(assets, bundle), 'utf8')
  // axios keeps its version in a string constant (lib/env/data.js): one occurrence per copy
  const copies = code.split(`"${version('axios')}"`).length - 1
  const size = (Buffer.byteLength(code) / 1024).toFixed(0)
  const run = spawnSync(process.execPath, [join(assets, bundle)], { encoding: 'utf8' })

  console.log(`cwd ${cwd}: ${copies} cop${copies === 1 ? 'y' : 'ies'} of axios (${size} kB), ${(run.stdout + run.stderr).trim()}`)
}
