<template>
  <div class="page">
    <h1>Cards</h1>

    <div class="card-grid mt-2">
      <mu-card :topic="'Default'">
        <template #title>Default</template>
        <template #body>4 cols wide, normal height.</template>
      </mu-card>
      <mu-card size="long" :topic="'Long'">
        <template #title>Long</template>
        <template #body>8 cols wide, normal height.</template>
      </mu-card>
    </div>

    <div class="card-grid mt-1">
      <mu-card size="tall" :topic="'Tall'">
        <template #title>Tall</template>
        <template #body>4 cols wide, tall height.</template>
      </mu-card>
      <mu-card size="large" :topic="'Large'">
        <template #title>Large</template>
        <template #body>8 cols wide, tall height.</template>
      </mu-card>
    </div>

    <div class="card-grid mt-1">
      <mu-card size="5" :topic="'Custom: 5'">
        <template #title>Custom</template>
        <template #body>5 cols.</template>
      </mu-card>
      <mu-card size="7" :topic="'Custom: 7'">
        <template #title>Custom</template>
        <template #body>Any number works — this one spans 7 cols.</template>
      </mu-card>
    </div>
  </div>
</template>

<script setup lang="ts">
import MuCard from '@/components/MuCard.vue'
</script>

<style scoped>
.page {
  padding: 1.5rem 0.5rem 3rem;
}

/* 12-col fluid grid — fills the 9-col content area.
   MuCard's gridColumn: span N inline style works in any grid context. */
.card-grid {
  display: grid;
  grid-template-columns: repeat(12, 1fr);
  width: 100%;
}
</style>
