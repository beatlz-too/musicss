<template>
  <div class="page">
    <h1>Get started</h1>
    <mu-code-block :content="installDocs" />
  </div>
</template>

<script setup lang="ts">
import MuCodeBlock from '@/components/MuCodeBlock.vue'

const installDocs = `
Install via npm (or bun, pnpm, yarn):

\`\`\`bash
npm install musicss-ui
\`\`\`

Import the stylesheet and components in your Vue app entry:

\`\`\`typescript
import { createApp } from 'vue'
import App from './App.vue'
import 'musicss-ui/dist/style.css'

createApp(App).mount('#app')
\`\`\`

Then use any component in your templates:

\`\`\`html
<mu-button>Click me</mu-button>

<mu-card topic="Hello">
  <template #title>My card</template>
  <template #body>Card content goes here.</template>
</mu-card>
\`\`\`

To customise the colour palette or scale, use the config scripts:

\`\`\`bash
# Change the primary colour
bun run colors primary="#ff0000"

# Switch to a different scale
bun run scale C major
\`\`\`
`
</script>

<style scoped>
.page {
  padding: 1.5rem 0.5rem 3rem;
}
</style>
