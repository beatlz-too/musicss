<template>
  <div class="mu-codeblock" v-html="rendered" />
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { marked, type RendererObject } from 'marked'
import hljs from 'highlight.js'

const props = defineProps<{ content: string }>()

const raw = computed(() => dedent(props.content))

// Remove the common leading indentation introduced by JS template literals.
function dedent(str: string): string {
  const lines = str.split('\n')
  const nonEmpty = lines.filter(l => l.trim().length > 0)
  if (nonEmpty.length === 0) return str
  const indent = Math.min(...nonEmpty.map(l => l.match(/^(\s*)/)?.[1].length ?? 0))
  return lines.map(l => l.slice(indent)).join('\n').trim()
}

// ── marked config ─────────────────────────────────────────────────────────────

const renderer: RendererObject = {
  code({ text, lang }) {
    const language = lang && hljs.getLanguage(lang) ? lang : 'plaintext'
    const highlighted = hljs.highlight(text, { language }).value
    const label = lang ? `<span class="mu-codeblock__lang">${lang}</span>` : ''
    return `<div class="mu-codeblock__block">${label}<pre><code class="hljs language-${language}">${highlighted}</code></pre></div>`
  },
}

marked.use({ renderer })

const rendered = computed(() => marked.parse(raw.value) as string)
</script>

<style>
/* Un-scoped so hljs class styles reach the injected HTML */

.mu-codeblock {
  font-family: var(--font-main);
  font-size: 0.8rem;
  color: var(--color-light);
  line-height: 1.6;
}

.mu-codeblock__block {
  position: relative;
  background: #0d0d0d;
  border-radius: 0.375rem;
  border: 1px solid #2a2a2a;
  overflow: hidden;
  margin: 0.75rem 0;
}

.mu-codeblock__lang {
  display: block;
  background: #1a1a1a;
  border-bottom: 1px solid #2a2a2a;
  padding: 0.25rem 0.875rem;
  font-size: 0.7rem;
  color: var(--color-secondary);
  letter-spacing: 0.05em;
  text-transform: lowercase;
}

.mu-codeblock__block pre {
  margin: 0;
  padding: 1rem;
  overflow-x: auto;
}

.mu-codeblock__block code {
  font-family: var(--font-main);
  font-size: 0.8rem;
  line-height: 1.6;
}

/* Prose elements */
.mu-codeblock p {
  margin: 0.5rem 0;
}

.mu-codeblock code:not(.hljs) {
  background: #1a1a1a;
  border: 1px solid #2a2a2a;
  border-radius: 0.2rem;
  padding: 0.1em 0.35em;
  font-size: 0.85em;
}

/* ── highlight.js token colours (hand-tuned to the library palette) ───────── */

.hljs { background: transparent; color: #dbdbdb; }

.hljs-comment,
.hljs-quote       { color: #555; font-style: italic; }

.hljs-keyword,
.hljs-selector-tag,
.hljs-built_in    { color: #b574f2; }       /* primary purple  */

.hljs-string,
.hljs-attr        { color: #b5f44a; }       /* success green   */

.hljs-number,
.hljs-literal     { color: #f4d35e; }       /* warning yellow  */

.hljs-title,
.hljs-section,
.hljs-name        { color: #119da4; }       /* secondary teal  */

.hljs-type,
.hljs-class .hljs-title { color: #dccfec; }

.hljs-variable,
.hljs-template-variable { color: #dbdbdb; }

.hljs-addition    { color: #b5f44a; }
.hljs-deletion    { color: #ca054d; }

.hljs-emphasis    { font-style: italic; }
.hljs-strong      { font-weight: bold; }
</style>
