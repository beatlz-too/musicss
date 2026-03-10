<template>
    <button class="retro-button" :class="{ 'is-rainbow': isRainbow }" :style="style" @click="onCLick">
        <span class="retro-button__label"><slot /></span>
    </button>
</template>

<script lang="ts" setup>
import { ColorPalette } from '@/config';
import { computed, ref } from 'vue';
import { useChime } from '@/composables/useChime';

const props = withDefaults(defineProps<{ color?: ColorPalette; note?: number }>(), {
    color: ColorPalette.Primary
})

const CHIME_DURATION_MS = 1500 // covers dry note + delay echo tail

const { play } = useChime()
const isRainbow = ref(false)

function onCLick() {
    if (props.note) play(props.note)
    isRainbow.value = true
    setTimeout(() => { isRainbow.value = false }, CHIME_DURATION_MS)
}

const lightColors = [
    ColorPalette.Light,
    ColorPalette.Success,
    ColorPalette.Warning
]

const fontColor = lightColors.includes(props.color)
    ? ColorPalette.Dark
    : ColorPalette.Light

const borderColor = props.color === ColorPalette.Dark
    ? ColorPalette.Light
    : props.color

const style = computed(() => {
    return {
        backgroundColor: props.color,
        color: fontColor,
        borderColor,
        borderWidth: props.color === ColorPalette.Dark
            ? "0.25rem"
            : "none",
        borderStyle: props.color === ColorPalette.Dark
            ? "solid"
            : "none"
    }
})

</script>

<style scoped>
.retro-button {
    display: inline-block;
    border-radius: 0.5rem;
    border: none;
    font-weight: 400;
    font-family: var(--font-special);
    font-size: 1.25rem;
    z-index: 1000;
    height: 3rem;
    width: 10rem;
    cursor: pointer;
}

.retro-button:hover {
    animation: vibrate 0.15s linear infinite;
}

.retro-button.is-rainbow .retro-button__label {
    animation: rainbow-text 1.5s ease-out forwards;
    -webkit-background-clip: text;
    background-clip: text;
    color: transparent;
    background-image: linear-gradient(
        90deg,
        #b574f2,
        #119da4,
        #b5f44a,
        #f4d35e,
        #ca054d,
        #b574f2,
        #119da4
    );
    background-size: 300% 100%;
}

@keyframes vibrate {
    0%   { transform: translate(0, 0); }
    20%  { transform: translate(-1px, 0.5px); }
    40%  { transform: translate(1px, -0.5px); }
    60%  { transform: translate(-0.5px, 1px); }
    80%  { transform: translate(0.5px, -1px); }
    100% { transform: translate(0, 0); }
}

@keyframes rainbow-text {
    0%   { background-position: 0% 0%;   opacity: 1; }
    100% { background-position: 100% 0%; opacity: 0; }
}
</style>
