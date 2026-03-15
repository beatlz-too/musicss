<template>
  <div class="page">
    <h1>Colors</h1>

    <p>
      musicss.ui ships with a fixed set of eight semantic colour tokens. Their names never change —
      only the values do.
    </p>

    <div class="swatches mt-2">
      <div v-for="gray in grays" :key="gray.variable" class="swatch grid-col-4">
        <div class="swatch__color" :style="{ background: gray.value }" />
        <code class="swatch__name">{{ gray.variable }}</code>
        <code class="swatch__hex">{{ gray.value }}</code>
      </div>
      <div v-for="color in _colors" :key="color.variable" class="swatch grid-col-2">
        <div class="swatch__color" :style="{ background: color.value }" />
        <code class="swatch__name">{{ color.variable }}</code>
        <code class="swatch__hex">{{ color.value }}</code>
      </div>
    </div>

    <mu-code-block :content="docs" />
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import MuCodeBlock from '@/components/MuCodeBlock.vue'
import { useConfig } from '@/composables/useConfig'

const { colors } = useConfig()

// split array in two, first three colors is grays
const grays = colors.slice(0, 3)
const _colors = colors.slice(3)

const docs = computed(() => {
  const colorBlock = colors.map((c) => `  ${c.variable}: ${c.value};`).join('\n')
  return `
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
