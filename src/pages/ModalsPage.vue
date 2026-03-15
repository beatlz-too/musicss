<template>
  <div class="page">
    <h1>Modals</h1>
    <mu-code-block :content="modalDocs" />

    <div class="button-row mt-2">
      <mu-button @click="modalOpen = true">Open modal</mu-button>
      <mu-button :color="ColorPalette.Secondary" @click="modalLargeOpen = true">
        Open large
      </mu-button>
    </div>

    <mu-modal
      v-model="modalOpen"
      title="Default modal"
      topic="Hello!"
      cta="Confirm"
      secondary="Cancel"
      @cta="modalOpen = false"
      @secondary="modalOpen = false"
    >
      This is the body of the modal. Pass anything you like via the default slot.
    </mu-modal>

    <mu-modal
      v-model="modalLargeOpen"
      title="Large modal"
      topic="More space"
      size="large"
      cta="Got it"
      @cta="modalLargeOpen = false"
    >
      A wider, taller modal using size="large".
    </mu-modal>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import MuButton from '@/components/MuButton.vue'
import MuModal from '@/components/MuModal.vue'
import MuCodeBlock from '@/components/MuCodeBlock.vue'
import { ColorPalette } from '@/config'

const modalOpen = ref(false)
const modalLargeOpen = ref(false)

const modalDocs = `
Control visibility with \`v-model\`. The body is the default slot.

\`\`\`html
<script setup>
import { ref } from 'vue'
const open = ref(false)
<\/script>

<template>
  <mu-button @click="open = true">Open</mu-button>

  <mu-modal
    v-model="open"
    title="My modal"
    topic="Optional bouncy topic"
    cta="Confirm"
    secondary="Cancel"
    @cta="open = false"
    @secondary="open = false"
  >
    Anything here becomes the card body.
  </mu-modal>
</template>
\`\`\`

The \`:size\` prop accepts \`long\`, \`tall\`, and \`large\`. Clicking the backdrop or × always closes.
`
</script>

<style scoped>
.page {
  padding: 1.5rem 0.5rem 3rem;
}

.button-row {
  display: flex;
  gap: 1rem;
  max-width: 28rem;
}
</style>
