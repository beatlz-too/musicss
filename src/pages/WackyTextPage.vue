<template>
  <div class="page">
    <h1>Wacky Text</h1>

    <div class="demos mt-2">
      <div class="demo">
        <p class="demo__label">Default</p>
        <div class="demo__stage">
          <wacky-text>Hello!</wacky-text>
        </div>
      </div>

      <div class="demo">
        <p class="demo__label">Custom colors + drift</p>
        <div class="demo__stage">
          <wacky-text :colors="['#CA054D', '#dccfec', '#464d77', '#7ddf64', '#f39c6b']" :drift="10">
            Woah
          </wacky-text>
        </div>
      </div>

      <div class="demo">
        <p class="demo__label">Small inline (magic=false)</p>
        <div class="demo__stage demo__stage--inline">
          <wacky-text
            :magic="false"
            :style="{ fontSize: '1rem', fontFamily: 'var(--font-main)' }"
            :drift="3"
          >
            no hover fx
          </wacky-text>
        </div>
      </div>

      <mu-code-block :content="docs" />
    </div>
  </div>
</template>

<script setup lang="ts">
import WackyText from '@/components/WackyText.vue'
import MuCodeBlock from '@/components/MuCodeBlock.vue'

const docs = `
\`<wacky-text />\` renders animated stacked text layers that drift and shift colours.
Hover to reverse the colour stack and trigger a magic sound effect.

\`\`\`vue
<wacky-text>Hello!</wacky-text>

<!-- Custom colours + bigger drift -->
<wacky-text
  :colors="['#CA054D', '#dccfec', '#464d77']"
  :drift="10"
>
  Woah
</wacky-text>

<!-- Inline, no hover effects -->
<wacky-text
  :magic="false"
  :style="{ fontSize: '1rem', fontFamily: 'var(--font-main)' }"
  :drift="3"
>
  no hover fx
</wacky-text>
\`\`\`

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| \`colors\` | \`string[]\` | all palette colours | Layer colours, bottom → top |
| \`drift\` | \`number\` | \`6\` | Max offset in px per bounce |
| \`freq\` | \`number\` | \`400\` | Bounce interval in ms |
| \`style\` | \`CSSProperties\` | — | Font size, family, etc. |
| \`magic\` | \`boolean\` | \`true\` | Enables hover colour-flip + sound |
`
</script>

<style scoped>
.page {
  padding: 1.5rem 0.5rem 3rem;
}

.demos {
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
}

.demo {
  flex: 1;
  min-width: 16rem;
  background: var(--color-dark);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 0.375rem;
  padding: 1.25rem;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.demo__label {
  font-size: 0.7rem;
  color: var(--color-secondary);
  margin: 0;
}

.demo__stage {
  position: relative;
  min-height: 6rem;
}

.demo__stage--inline {
  min-height: 3rem;
}
</style>
