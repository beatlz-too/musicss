let audioCtx: AudioContext | null = null

function getAudioContext(): AudioContext {
    if (!audioCtx) {
        audioCtx = new AudioContext()
    }
    return audioCtx
}

export enum NOTE_FREQS {
    B  = 493.88, // B Lydian root
    Cs = 554.37, // C#5
    Ds = 622.25, // D#5
    Es = 698.46, // E#5 (F5)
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
        compressor.threshold.value = -18  // dB
        compressor.knee.value      = 3    // tighter knee
        compressor.ratio.value     = 16   // near-limiting ratio
        compressor.attack.value    = 0.001
        compressor.release.value   = 0.1

        // Signal chain — delay taps AFTER dryGain so echoes follow the envelope:
        // osc → dryGain ─┬──────────────────────────────→ compressor → destination
        //                 └→ delayNode → delayGain ─┬───→ compressor
        //                               └───────────┘ (feedback)
        oscillator.connect(dryGain)
        dryGain.connect(compressor)

        dryGain.connect(delayNode)    // tap delay from AFTER the envelope, not raw osc
        delayNode.connect(delayGain)
        delayGain.connect(compressor)
        delayGain.connect(delayNode)  // feedback loop

        compressor.connect(ctx.destination)

        delayNode.delayTime.value = delayTime
        delayGain.gain.value = 0.22   // lower so echoes always decay below dry

        oscillator.type = 'sine'
        oscillator.frequency.setValueAtTime(frequency, ctx.currentTime)

        // Gentle attack + exponential decay
        dryGain.gain.setValueAtTime(0, ctx.currentTime)
        dryGain.gain.linearRampToValueAtTime(0.2, ctx.currentTime + 0.02)
        dryGain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + duration)

        oscillator.start(ctx.currentTime)
        oscillator.stop(ctx.currentTime + duration)
    }

    return { play }
}
