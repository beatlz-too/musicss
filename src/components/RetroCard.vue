<template>
    <div class="retro-card-container">
        <div class="retro-card">
            <div class="retro-title">
                <slot name="title" />
            </div>

            <div class="retro-card-content">
                <div v-if="props.topic" style="grid-column: 1 / 3;">
                    <bouncy-text
                        :style="{
                            fontSize: '1rem',
                            fontFamily: 'var(--font-main)'
                        }"
                        :drift="3"
                        :colors="['#CA054D', '#dccfec', '#464d77', '#7ddf64', '#f39c6b',]"
                    >
                        {{ props.topic }}
                    </bouncy-text>
                </div>

                <div style="align-content: center; grid-column: 1 / 3; grid-row: 2 / 5;">
                    <slot name="body"/>
                </div>

                
                <retro-button style="grid-column: 1/2; grid-row: 5/6;" :size="Sizes.SM" :color="ColorPalette.Primary">
                    Call to action
                </retro-button>

                <retro-button style="grid-column: 2/3; grid-row: 5/6;" class="ms-3" :size="Sizes.SM" :color="ColorPalette.Dark">
                    Secondary action
                </retro-button>

                <div>
                    <slot name="footer"/>
                </div>
            </div>
        </div>
    </div>
</template>
    

<script setup lang="ts">
import { ColorPalette, Sizes } from '@/config';
import BouncyText from './BouncyText.vue';
import RetroButton from './RetroButton.vue';

const props = defineProps<{ topic?: string }>()
</script>

<style scoped>
.retro-card-container {
    position: relative;
    width: 24rem;
}

.retro-card {
    background: var(--color-dark);
    color: var(--color-light);
    border-radius: 0.5rem;
    border: 0.25rem solid;
    font-weight: 400;
    font-size: 0.75rem;
    z-index: 1000;
    width: 100%;
}

.retro-card > * {
    padding: 1rem;
}

.retro-card-content {
    display: grid;
    grid-template-columns: 1fr 1fr;
    grid-template-rows: repeat(5, 1fr);
}

.retro-title {
    font-size: 1.5rem;
    font-family: var(--font-special);
    background: var(--color-light);
    color: var(--color-dark);
}
</style>
