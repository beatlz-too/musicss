import { readFileSync, writeFileSync } from 'fs'
import { resolve } from 'path'

const VARIABLES_PATH = resolve(import.meta.dir, '../src/css/variables.css')

const COLOR_KEYS = ['background', 'dark', 'light', 'primary', 'secondary', 'success', 'danger', 'warning']

function usage() {
  console.log('Usage: bun run colors [key=value ...]')
  console.log()
  console.log('Available keys:', COLOR_KEYS.join(', '))
  console.log()
  console.log('Examples:')
  console.log('  bun run colors primary="#ff0000"')
  console.log('  bun run colors dark="#000" light="#fff" primary="#b574f2"')
  process.exit(0)
}

const args = process.argv.slice(2)

if (args.length === 0 || args.includes('--help') || args.includes('-h')) {
  usage()
}

const updates: Record<string, string> = {}

for (const arg of args) {
  const eq = arg.indexOf('=')
  if (eq === -1) {
    console.error(`Invalid argument: "${arg}" — expected key=value`)
    process.exit(1)
  }
  const key = arg.slice(0, eq).trim()
  const value = arg.slice(eq + 1).replace(/^["']|["']$/g, '')
  if (!COLOR_KEYS.includes(key)) {
    console.error(`Unknown color key: "${key}". Valid keys: ${COLOR_KEYS.join(', ')}`)
    process.exit(1)
  }
  updates[key] = value
}

let css = readFileSync(VARIABLES_PATH, 'utf8')

for (const [key, value] of Object.entries(updates)) {
  const varName = `--color-${key}`
  css = css.replace(new RegExp(`(${varName}:\\s*)(.+?)(;)`), `$1${value}$3`)
}

writeFileSync(VARIABLES_PATH, css)

console.log('Updated colors:')
for (const [key, value] of Object.entries(updates)) {
  console.log(`  --color-${key}: ${value}`)
}
