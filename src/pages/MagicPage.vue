<template>
  <div class="page">
    <h1>Magic</h1>
    <p>Wrap anything in <code>&lt;magic /&gt;</code> and pass a config to attach sound and color effects to any DOM event.</p>

    <div class="demo-row mt-2">
      <magic
        v-for="demo in magicDemos"
        :key="demo.label"
        :config="demo.config"
        class="demo-wrapper"
      >
        <div class="demo-box">
          <span class="demo-label">{{ demo.label }}</span>
          <code class="demo-code">{{ demo.description }}</code>
        </div>
      </magic>
    </div>
  </div>
</template>

<script setup lang="ts">
import Magic from '@/components/Magic.vue'
import type { MagicConfig } from '@/utils/magic'
import { SoundFX, ColorFX } from '@/utils/presets'

const magicDemos: { label: string; description: string; config: MagicConfig }[] = [
  {
    label: 'Hover — magic sound',
    description: 'mouseenter + soundFX: magic',
    config: { event: 'mouseenter', soundFX: SoundFX.magic },
  },
  {
    label: 'Hover — rainbow border',
    description: 'mouseenter + colorFX: rainbow',
    config: { event: 'mouseenter', colorFX: ColorFX.rainbow },
  },
  {
    label: 'Click — chime',
    description: 'click + soundFX: chime',
    config: { event: 'click', soundFX: SoundFX.chime },
  },
  {
    label: 'Click — full magic',
    description: 'click + soundFX: magic + colorFX: rainbow',
    config: { event: 'click', soundFX: SoundFX.magic, colorFX: ColorFX.rainbow },
  },
]
</script>

<style scoped>
.page {
  padding: 1.5rem 0.5rem 3rem;
}

.demo-row {
  display: flex;
  gap: 0.5rem;
  flex-wrap: wrap;
}

.demo-wrapper {
  --magic-bg: var(--color-dark);
  flex: 1;
  min-width: 12rem;
}

.demo-box {
  background: var(--color-dark);
  color: var(--color-light);
  border-radius: 0.25rem;
  padding: 1rem;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  cursor: pointer;
  height: 100%;
  box-sizing: border-box;
  min-height: 6rem;
}

.demo-label {
  font-family: var(--font-special);
  font-size: 1.1rem;
  color: var(--color-primary);
}

.demo-code {
  font-family: var(--font-main);
  font-size: 0.7rem;
  color: var(--color-secondary);
}
</style>
