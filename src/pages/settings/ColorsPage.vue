<template>
  <div class="page">
    <h1>Colors</h1>
    <mu-code-block :content="docs" />

    <div class="swatches mt-2">
      <div v-for="color in colors" :key="color.variable" class="swatch grid-col-3">
        <div class="swatch__color" :style="{ background: color.value }" />
        <code class="swatch__name">{{ color.variable }}</code>
        <code class="swatch__hex">{{ color.value }}</code>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import MuCodeBlock from '@/components/MuCodeBlock.vue'
import { useConfig } from '@/composables/useConfig'

const { colors } = useConfig()

const docs = computed(() => {
  const colorBlock = colors.map(c => `  ${c.variable}: ${c.value};`).join('\n')
  return `
musicss.ui ships with a fixed set of eight semantic colour tokens. Their names
never change — only the values do.

\`\`\`css
:root {
${colorBlock}
}
\`\`\`

Override any value with the \`colors\` script. Pass one or more \`key=value\` pairs:

\`\`\`bash
bun run colors primary="#ff0000"
bun run colors dark="#000" light="#fff" primary="#b574f2"
\`\`\`

Available keys: \`background\`, \`dark\`, \`light\`, \`primary\`, \`secondary\`, \`success\`, \`danger\`, \`warning\`.

The script patches \`src/css/variables.css\` in place — commit the result to version-control
so your overrides are permanent.
`
})
</script>

<style scoped>
.page {
  padding: 1.5rem 0.5rem 3rem;
}

.swatches {
  display: grid;
  grid-template-columns: repeat(12, 1fr);
}

.swatch {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
}

.swatch__color {
  width: 100%;
  height: 3rem;
  border-radius: 0.375rem;
  border: 1px solid rgba(255, 255, 255, 0.1);
}

.swatch__name,
.swatch__hex {
  font-size: 0.65rem;
  color: var(--color-light);
  opacity: 0.7;
  word-break: break-all;
}
</style>
