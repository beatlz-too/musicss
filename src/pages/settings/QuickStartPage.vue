<template>
  <div class="page">
    <h1>Quick start</h1>
    <mu-code-block :content="docs" />
  </div>
</template>

<script setup lang="ts">
import MuCodeBlock from '@/components/MuCodeBlock.vue'

const docs = `
Install musicss.ui and import the stylesheet in your Vue app entry:

\`\`\`bash
npm install musicss-ui
\`\`\`

\`\`\`typescript
import { createApp } from 'vue'
import App from './App.vue'
import 'musicss-ui/dist/style.css'

createApp(App).mount('#app')
\`\`\`

That's it — all components and CSS variables are available globally. Jump into
the settings below to tailor the colours, fonts, and musical scale to your project.

| Setting | CLI command         | What it changes                        |
|---------|---------------------|----------------------------------------|
| Colors  | \`bun run colors\`  | CSS custom property values             |
| Fonts   | \`bun run font\`    | CSS font-family values                 |
| Music   | \`bun run scale\`   | The 7-note scale used for sound effects|
`
</script>

<style scoped>
.page {
  padding: 1.5rem 0.5rem 3rem;
}
</style>
