let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const Ctx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctx) return null;
  if (!audioCtx) {
    audioCtx = new Ctx();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function playTone(
  frequency: number,
  durationSec: number,
  type: OscillatorType,
  gainPeak: number,
  delaySec = 0
) {
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime + delaySec;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = type;
  osc.frequency.setValueAtTime(frequency, now);

  gain.gain.setValueAtTime(0.001, now);
  gain.gain.exponentialRampToValueAtTime(gainPeak, now + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.001, now + durationSec);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(now);
  osc.stop(now + durationSec + 0.02);
}

export function playSoundEffect(
  kind: 'correct' | 'wrong' | 'complete' | 'hint',
  enabled: boolean
) {
  if (!enabled) return;
  try {
    if (kind === 'correct') {
      playTone(523.25, 0.14, 'sine', 0.11, 0);
      playTone(659.25, 0.18, 'sine', 0.12, 0.08);
    } else if (kind === 'wrong') {
      playTone(260, 0.16, 'triangle', 0.09, 0);
      playTone(210, 0.22, 'triangle', 0.08, 0.09);
    } else if (kind === 'hint') {
      playTone(440, 0.12, 'sine', 0.08, 0);
      playTone(554.37, 0.14, 'sine', 0.08, 0.06);
    } else if (kind === 'complete') {
      playTone(523.25, 0.14, 'sine', 0.1, 0);
      playTone(659.25, 0.14, 'sine', 0.1, 0.09);
      playTone(783.99, 0.22, 'sine', 0.11, 0.18);
      playTone(1046.5, 0.3, 'sine', 0.12, 0.28);
    }
  } catch {
    // Ignore audio context autoplay errors
  }
}
