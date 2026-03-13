<template>
    <button class="retro-button" :class="{ 'is-rainbow': isRainbow, 'is-dark': isDark }" :style="style" @click="onCLick">
        <span class="retro-button__label"><slot /></span>
    </button>
</template>

<script lang="ts" setup>
import { ColorPalette, Sizes } from '@/config';
import { computed, ref } from 'vue';
import { useChime, NOTE_FREQS } from '@/composables/useChime';

const props = withDefaults(defineProps<{ color?: ColorPalette; size?: Sizes }>(), {
    color: ColorPalette.Primary,
    size: Sizes.LG
})

const CHIME_DURATION_MS = 1500 // covers dry note + delay echo tail

const { play } = useChime()
const isRainbow = ref(false)

const noteMap: Record<string, number> = {
    [ColorPalette.Primary]: NOTE_FREQS.B,
    [ColorPalette.Dark]: NOTE_FREQS.Cs,
    [ColorPalette.Light]: NOTE_FREQS.Ds,
    [ColorPalette.Secondary]: NOTE_FREQS.F,
    [ColorPalette.Success]: NOTE_FREQS.Fs,
    [ColorPalette.Danger]: NOTE_FREQS.Gs,
    [ColorPalette.Warning]: NOTE_FREQS.As,
}

function onCLick() {
    let note = noteMap[props.color] ?? NOTE_FREQS.B
    if (props.size === Sizes.SM) {
        note *= 2
    }
    play(note)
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
            : "none",
        height: props.size === Sizes.SM
            ? "2rem"
            : "3rem",
    }
})

const isDark = computed(() => props.color === ColorPalette.Dark)

</script>

<style scoped>
.retro-button {
    display: inline-block;
    border-radius: 0.5rem;
    border: none;
    font-weight: 400;
    font-family: var(--font-special);
    font-size: 1.25rem;
    z-index: 0;
    position: relative;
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

/* Gradient border for Dark button on click.
   Layer 1: solid dark fill clipped to padding-box (covers interior).
   Layer 2: rainbow gradient clipped to border-box (shows only in border area).
   border-color: transparent lets the background show through the border. */
.retro-button.is-dark.is-rainbow {
    border-color: transparent !important;
    background-image:
        linear-gradient(#16141c, #16141c),
        linear-gradient(90deg, #b574f2, #119da4, #b5f44a, #f4d35e, #ca054d, #b574f2, #119da4);
    background-clip: padding-box, border-box;
    background-origin: padding-box, border-box;
    background-size: auto, 300% 100%;
    animation: rainbow-border 1.5s ease-out forwards;
}

@keyframes rainbow-border {
    0%   { background-position: 0 0, 0% 0%; }
    100% { background-position: 0 0, 100% 0%; }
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
