let sharedAudioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!sharedAudioCtx) {
    const Ctor =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (Ctor) {
      sharedAudioCtx = new Ctor();
    }
  }
  if (sharedAudioCtx && sharedAudioCtx.state === 'suspended') {
    sharedAudioCtx.resume().catch(() => {});
  }
  return sharedAudioCtx;
}

function playTone(
  freq: number,
  duration: number,
  type: OscillatorType = 'triangle',
  delay = 0,
  volume = 0.14
) {
  const ctx = getAudioContext();
  if (!ctx) return;
  try {
    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(volume, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration);
  } catch {
    // Audio playback blocked or unavailable
  }
}

export function playSFX(kind: 'click' | 'correct' | 'wrong' | 'win' | 'countdown' | 'go') {
  switch (kind) {
    case 'click':
      playTone(480, 0.06, 'sine', 0, 0.08);
      break;
    case 'countdown':
      playTone(440, 0.12, 'triangle', 0, 0.12);
      break;
    case 'go':
      playTone(587.33, 0.12, 'triangle', 0, 0.15);
      playTone(880, 0.22, 'triangle', 0.1, 0.16);
      break;
    case 'correct':
      playTone(523.25, 0.14, 'triangle', 0, 0.15);
      playTone(659.25, 0.16, 'triangle', 0.09, 0.15);
      playTone(783.99, 0.25, 'triangle', 0.18, 0.16);
      break;
    case 'wrong':
      playTone(230, 0.16, 'sawtooth', 0, 0.11);
      playTone(175, 0.24, 'sawtooth', 0.12, 0.11);
      break;
    case 'win':
      playTone(523.25, 0.14, 'triangle', 0, 0.15);
      playTone(659.25, 0.14, 'triangle', 0.12, 0.15);
      playTone(783.99, 0.16, 'triangle', 0.24, 0.15);
      playTone(1046.5, 0.42, 'triangle', 0.36, 0.18);
      break;
  }
}

export function playChargeTick(progressPct: number) {
  const freq = 340 + Math.min(100, progressPct) * 4.5;
  playTone(freq, 0.05, 'sine', 0, 0.05);
}

export function speakEnglish(text: string) {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  try {
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = 'en-US';
    utter.rate = 0.84;
    utter.pitch = 1.08;

    const voices = window.speechSynthesis.getVoices();
    const preferred =
      voices.find((v) => v.lang.startsWith('en-US') && /Google|Samantha|Natural|Female/i.test(v.name)) ||
      voices.find((v) => v.lang.startsWith('en-US')) ||
      voices.find((v) => v.lang.startsWith('en'));
    if (preferred) {
      utter.voice = preferred;
    }

    window.speechSynthesis.speak(utter);
  } catch {
    // SpeechSynthesis unavailable
  }
}
