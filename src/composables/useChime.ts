import { Scale, getChord } from '@/utils/scale'
import { getOctave } from '@/utils/notes'

let audioCtx: AudioContext | null = null

function getAudioContext(): AudioContext {
    if (!audioCtx) audioCtx = new AudioContext()
    return audioCtx
}

/**
 * Plays a sine wave chime at the given frequency,
 * with a dotted 1/8 note delay echo and a master compressor to prevent clipping.
 */
export function useChime(bpm = 120) {
    const delayTime = (60 / bpm) * 0.5 * 1.5 // dotted 1/8 note

    function play(frequency: number, duration = 0.8) {
        const ctx = getAudioContext()

        const oscillator = ctx.createOscillator()
        const dryGain    = ctx.createGain()
        const delayNode  = ctx.createDelay(2.0)
        const delayGain  = ctx.createGain()
        const compressor = ctx.createDynamicsCompressor()

        compressor.threshold.value = -18
        compressor.knee.value      = 3
        compressor.ratio.value     = 16
        compressor.attack.value    = 0.001
        compressor.release.value   = 0.1

        oscillator.connect(dryGain)
        dryGain.connect(compressor)
        dryGain.connect(delayNode)
        delayNode.connect(delayGain)
        delayGain.connect(compressor)
        delayGain.connect(delayNode) // feedback loop
        compressor.connect(ctx.destination)

        delayNode.delayTime.value = delayTime
        delayGain.gain.value = 0.22

        oscillator.type = 'sine'
        oscillator.frequency.setValueAtTime(frequency, ctx.currentTime)

        dryGain.gain.setValueAtTime(0, ctx.currentTime)
        dryGain.gain.linearRampToValueAtTime(0.2, ctx.currentTime + 0.02)
        dryGain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + duration)

        oscillator.start(ctx.currentTime)
        oscillator.stop(ctx.currentTime + duration)
    }

    // Single ethereal note — slow attack, long tail, lush feedback delay.
    function playEthereal(frequency: number, duration = 3.2) {
        const ctx = getAudioContext()

        const oscillator = ctx.createOscillator()
        const dryGain    = ctx.createGain()
        const delayNode  = ctx.createDelay(4.0)
        const delayGain  = ctx.createGain()
        const compressor = ctx.createDynamicsCompressor()

        compressor.threshold.value = -18
        compressor.knee.value      = 6
        compressor.ratio.value     = 8
        compressor.attack.value    = 0.01
        compressor.release.value   = 0.4

        oscillator.connect(dryGain)
        dryGain.connect(compressor)
        dryGain.connect(delayNode)
        delayNode.connect(delayGain)
        delayGain.connect(compressor)
        delayGain.connect(delayNode) // feedback loop
        compressor.connect(ctx.destination)

        delayNode.delayTime.value = delayTime * 2.5
        delayGain.gain.value = 0.42

        oscillator.type = 'sine'
        oscillator.frequency.setValueAtTime(frequency, ctx.currentTime)

        dryGain.gain.setValueAtTime(0, ctx.currentTime)
        dryGain.gain.linearRampToValueAtTime(0.07, ctx.currentTime + 0.18)
        dryGain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + duration)

        oscillator.start(ctx.currentTime)
        oscillator.stop(ctx.currentTime + duration + 1.5)
    }

    /**
     * Bmaj13#11 — brilliant voicing ascending arpeggio.
     *
     * Scale degrees and octave shifts:
     *   1 +1 → B4   (root)
     *   3 +1 → D#5  (maj 3rd)
     *   5 +1 → F#5  (5th)
     *   7 +1 → A#5  (maj 7th)
     *   2 +2 → C#6  (maj 9th)    ← brilliant register
     *   4 +2 → F6   (#11, Lydian colour)
     *   6 +2 → G#6  (maj 13th)
     */
    function playMagic() {
        // Bmaj13#11 — all 7 diatonic thirds from the root, shifted up one octave
        // for a brilliant register (B4 → G#6).
        const notes = getChord({ note: Scale[1], extension: 7 })
            .map(f => getOctave({ note: f, octave: 1 }))

        notes.forEach((freq, i) => {
            setTimeout(() => playEthereal(freq), i * 95)
        })
    }

    return { play, playMagic }
}
