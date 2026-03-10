<template>
    <div class="retro-card-container">
        <div class="retro-card">
            <div class="retro-title">
                <slot name="title" />
            </div>

            <div v-if="props.topic">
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

            <div>
                <slot name="body"/>
            </div>
        </div>
    </div>
</template>
    

<script setup lang="ts">
import BouncyText from './BouncyText.vue';

const props = defineProps<{ topic?: string }>()
</script>

<style scoped>
.retro-card-container {
    position: relative;
    height: 13.5rem;
    width: 24rem;
}

.retro-card {
    position: absolute;
    background: var(--color-dark);
    color: var(--color-light);
    border-radius: 0.5rem;
    border: 0.25rem solid;
    font-weight: 400;
    font-size: 0.75rem;
    z-index: 1000;
    height: 100%;
    width: 100%;
}

.retro-card > * {
    padding: 0.75rem;
}

.retro-title {
    font-size: 1.5rem;
    font-family: var(--font-special);
    background: var(--color-light);
    color: var(--color-dark);
}
</style>
