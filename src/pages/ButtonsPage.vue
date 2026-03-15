<template>
  <div class="page">
    <h1>Buttons</h1>

    <div class="button-row mt-2">
      <mu-button>Primary</mu-button>
      <mu-button :color="ColorPalette.Dark">Dark</mu-button>
      <mu-button :color="ColorPalette.Light">Light</mu-button>
      <mu-button :color="ColorPalette.Secondary">Secondary</mu-button>
      <mu-button :color="ColorPalette.Success">Success</mu-button>
      <mu-button :color="ColorPalette.Danger">Danger</mu-button>
      <mu-button :color="ColorPalette.Warning">Warning</mu-button>
    </div>

    <div class="button-row mt-2">
      <mu-button :size="Sizes.SM">Primary</mu-button>
      <mu-button :size="Sizes.SM" :color="ColorPalette.Dark">Dark</mu-button>
      <mu-button :size="Sizes.SM" :color="ColorPalette.Light">Light</mu-button>
      <mu-button :size="Sizes.SM" :color="ColorPalette.Secondary">Secondary</mu-button>
      <mu-button :size="Sizes.SM" :color="ColorPalette.Success">Success</mu-button>
      <mu-button :size="Sizes.SM" :color="ColorPalette.Danger">Danger</mu-button>
      <mu-button :size="Sizes.SM" :color="ColorPalette.Warning">Warning</mu-button>
    </div>
  </div>
</template>

<script setup lang="ts">
import MuButton from '@/components/MuButton.vue'
import { ColorPalette, Sizes } from '@/config'
</script>

<style scoped>
.page {
  padding: 1.5rem 0.5rem 3rem;
}

.button-row {
  display: flex;
  gap: 0.5rem;
  flex-wrap: wrap;
}

.button-row > * {
  flex: 1;
  min-width: 6rem;
}
</style>
