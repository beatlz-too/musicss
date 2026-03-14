<template>
    <div
        class="bouncy-container"
        :class="{ 'is-not-magic': props.magic }"
        :style="{ minHeight: props.style?.fontSize }"
        @mouseenter="onMouseEnter"
        @mouseleave="onMouseLeave"
    >
        <div class="bouncy" :style="props.style">
            <slot />
        </div>
        <div
            v-for="(color, key) in activeColors"
            class="bouncy"
            :ref="getBouncyKey(key.toString())"
            :style="{
                ...props.style,
                color,
                margin: `${animationValues[key]![1]}px ${animationValues[key]![0]}px`
            }"
        >
            {{ innerText }}
        </div>
    </div>
</template>

<script setup lang="ts">
import { ColorPalette } from '@/config';
import { useSlots, ref, computed, type CSSProperties } from 'vue';
import { useChime } from '@/composables/useChime';

const props = withDefaults(defineProps<{
    colors?: string[]
    drift?: number
    freq?: number
    style?: CSSProperties
    magic?: boolean
}>(), {
    colors: () => Object.values(ColorPalette),
    drift: () => 6,
    freq: () => 400,
    magic: () => true,
})

const { playMagic } = useChime()

const isHovered = ref(false)

const activeColors = computed(() =>
    props.magic && isHovered.value
        ? [...props.colors].reverse()
        : props.colors
)

function onMouseEnter() {
    if (!props.magic) return
    isHovered.value = true
    playMagic()
}

function onMouseLeave() {
    if (!props.magic) return
    isHovered.value = false
}

const slots = useSlots()
const innerText = ref("")
const animationValues = ref<number[][]>(Object.values(ColorPalette).map(() => [0, 0]))

const vnode = slots.default?.()[0]

innerText.value = typeof vnode?.children === "string"
    ? vnode.children
    : ""

const getBouncyKey = (key = "") => `${innerText.value.split(' ').join('_')}-${key}`

const getRandomInt = () => {
    const minCeiled = Math.ceil(-1 * props.drift)
    const maxFloored = Math.floor(props.drift)
    return Math.floor(Math.random() * (maxFloored - minCeiled) + minCeiled)
}

const updateWordsValues = () => {
    for (const i in props.colors) {
        const left = getRandomInt()
        const top = getRandomInt()

        animationValues.value[i] = [left, top]

        setTimeout(() => {
            animationValues.value[i] = [0, 0]
        }, props.freq)
    }
}

setInterval(() => updateWordsValues(), 2 * props.freq)
</script>

<style scoped>
.bouncy-container {
    display: block;
    position: relative;
    min-height: 5em;
}

.bouncy-container.is-not-magic {
    cursor: pointer;
}

.bouncy {
    display: block;
    position: absolute;
    font-family: "Jersey 25", sans-serif;
    font-size: 5em;
    color: #f3f3f3;
    transition: margin 1s ease-out;
    line-height: 0.75em;
}
</style>
