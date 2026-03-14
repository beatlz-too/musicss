import type { SoundFXPreset, ColorFXPreset } from './magic'

/**
 * Type-safe constants for sound effect presets.
 * Use these instead of raw strings when building MagicConfig objects.
 *
 * @example
 * { event: 'click', soundFX: SoundFX.magic }
 */
export const SoundFX = {
  chime: 'chime',
  magic: 'magic',
} as const satisfies Record<SoundFXPreset, SoundFXPreset>

/**
 * Type-safe constants for color effect presets.
 *
 * @example
 * { event: 'mouseenter', colorFX: ColorFX.rainbow }
 */
export const ColorFX = {
  rainbow: 'rainbow',
} as const satisfies Record<ColorFXPreset, ColorFXPreset>
