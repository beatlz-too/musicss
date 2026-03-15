<template>
  <div
    class="note-cell"
    :class="{
      'is-active': modelValue,
      'is-natural': natural,
      'is-c-note': cNote,
    }"
    :style="{ '--cell-color': color }"
    @click="handleClick"
  />
</template>

<script setup lang="ts">
const props = defineProps<{
  modelValue: boolean
  play: (() => void) | null
  color: string
  natural?: boolean
  cNote?: boolean
}>()

const emit = defineEmits<{ 'update:modelValue': [value: boolean] }>()

function handleClick() {
  const newActive = !props.modelValue
  emit('update:modelValue', newActive)
  if (newActive && props.play) props.play()
}
</script>

<style scoped>
.note-cell {
  width: 100%;
  height: var(--row-height);
  background: rgba(255, 255, 255, 0.03);
  box-sizing: border-box;
  cursor: pointer;
  transition: box-shadow 0.12s;
}

.note-cell.is-natural {
  background: rgba(255, 255, 255, 0.055);
}

.note-cell.is-c-note {
  background: rgba(255, 255, 255, 0.07);
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
}

.note-cell.is-active {
  background: var(--cell-color);
  box-shadow:
    0 0 3px var(--cell-color),
    0 0 8px var(--cell-color),
    0 0 18px var(--cell-color),
    0 0 36px var(--cell-color);
}

.note-cell:hover:not(.is-active) {
  background: rgba(255, 255, 255, 0.18);
}
</style>
