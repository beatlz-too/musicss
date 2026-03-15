<template>
  <div class="page">
    <h1>Fonts</h1>
    <mu-code-block :content="docs" />

    <div class="font-demos mt-2">
      <div v-for="font in fonts" :key="font.variable" class="font-demo">
        <code class="font-demo__var">{{ font.variable }}</code>
        <p class="font-demo__sample" :style="{ fontFamily: `var(${font.variable})` }">
          {{ font.value || font.variable }}
        </p>
        <code class="font-demo__meta">{{ font.desc }}</code>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import MuCodeBlock from '@/components/MuCodeBlock.vue'
import { useConfig } from '@/composables/useConfig'

const { fonts } = useConfig()

const docs = computed(() => {
  const fontBlock = fonts.value
    .map(f => `  ${f.variable}: ${f.value || "'...'"};`)
    .join('\n')
  return `
musicss.ui uses two font roles. Both are loaded from Google Fonts by default.

\`\`\`css
:root {
${fontBlock}
}
\`\`\`

Override either with the \`font\` script:

\`\`\`bash
bun run font special="'Fira Code', monospace"
bun run font main="'Inter', sans-serif"

# Both at once
bun run font special="'Press Start 2P', cursive" main="'VT323', monospace"
\`\`\`

Available keys: \`special\`, \`main\`.

The script patches \`src/css/variables.css\` in place. If you switch away from a
Google Font, remember to remove or replace the \`@import\` lines in \`src/css/main.css\`.
`
})
</script>

<style scoped>
.page {
  padding: 1.5rem 0.5rem 3rem;
}

.font-demos {
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
}

.font-demo {
  flex: 1;
  min-width: 16rem;
  background: var(--color-dark);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 0.375rem;
  padding: 1.25rem;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.font-demo__var {
  font-size: 0.7rem;
  color: var(--color-secondary);
}

.font-demo__sample {
  font-size: 2.5rem;
  margin: 0;
  color: var(--color-light);
  line-height: 1.1;
}

.font-demo__sample--special {
  font-family: var(--font-special);
}

.font-demo__sample--main {
  font-family: var(--font-main);
}

.font-demo__meta {
  font-size: 0.7rem;
  color: var(--color-light);
  opacity: 0.5;
}
</style>
