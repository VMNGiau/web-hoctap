// Subtle tactile Web Audio API synthesizer for interactive learning feedback

const MUTE_KEY = 'edulab_sound_muted_v1'

let audioCtx: AudioContext | null = null

function getCtx(): AudioContext | null {
  if (typeof window === 'undefined') return null
  const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
  if (!Ctx) return null
  if (!audioCtx) {
    audioCtx = new Ctx()
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {})
  }
  return audioCtx
}

export function isSoundMuted(): boolean {
  try {
    return localStorage.getItem(MUTE_KEY) === 'true'
  } catch {
    return false
  }
}

export function setSoundMuted(muted: boolean): void {
  try {
    localStorage.setItem(MUTE_KEY, String(muted))
  } catch {
    // ignore storage errors
  }
}

function playTone(
  freq: number,
  duration: number,
  type: OscillatorType = 'sine',
  gainPeak = 0.08,
  delay = 0
) {
  if (isSoundMuted()) return
  const ctx = getCtx()
  if (!ctx) return

  const now = ctx.currentTime + delay
  const osc = ctx.createOscillator()
  const gain = ctx.createGain()

  osc.type = type
  osc.frequency.setValueAtTime(freq, now)

  gain.gain.setValueAtTime(0.001, now)
  gain.gain.exponentialRampToValueAtTime(gainPeak, now + 0.015)
  gain.gain.exponentialRampToValueAtTime(0.001, now + duration)

  osc.connect(gain)
  gain.connect(ctx.destination)

  osc.start(now)
  osc.stop(now + duration + 0.02)
}

export const soundFX = {
  click() {
    playTone(540, 0.055, 'triangle', 0.05)
  },
  coin() {
    playTone(1180, 0.07, 'sine', 0.06, 0)
    playTone(1560, 0.09, 'sine', 0.05, 0.045)
  },
  correct() {
    playTone(523.25, 0.12, 'sine', 0.08, 0) // C5
    playTone(659.25, 0.16, 'sine', 0.08, 0.08) // E5
  },
  wrong() {
    playTone(220, 0.12, 'triangle', 0.07, 0)
    playTone(185, 0.15, 'triangle', 0.06, 0.09)
  },
  complete() {
    playTone(523.25, 0.11, 'sine', 0.07, 0) // C5
    playTone(659.25, 0.11, 'sine', 0.07, 0.07) // E5
    playTone(783.99, 0.22, 'sine', 0.08, 0.14) // G5
  },
}
