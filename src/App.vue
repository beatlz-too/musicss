<script setup lang="ts">
import BouncyText from './components/BouncyText.vue';
import RetroCard from './components/RetroCard.vue';
import RetroButton from './components/RetroButton.vue';
import { ColorPalette } from './config';

</script>

<template>
  <BouncyText>chronomancer.app</BouncyText>

  <div>
    <RetroCard :topic="'This is my topic'">
      <template #title>My card's title</template>
      
      <template #body>
        My card's body has some content just so we can appreciate what this is. We can even take this to a second line, just to see what's what.
      </template>
    </RetroCard>
  </div>

  <div class="mt-3">
    <!-- B Lydian scale: B4, C#5, D#5, F5(E#), F#5, G#5, A#5 -->
    <retro-button :note="493.88">Primary</retro-button>
    <retro-button class="ms-2" :color="ColorPalette.Dark"      :note="554.37">Dark</retro-button>
    <retro-button class="ms-2" :color="ColorPalette.Light"     :note="622.25">Light</retro-button>
    <retro-button class="ms-2" :color="ColorPalette.Secondary" :note="698.46">Secondary</retro-button>
    <retro-button class="ms-2" :color="ColorPalette.Success"   :note="739.99">Success</retro-button>
    <retro-button class="ms-2" :color="ColorPalette.Danger"    :note="830.61">Danger</retro-button>
    <retro-button class="ms-2" :color="ColorPalette.Warning"   :note="932.33">Warning</retro-button>
  </div>
</template>

<style>
@import "./css/main.css";
</style>
