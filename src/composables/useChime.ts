let audioCtx: AudioContext | null = null

function getAudioContext(): AudioContext {
    if (!audioCtx) {
        audioCtx = new AudioContext()
    }
    return audioCtx
}

export enum NOTE_FREQS {
    B  = 493.88, // B4
    Cs = 554.37, // C#5
    Ds = 622.25, // D#5
    F  = 698.46, // F5  (= E#5, the Lydian #4)
    Fs = 739.99, // F#5
    Gs = 830.61, // G#5
    As = 932.33, // A#5
}

/**
 * Plays a sine wave chime at the given frequency,
 * with a dotted 1/8 note delay echo and a master compressor to prevent clipping.
 */
export function useChime(bpm = 120) {
    // Dotted 1/8 note = (60 / bpm) * 0.5 * 1.5
    const delayTime = (60 / bpm) * 0.5 * 1.5

    function play(frequency: number, duration = 0.8) {
        const ctx = getAudioContext()

        const oscillator = ctx.createOscillator()
        const dryGain    = ctx.createGain()
        const delayNode  = ctx.createDelay(2.0)
        const delayGain  = ctx.createGain()
        const compressor = ctx.createDynamicsCompressor()

        // Compressor as a hard limiter — catches any summed peaks before they clip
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

    // Plays one note of the magic arpeggio — sine, slow attack, long decay, lush delay.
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
        delayGain.connect(delayNode) // feedback — higher value = more shimmer
        compressor.connect(ctx.destination)

        // Longer, spacious delay for an ethereal haze
        delayNode.delayTime.value = delayTime * 2.5
        delayGain.gain.value = 0.42

        oscillator.type = 'sine'
        oscillator.frequency.setValueAtTime(frequency, ctx.currentTime)

        // Slow attack → the notes bloom in rather than strike
        dryGain.gain.setValueAtTime(0, ctx.currentTime)
        dryGain.gain.linearRampToValueAtTime(0.07, ctx.currentTime + 0.18)
        dryGain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + duration)

        oscillator.start(ctx.currentTime)
        oscillator.stop(ctx.currentTime + duration + 1.5) // extra tail for delay
    }

    /**
     * Bmaj13#11 — brilliant voicing ascending arpeggio.
     *
     * Chord tones (B Lydian):
     *   B4   — root       (493.88 Hz)
     *   D#5  — maj 3rd    (622.25)
     *   F#5  — 5th        (739.99)
     *   A#5  — maj 7th    (932.33)
     *   C#6  — maj 9th    (1108.73)  ← octave jump: brilliant register
     *   F6   — #11        (1396.91)  ← the Lydian colour tone
     *   G#6  — maj 13th   (1661.22)  ← top of the voicing
     *
     * Notes bloom one by one, each ringing for 3+ seconds with shimmering delay.
     */
    function playMagic() {
        const notes = [
            NOTE_FREQS.B,          // B4   — root
            NOTE_FREQS.Ds,         // D#5  — maj 3rd
            NOTE_FREQS.Fs,         // F#5  — 5th
            NOTE_FREQS.As,         // A#5  — maj 7th
            NOTE_FREQS.Cs * 2,     // C#6  — maj 9th
            NOTE_FREQS.F  * 2,     // F6   — #11, Lydian colour
            NOTE_FREQS.Gs * 2,     // G#6  — maj 13th
        ]

        notes.forEach((freq, i) => {
            setTimeout(() => playEthereal(freq), i * 95)
        })
    }

    return { play, playMagic }
}
