<template>
  <Teleport to="body">
    <Transition name="mu-modal">
      <div v-if="modelValue" class="mu-modal-backdrop" @click.self="close">
        <div class="mu-modal-dialog" :class="{ 'is-wide': isWide, 'is-tall': isTall }">
          <div class="mu-card">
            <div class="mu-title">
              <span>{{ title }}</span>
              <button class="mu-modal-close" @click="close">×</button>
            </div>

            <div class="mu-card-content">
              <div v-if="topic" class="mu-card-topic">
                <bouncy-text
                  :style="{ fontSize: '1rem', fontFamily: 'var(--font-main)' }"
                  :drift="3"
                  :colors="['#CA054D', '#dccfec', '#464d77', '#7ddf64', '#f39c6b']"
                >
                  {{ topic }}
                </bouncy-text>
              </div>

              <div class="mu-card-body">
                <slot />
              </div>

              <mu-button
                v-if="cta"
                class="mu-cta-primary"
                :size="Sizes.SM"
                :color="ColorPalette.Primary"
                @click="$emit('cta')"
              >
                {{ cta }}
              </mu-button>

              <mu-button
                v-if="secondary"
                class="mu-cta-secondary"
                :size="Sizes.SM"
                :color="ColorPalette.Dark"
                @click="$emit('secondary')"
              >
                {{ secondary }}
              </mu-button>
            </div>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { ColorPalette, Sizes } from '@/config'
import BouncyText from './BouncyText.vue'
import MuButton from './MuButton.vue'

const props = defineProps<{
  modelValue: boolean
  title: string
  topic?: string
  size?: 'long' | 'tall' | 'large'
  cta?: string
  secondary?: string
}>()

const emit = defineEmits<{
  'update:modelValue': [value: boolean]
  cta: []
  secondary: []
}>()

const isWide = computed(() => props.size === 'long' || props.size === 'large')
const isTall = computed(() => props.size === 'tall' || props.size === 'large')

function close() {
  emit('update:modelValue', false)
}
</script>

<style scoped>
.mu-modal-backdrop {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.65);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 9000;
}

.mu-modal-dialog {
  width: 28rem;
}

.mu-modal-dialog.is-wide {
  width: 56rem;
}

/* ── Card visuals (mirrors MuCard) ─────────────────────────────────────────── */

.mu-card {
  background: var(--color-dark);
  color: var(--color-light);
  border-radius: 0.5rem;
  border: 0.25rem solid;
  font-weight: 400;
  font-size: 0.75rem;
  width: 100%;
  display: flex;
  flex-direction: column;
}

.mu-card > * {
  padding: 1rem;
}

.mu-title {
  font-size: 1.5rem;
  font-family: var(--font-special);
  background: var(--color-light);
  color: var(--color-dark);
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-radius: 0.25rem 0.25rem 0 0;
}

.mu-modal-close {
  background: none;
  border: none;
  font-size: 1.5rem;
  font-family: var(--font-special);
  color: var(--color-dark);
  cursor: pointer;
  line-height: 1;
  padding: 0;
}

.mu-modal-close:hover {
  opacity: 0.6;
}

.mu-card-content {
  display: grid;
  grid-template-columns: 1fr 1fr;
  grid-template-rows: repeat(5, 3rem);
  gap: 0.5rem;
  align-items: center;
}

.mu-modal-dialog.is-wide .mu-card-content {
  grid-template-columns: repeat(4, 1fr);
}

.mu-modal-dialog.is-wide .mu-card-topic,
.mu-modal-dialog.is-wide .mu-card-body {
  grid-column: 1 / 5;
}

.mu-modal-dialog.is-tall .mu-card-content {
  grid-template-rows: repeat(8, 3rem);
}

.mu-modal-dialog.is-tall .mu-card-body {
  grid-row: 2 / 8;
}

.mu-modal-dialog.is-tall .mu-cta-primary,
.mu-modal-dialog.is-tall .mu-cta-secondary {
  grid-row: 8 / 9;
}

.mu-card-topic {
  grid-column: 1 / 3;
}

.mu-card-body {
  grid-column: 1 / 3;
  grid-row: 2 / 5;
  align-content: center;
}

.mu-cta-primary {
  grid-row: 5 / 6;
}

.mu-cta-secondary {
  grid-row: 5 / 6;
}

/* ── Enter / leave transition ──────────────────────────────────────────────── */

.mu-modal-enter-active,
.mu-modal-leave-active {
  transition: opacity 0.2s ease;
}

.mu-modal-enter-active .mu-modal-dialog,
.mu-modal-leave-active .mu-modal-dialog {
  transition: transform 0.2s ease, opacity 0.2s ease;
}

.mu-modal-enter-from,
.mu-modal-leave-to {
  opacity: 0;
}

.mu-modal-enter-from .mu-modal-dialog,
.mu-modal-leave-to .mu-modal-dialog {
  transform: translateY(-1rem);
  opacity: 0;
}
</style>
