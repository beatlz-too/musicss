import { readFileSync, writeFileSync } from 'fs'
import { resolve } from 'path'

const VARIABLES_PATH = resolve(import.meta.dir, '../src/css/variables.css')

const FONT_KEYS = ['special', 'main']

function usage() {
  console.log('Usage: bun run font [key=value ...]')
  console.log()
  console.log('Available keys:', FONT_KEYS.join(', '))
  console.log()
  console.log('Examples:')
  console.log("  bun run font special=\"'Fira Code', monospace\"")
  console.log("  bun run font main=\"'Inter', sans-serif\"")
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
  if (!FONT_KEYS.includes(key)) {
    console.error(`Unknown font key: "${key}". Valid keys: ${FONT_KEYS.join(', ')}`)
    process.exit(1)
  }
  updates[key] = value
}

let css = readFileSync(VARIABLES_PATH, 'utf8')

for (const [key, value] of Object.entries(updates)) {
  const varName = `--font-${key}`
  css = css.replace(new RegExp(`(${varName}:\\s*)(.+?)(;)`), `$1${value}$3`)
}

writeFileSync(VARIABLES_PATH, css)

console.log('Updated fonts:')
for (const [key, value] of Object.entries(updates)) {
  console.log(`  --font-${key}: ${value}`)
}
