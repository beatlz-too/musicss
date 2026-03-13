<script setup lang="ts">
import BouncyText from './components/BouncyText.vue'
import RetroCard from './components/RetroCard.vue'
import RetroButton from './components/RetroButton.vue'
import { ColorPalette, Sizes } from './config'
</script>

<template>
  <BouncyText>whimsical.ui</BouncyText>

  <div style="display: flex; gap: 1.5rem; align-items: flex-start">
    <RetroCard :topic="'This is my topic'">
      <template #title>My card's title</template>
      <template #body>
        My card's body has some content just so we can appreciate what this is. We can even take
        this to a second line, just to see what's what.
      </template>
    </RetroCard>

    <RetroCard size="long" :topic="'Long card'">
      <template #title>Long Card</template>
      <template #body>This card is twice as wide as the normal card.</template>
    </RetroCard>
  </div>

  <div class="mt-4" style="display: flex; gap: 1.5rem; align-items: flex-start">
    <RetroCard size="large" :topic="'Large card'">
      <template #title>Large Card</template>
      <template #body>This card is twice as wide and twice as tall as the normal card.</template>
    </RetroCard>

    <RetroCard size="tall" :topic="'Tall card'">
      <template #title>Tall Card</template>
      <template #body>This card is twice as tall as the normal card.</template>
    </RetroCard>
  </div>

  <div class="mt-4">
    <retro-button>Primary</retro-button>
    <retro-button class="ms-2" :color="ColorPalette.Dark">Dark</retro-button>
    <retro-button class="ms-2" :color="ColorPalette.Light">Light</retro-button>
    <retro-button class="ms-2" :color="ColorPalette.Secondary">Secondary</retro-button>
    <retro-button class="ms-2" :color="ColorPalette.Success">Success</retro-button>
    <retro-button class="ms-2" :color="ColorPalette.Danger">Danger</retro-button>
    <retro-button class="ms-2" :color="ColorPalette.Warning">Warning</retro-button>
  </div>

  <div class="mt-2">
    <retro-button :size="Sizes.SM">Primary</retro-button>
    <retro-button class="ms-2" :size="Sizes.SM" :color="ColorPalette.Dark">Dark</retro-button>
    <retro-button class="ms-2" :size="Sizes.SM" :color="ColorPalette.Light">Light</retro-button>
    <retro-button class="ms-2" :size="Sizes.SM" :color="ColorPalette.Secondary"
      >Secondary</retro-button
    >
    <retro-button class="ms-2" :size="Sizes.SM" :color="ColorPalette.Success">Success</retro-button>
    <retro-button class="ms-2" :size="Sizes.SM" :color="ColorPalette.Danger">Danger</retro-button>
    <retro-button class="ms-2" :size="Sizes.SM" :color="ColorPalette.Warning">Warning</retro-button>
  </div>

  <div class="mt-5">
    <h1>This is a heading</h1>
    <p>
      Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut
      labore et dolore magna aliqua. Ut enim ad minim veniam, quis
      <a href="https://chronomancer.app">nostrud exercitation ullamco</a> laboris nisi ut aliquip ex
      ea commodo consequat.
    </p>
  </div>

  <hr />

  <div class="mt-5">
    <h3>This is a smaller heading</h3>
    <p>
      Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut
      labore et dolore magna aliqua. Ut enim ad minim veniam, quis
      <a href="https://chronomancer.app">nostrud exercitation ullamco</a> laboris nisi ut aliquip ex
      ea commodo consequat.
    </p>
  </div>
</template>

<style>
@import './css/main.css';
</style>
