<template>
  <div class="grid mt-4">
    <div class="grid-col-12 hero">
      <bouncy-text>musicss.ui</bouncy-text>
      <p class="hero__desc mt-2">
        A CSS component library with the sole intention of being fun and goofy.
        <br /><br />
        <a href="https://chateaupixel.com">We've</a> been doing frontend for almost two decades.
        Our dream has always been videogames and music. We stopped to think: "why is web so serious?
        Why is it all about efficiency and making money? The web we fell in love with was fun and
        goofy!"
        <br /><br />
        So that's what we're doing — something fun and goofy that still follows the minimal
        conventions to be practical. Hope you like it!
      </p>

      <div class="hero__actions mt-3">
        <mu-button @click="$router.push('/get-started')">Get started</mu-button>
        <mu-button :color="ColorPalette.Dark" @click="$router.push('/components/grid')">
          Components
        </mu-button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import BouncyText from '@/components/BouncyText.vue'
import MuButton from '@/components/MuButton.vue'
import { ColorPalette } from '@/config'
</script>

<style scoped>
.hero {
  display: flex;
  flex-direction: column;
}

.hero__desc {
  max-width: 48rem;
}

.hero__actions {
  display: flex;
  gap: 1rem;
  max-width: 28rem;
}

.hero__actions > * {
  flex: 1;
}
</style>
