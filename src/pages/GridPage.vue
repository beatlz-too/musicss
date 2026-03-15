<template>
  <div class="page">
    <h1>Grid system</h1>
    <mu-code-block :content="gridDocs" />

    <div class="showcase mt-2">
      <div v-for="row in showcaseRows" :key="row.n" class="swatch-row mt-1">
        <div
          v-for="i in row.count"
          :key="`${row.n}-${i}`"
          class="swatch"
          :style="{ flex: row.n }"
        >
          {{ row.n }}
        </div>
        <div
          v-if="row.remainder > 0"
          class="swatch swatch--remainder"
          :style="{ flex: row.remainder }"
        >
          {{ row.remainder }}
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import MuCodeBlock from '@/components/MuCodeBlock.vue'

const showcaseRows = Array.from({ length: 12 }, (_, i) => {
  const n = i + 1
  return { n, count: Math.floor(12 / n), remainder: 12 % n }
})

const gridDocs = `
Wrap content in \`.grid\` and size children with \`.grid-col-{n}\` where \`n\` is 1–12.

\`\`\`html
<div class="grid">
  <div class="grid-col-4">one third</div>
  <div class="grid-col-4">one third</div>
  <div class="grid-col-4">one third</div>
</div>
\`\`\`

Columns that don't add up to 12 leave the remaining space empty. Stack rows with \`mt-{n}\` spacing utilities.

\`\`\`html
<div class="grid mt-2">
  <div class="grid-col-8">main content</div>
  <div class="grid-col-4">sidebar</div>
</div>
\`\`\`

The grid is responsive — collapses to 6 equal columns on tablet and a single full-width column on mobile.
`
</script>

<style scoped>
.page {
  padding: 1.5rem 0.5rem 3rem;
}

.swatch-row {
  display: flex;
  gap: 0.25rem;
}

.swatch {
  height: 1.75rem;
  background: var(--color-warning);
  border: 1px solid var(--color-dark);
  border-radius: 0.25rem;
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: var(--font-special);
  font-size: 0.9rem;
  color: var(--color-dark);
  min-width: 0;
}

.swatch--remainder {
  background: transparent;
  border-color: var(--color-warning);
  color: var(--color-warning);
  opacity: 0.4;
}
</style>
