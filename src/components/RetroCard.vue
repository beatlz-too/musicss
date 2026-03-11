<template>
    <div class="retro-card-container" :class="props.size ? `retro-card-container--${props.size}` : ''">
        <div class="retro-card">
            <div class="retro-title">
                <slot name="title" />
            </div>

            <div class="retro-card-content">
                <div v-if="props.topic" class="retro-card-topic">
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

                <div class="retro-card-body" style="align-content: center;">
                    <slot name="body"/>
                </div>

                <retro-button class="retro-cta-primary" style="grid-column: 1/2;" :size="Sizes.SM" :color="ColorPalette.Primary">
                    Call to action
                </retro-button>

                <retro-button class="retro-cta-secondary ms-3" style="grid-column: 2/3;" :size="Sizes.SM" :color="ColorPalette.Dark">
                    Secondary action
                </retro-button>

                <div v-if="$slots.footer">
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

const props = defineProps<{ topic?: string; size?: 'tall' | 'long' | 'large' }>()
</script>

<style scoped>
.retro-card-container {
    position: relative;
    width: 24rem;
    height: auto;
}

.retro-card-container--long {
    width: 48rem;
}

.retro-card-container--long .retro-card-content {
    grid-template-columns: repeat(4, 1fr);
}

.retro-card-container--long .retro-card-topic,
.retro-card-container--long .retro-card-body {
    grid-column: 1 / 5;
}

.retro-card-container--tall .retro-card-content {
    grid-template-rows: repeat(8, 3rem);
}

.retro-card-container--tall .retro-card-body {
    grid-row: 2 / 8;
}

.retro-card-container--tall .retro-cta-primary,
.retro-card-container--tall .retro-cta-secondary {
    grid-row: 8 / 9;
}

.retro-card-container--large {
    width: 48rem;
}

.retro-card-container--large .retro-card-content {
    grid-template-columns: repeat(4, 1fr);
}

.retro-card-container--large .retro-card-topic,
.retro-card-container--large .retro-card-body {
    grid-column: 1 / 5;
}

.retro-card-container--large .retro-card-content {
    grid-template-rows: repeat(8, 3rem);
}

.retro-card-container--large .retro-card-body {
    grid-row: 2 / 8;
}

.retro-card-container--large .retro-cta-primary,
.retro-card-container--large .retro-cta-secondary {
    grid-row: 8 / 9;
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
    display: flex;
    flex-direction: column;
}

.retro-card > * {
    padding: 1rem;
}

.retro-card-content {
    display: grid;
    grid-template-columns: 1fr 1fr;
    grid-template-rows: repeat(5, 3rem);
    gap: 0.5rem;
    align-items: center;
}

.retro-card-topic {
    grid-column: 1 / 3;
}

.retro-card-body {
    grid-column: 1 / 3;
    grid-row: 2 / 5;
}

.retro-cta-primary {
    grid-row: 5 / 6;
}

.retro-cta-secondary {
    grid-row: 5 / 6;
}

.retro-title {
    font-size: 1.5rem;
    font-family: var(--font-special);
    background: var(--color-light);
    color: var(--color-dark);
}
</style>
