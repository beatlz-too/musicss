import { useChime, playMagic } from '@/composables/useChime'
import { delay } from '@/utils/chime-fx'
import { Scale } from '@/utils/scale'
import { getOctave } from '@/utils/notes'

const { create } = useChime()

/**
 * Preset sound effects available out of the box.
 * - 'chime' : single note chime at the scale tonic (B4)
 * - 'magic' : Bmaj13#11 ascending arpeggio, brilliant voicing
 */
export type SoundFXPreset = 'chime' | 'magic'

// Pre-built play functions. create() is safe at module level because the
// AudioContext and FX nodes are initialised lazily on first play() call.
const _chime = create({
  note: getOctave({ note: Scale[1], octave: 1 }),
  fx:   [delay({ time: 0.375, feedback: 0.22, level: 0.22 })],
})

export const SOUND_FX: Record<SoundFXPreset, () => void> = {
  chime: _chime,
  magic: playMagic,
}

/**
 * Preset color effects available out of the box.
 * Each value is the CSS class toggled on the Magic wrapper for the duration of the effect.
 * - 'rainbow' : animated rainbow border sweep
 */
export type ColorFXPreset = 'rainbow'

export const COLOR_FX: Record<ColorFXPreset, string> = {
  rainbow: 'magic-rainbow',
}

/**
 * Configuration object for the <Magic /> component.
 *
 * @example
 * const cfg: MagicConfig = {
 *   event: 'mouseenter',
 *   soundFX: 'magic',
 *   colorFX: 'rainbow',
 * }
 *
 * // Custom callbacks are also accepted:
 * const cfg: MagicConfig = {
 *   event: 'click',
 *   soundFX: () => myAudioLib.play('ding'),
 *   colorFX: () => myAnimation.run(),
 * }
 */
export interface MagicConfig {
  event: keyof HTMLElementEventMap
  soundFX?: SoundFXPreset | (() => void)
  colorFX?: ColorFXPreset | (() => void)
}

/** Duration (ms) the color effect class stays active before being removed. */
export const COLOR_FX_DURATION_MS = 1500
