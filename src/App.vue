<script setup lang="ts">
import BouncyText from './components/BouncyText.vue'
import RetroCard from './components/RetroCard.vue'
import RetroButton from './components/RetroButton.vue'
import Magic from './components/Magic.vue'
import { ColorPalette, Sizes } from './config'
import type { MagicConfig } from './utils/magic'
import { SoundFX, ColorFX } from './utils/presets'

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

const showcaseRows = Array.from({ length: 12 }, (_, i) => {
  const n = i + 1
  return { n, count: Math.floor(12 / n), remainder: 12 % n }
})
</script>

<template>
  <!-- Header -->
  <div class="grid">
    <div class="grid-col-12">
      <BouncyText>whimsical.ui</BouncyText>
      <p class="mt-2">
        This is yet another CSS library. It only has the intention of being fun and goofy.
        <br />
        <br />
        <a href="https://chateaupixel.com">We've</a> been doing frontend for almost two decades. Our
        dream has always been to do videogames and music, we stopped to think: "why is web so
        serious? Why is it all about efficiency and making money? The web we fell in love with made
        us love it because it was fun and goofy!"
        <br />
        <br />
        So that's what we're doing, something fun and goofy that follows the minimal conventions to
        make it practical. Hope you like it!
      </p>
    </div>
  </div>

  <!-- Grid showcase heading -->
  <div class="grid mt-2">
    <div class="grid-col-12">
      <h1>Grid system</h1>
      <p>Whimsical's layout is based on a 12-column responsive grid.</p>
    </div>
  </div>

  <!-- Grid showcase: one flat .grid row per column size -->
  <div v-for="row in showcaseRows" :key="row.n" class="grid mt-1">
    <div v-for="i in row.count" :key="`${row.n}-${i}`" :class="`grid-col-${row.n}`">
      <div class="col-swatch">{{ row.n }}</div>
    </div>
    <div v-if="row.remainder > 0" :class="`grid-col-${row.remainder}`">
      <div class="col-swatch col-swatch--remainder">{{ row.remainder }}</div>
    </div>
  </div>

  <!-- Magic showcase -->
  <div class="grid mt-3">
    <div class="grid-col-12">
      <h1>Magic</h1>
      <p>Wrap anything in <code>&lt;Magic /&gt;</code> and pass a config to attach sound and color effects to any DOM event.</p>
    </div>
  </div>

  <div class="grid mt-1">
    <div v-for="demo in magicDemos" :key="demo.label" class="grid-col-3">
      <Magic :config="demo.config" class="magic-demo-wrapper">
        <div class="magic-demo-box">
          <span class="magic-demo-label">{{ demo.label }}</span>
          <code class="magic-demo-code">{{ demo.description }}</code>
        </div>
      </Magic>
    </div>
  </div>

  <!-- Cards -->
  <div class="grid mt-3">
    <div class="grid-col-12">
      <h1>Cards</h1>
    </div>
    <RetroCard :topic="'Default'">
      <template #title>Default</template>
      <template #body>4 cols wide, normal height.</template>
    </RetroCard>
    <RetroCard size="long" :topic="'Long'">
      <template #title>Long</template>
      <template #body>8 cols wide, normal height.</template>
    </RetroCard>
  </div>

  <div class="grid mt-2">
    <RetroCard size="tall" :topic="'Tall'">
      <template #title>Tall</template>
      <template #body>4 cols wide, tall height.</template>
    </RetroCard>
    <RetroCard size="large" :topic="'Large'">
      <template #title>Large</template>
      <template #body>8 cols wide, tall height.</template>
    </RetroCard>
  </div>

  <div class="grid mt-2">
    <RetroCard size="7" :topic="'Custom: 7'">
      <template #title>Custom</template>
      <template #body>Any number works — this one spans 7 cols.</template>
    </RetroCard>
    <RetroCard size="5" :topic="'Custom: 5'">
      <template #title>Custom</template>
      <template #body>5 cols.</template>
    </RetroCard>
  </div>

  <!-- Buttons LG -->
  <div class="grid mt-4">
    <div class="grid-col-2"><retro-button>Primary</retro-button></div>
    <div class="grid-col-2"><retro-button :color="ColorPalette.Dark">Dark</retro-button></div>
    <div class="grid-col-2"><retro-button :color="ColorPalette.Light">Light</retro-button></div>
    <div class="grid-col-2">
      <retro-button :color="ColorPalette.Secondary">Secondary</retro-button>
    </div>
    <div class="grid-col-2"><retro-button :color="ColorPalette.Success">Success</retro-button></div>
    <div class="grid-col-2"><retro-button :color="ColorPalette.Danger">Danger</retro-button></div>
    <div class="grid-col-2"><retro-button :color="ColorPalette.Warning">Warning</retro-button></div>
  </div>

  <!-- Buttons SM -->
  <div class="grid mt-2">
    <div class="grid-col-1"><retro-button :size="Sizes.SM">Primary</retro-button></div>
    <div class="grid-col-1">
      <retro-button :size="Sizes.SM" :color="ColorPalette.Dark">Dark</retro-button>
    </div>
    <div class="grid-col-1">
      <retro-button :size="Sizes.SM" :color="ColorPalette.Light">Light</retro-button>
    </div>
    <div class="grid-col-1">
      <retro-button :size="Sizes.SM" :color="ColorPalette.Secondary">Secondary</retro-button>
    </div>
    <div class="grid-col-1">
      <retro-button :size="Sizes.SM" :color="ColorPalette.Success">Success</retro-button>
    </div>
    <div class="grid-col-1">
      <retro-button :size="Sizes.SM" :color="ColorPalette.Danger">Danger</retro-button>
    </div>
    <div class="grid-col-1">
      <retro-button :size="Sizes.SM" :color="ColorPalette.Warning">Warning</retro-button>
    </div>
  </div>

  <!-- Typography -->
  <div class="grid mt-5">
    <div class="grid-col-12">
      <h1>This is a heading</h1>
      <p>
        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut
        labore et dolore magna aliqua. Ut enim ad minim veniam, quis
        <a href="https://chronomancer.app">nostrud exercitation ullamco</a> laboris nisi ut aliquip
        ex ea commodo consequat.
      </p>
    </div>
  </div>

  <div class="grid">
    <div class="grid-col-12"><hr /></div>
  </div>

  <div class="grid mt-5">
    <div class="grid-col-6">
      <h3>This is a smaller heading</h3>
      <p>
        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut
        labore et dolore magna aliqua. Ut enim ad minim veniam, quis
        <a href="https://chronomancer.app">nostrud exercitation ullamco</a> laboris nisi ut aliquip
        ex ea commodo consequat.
      </p>
    </div>
    <div class="grid-col-6">
      <h3>This is a smaller heading</h3>
      <p>
        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut
        labore et dolore magna aliqua. Ut enim ad minim veniam, quis
        <a href="https://chronomancer.app">nostrud exercitation ullamco</a> laboris nisi ut aliquip
        ex ea commodo consequat.
      </p>
    </div>
  </div>
</template>

<style>
@import './css/main.css';
</style>

<style scoped>
.col-swatch {
  height: 1.75rem;
  background: var(--color-warning);
  border: 1px solid var(--color-dark);
  border-radius: 0.25rem;
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: var(--font-special);
  font-size: 1rem;
  color: var(--color-dark);
}

.magic-demo-wrapper {
  --magic-bg: var(--color-dark);
  height: 100%;
}

.magic-demo-box {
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
}

.magic-demo-label {
  font-family: var(--font-special);
  font-size: 1.25rem;
  color: var(--color-primary);
}

.magic-demo-code {
  font-family: var(--font-main);
  font-size: 0.7rem;
  color: var(--color-secondary);
}

.col-swatch--remainder {
  background: transparent;
  border-color: var(--color-warning);
  color: var(--color-warning);
  opacity: 0.4;
}
</style>
