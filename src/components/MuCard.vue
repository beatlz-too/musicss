<template>
  <div
    class="mu-card-container"
    :class="{ 'is-wide': isWide, 'is-tall': isTall }"
    :style="{ gridColumn: `span ${colSpan}` }"
  >
    <div class="mu-card">
      <div class="mu-title">
        <slot name="title" />
      </div>

      <div class="mu-card-content">
        <div v-if="props.topic" class="mu-card-topic">
          <bouncy-text
            :style="{
              fontSize: '1rem',
              fontFamily: 'var(--font-main)',
            }"
            :drift="3"
            :colors="['#CA054D', '#dccfec', '#464d77', '#7ddf64', '#f39c6b']"
            :magic="props.magic"
          >
            {{ props.topic }}
          </bouncy-text>
        </div>

        <div class="mu-card-body" style="align-content: center">
          <slot name="body" />
        </div>

        <mu-button
          class="mu-cta-primary"
          style="grid-column: 1/2"
          :size="Sizes.SM"
          :color="ColorPalette.Primary"
        >
          Call to action
        </mu-button>

        <mu-button
          class="mu-cta-secondary ms-3"
          style="grid-column: 2/3"
          :size="Sizes.SM"
          :color="ColorPalette.Dark"
        >
          Secondary action
        </mu-button>

        <div v-if="$slots.footer">
          <slot name="footer" />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { ColorPalette, Sizes } from '@/config'
import BouncyText from './BouncyText.vue'
import MuButton from './MuButton.vue'

const props = defineProps<{ topic?: string; size?: string | number; magic?: boolean }>()

const colSpan = computed(() => {
  const s = props.size
  if (!s || s === 'tall') return 4
  if (s === 'long' || s === 'large') return 8
  const n = Number(s)
  return Number.isInteger(n) && n >= 1 && n <= 12 ? n : 4
})

const isWide = computed(() => colSpan.value > 4)
const isTall = computed(() => props.size === 'tall' || props.size === 'large')
</script>

<style scoped>
.mu-card-container {
  position: relative;
  width: 100%;
  height: auto;
  padding: 0.5rem;
  box-sizing: border-box;
}

/* Wide layout: 4 internal columns, topic/body span all */
.mu-card-container.is-wide .mu-card-content {
  grid-template-columns: repeat(4, 1fr);
}

.mu-card-container.is-wide .mu-card-topic,
.mu-card-container.is-wide .mu-card-body {
  grid-column: 1 / 5;
}

/* Tall layout: more row height */
.mu-card-container.is-tall .mu-card-content {
  grid-template-rows: repeat(8, 3rem);
}

.mu-card-container.is-tall .mu-card-body {
  grid-row: 2 / 8;
}

.mu-card-container.is-tall .mu-cta-primary,
.mu-card-container.is-tall .mu-cta-secondary {
  grid-row: 8 / 9;
}

.mu-card {
  background: var(--color-dark);
  color: var(--color-light);
  border-radius: 0.5rem;
  border: 0.25rem solid;
  font-weight: 400;
  font-size: 0.75rem;
  z-index: 1000;
  width: 100%;
  display: flex;
  flex-direction: column;
}

.mu-card > * {
  padding: 1rem;
}

.mu-card-content {
  display: grid;
  grid-template-columns: 1fr 1fr;
  grid-template-rows: repeat(5, 3rem);
  gap: 0.5rem;
  align-items: center;
}

.mu-card-topic {
  grid-column: 1 / 3;
}

.mu-card-body {
  grid-column: 1 / 3;
  grid-row: 2 / 5;
}

.mu-cta-primary {
  grid-row: 5 / 6;
}

.mu-cta-secondary {
  grid-row: 5 / 6;
}

.mu-title {
  font-size: 1.5rem;
  font-family: var(--font-special);
  background: var(--color-light);
  color: var(--color-dark);
}
</style>
