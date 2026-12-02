// Comic sound effects ("POW!", "ZAP!" ...) synthesised with the Web Audio API,
// plus the visitor's preference. Sound is ON by default; browsers only
// allow audio after a click/tap/keypress, so the first one unlocks the
// AudioContext (or turning the toggle on does).

const STORAGE_KEY = "comic-sfx";
const MASTER_VOLUME = 0.25;
const UNLOCK_EVENTS = ["pointerdown", "pointerup", "keydown", "touchend"] as const;

type Listener = () => void;

let enabled: boolean | null = null; // read lazily from localStorage
let context: AudioContext | null = null;
let master: GainNode | null = null;
let noiseBuffer: AudioBuffer | null = null;
let unlockArmed = false;
const listeners = new Set<Listener>();

// Sound is ON by default; only a visitor who switched it off keeps it off.
// Browsers still hold audio until their first click/tap/key (see armUnlock).
function readStoredPreference() {
  try {
    return window.localStorage.getItem(STORAGE_KEY) !== "off";
  } catch {
    return true;
  }
}

function storePreference(on: boolean) {
  try {
    window.localStorage.setItem(STORAGE_KEY, on ? "on" : "off");
  } catch {
    // Private mode or storage disabled: the choice just won't persist.
  }
}

function ensureContext() {
  if (context) return context;
  const AudioCtor =
    window.AudioContext ??
    (window as typeof window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AudioCtor) return null;

  context = new AudioCtor();
  // Running/suspended changes (unlock, suspend, the browser pausing audio)
  // change what the toggle should show.
  context.onstatechange = notify;
  const compressor = context.createDynamicsCompressor();
  compressor.threshold.value = -14;
  compressor.ratio.value = 6;
  master = context.createGain();
  master.gain.value = MASTER_VOLUME;
  master.connect(compressor);
  compressor.connect(context.destination);

  noiseBuffer = context.createBuffer(1, context.sampleRate, context.sampleRate);
  const data = noiseBuffer.getChannelData(0);
  for (let i = 0; i < data.length; i += 1) data[i] = Math.random() * 2 - 1;

  return context;
}

// A returning visitor who left sound on still needs one gesture before the
// browser lets audio play, so wait for their first click, tap or key.
function armUnlock() {
  if (unlockArmed) return;
  unlockArmed = true;

  const unlock = () => {
    UNLOCK_EVENTS.forEach((type) => window.removeEventListener(type, unlock));
    unlockArmed = false;
    if (!enabled) return;
    const ctx = ensureContext();
    if (ctx && ctx.state !== "running") void ctx.resume();
  };

  UNLOCK_EVENTS.forEach((type) => window.addEventListener(type, unlock, { passive: true }));
}

// ── Preference store (works with useSyncExternalStore) ──

function notify() {
  listeners.forEach((listener) => listener());
}

function readPreference() {
  if (enabled === null) {
    enabled = readStoredPreference();
    if (enabled) armUnlock();
  }
  return enabled;
}

// What the toggle shows: true only when sound is actually audible, i.e. the
// visitor wants it AND the browser has let audio start. A returning visitor
// who left it on sees "off" until their first click/tap/key unlocks audio,
// then it flips to "on" by itself.
export function getSoundEnabled() {
  if (typeof window === "undefined") return false;
  return readPreference() && context !== null && context.state === "running";
}

export function getSoundEnabledOnServer() {
  return false;
}

export function subscribeSound(listener: Listener) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

// Call from a click handler: switching on is the gesture that unlocks audio.
export function setSoundEnabled(on: boolean) {
  enabled = on;
  storePreference(on);

  if (on) {
    const ctx = ensureContext();
    if (ctx) {
      void ctx.resume().then(() => playBlip());
    }
  } else if (context && context.state === "running") {
    void context.suspend();
  }

  notify();
}

// ── Synth building blocks ──

function envelope(ctx: AudioContext, start: number, peak: number, attack: number, decay: number) {
  const gain = ctx.createGain();
  gain.gain.setValueAtTime(0.0001, start);
  gain.gain.exponentialRampToValueAtTime(peak, start + attack);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + attack + decay);
  gain.connect(master ?? ctx.destination);
  return gain;
}

function tone(
  ctx: AudioContext,
  type: OscillatorType,
  from: number,
  to: number,
  start: number,
  duration: number,
  peak: number,
) {
  const osc = ctx.createOscillator();
  osc.type = type;
  osc.frequency.setValueAtTime(from, start);
  osc.frequency.exponentialRampToValueAtTime(to, start + duration);
  osc.connect(envelope(ctx, start, peak, 0.005, duration));
  osc.start(start);
  osc.stop(start + duration + 0.05);
}

function noise(
  ctx: AudioContext,
  filterType: BiquadFilterType,
  from: number,
  to: number,
  start: number,
  duration: number,
  peak: number,
) {
  if (!noiseBuffer) return;
  const source = ctx.createBufferSource();
  source.buffer = noiseBuffer;
  const filter = ctx.createBiquadFilter();
  filter.type = filterType;
  filter.Q.value = 0.9;
  filter.frequency.setValueAtTime(from, start);
  filter.frequency.exponentialRampToValueAtTime(to, start + duration);
  source.connect(filter);
  filter.connect(envelope(ctx, start, peak, 0.004, duration));
  source.start(start);
  source.stop(start + duration + 0.05);
}

// ── The effects (each well under 600ms) ──

const effects: Record<string, (ctx: AudioContext, t: number) => void> = {
  // Punchy noise burst with a falling pitch.
  POW: (ctx, t) => {
    noise(ctx, "lowpass", 4200, 260, t, 0.22, 0.9);
    tone(ctx, "square", 260, 55, t, 0.2, 0.3);
  },
  // Low body thump plus a slap of mid noise.
  WHAM: (ctx, t) => {
    tone(ctx, "sine", 150, 42, t, 0.3, 1);
    noise(ctx, "bandpass", 1800, 500, t, 0.14, 0.7);
  },
  // Deep sine drop under a rumbling low noise tail.
  BOOM: (ctx, t) => {
    tone(ctx, "sine", 95, 28, t, 0.55, 1);
    tone(ctx, "triangle", 62, 25, t, 0.5, 0.4);
    noise(ctx, "lowpass", 700, 80, t, 0.5, 0.55);
  },
  // Fast falling sawtooth/square sweep.
  ZAP: (ctx, t) => {
    tone(ctx, "sawtooth", 1900, 110, t, 0.22, 0.32);
    tone(ctx, "square", 2600, 180, t + 0.01, 0.2, 0.16);
  },
  // A bright crack, then a POW on top of it.
  KAPOW: (ctx, t) => {
    noise(ctx, "highpass", 2600, 1200, t, 0.06, 0.8);
    noise(ctx, "lowpass", 4200, 240, t + 0.06, 0.26, 0.9);
    tone(ctx, "square", 280, 50, t + 0.06, 0.24, 0.3);
  },
  // A bell: a few sine partials with a quick attack and a ringing decay.
  DING: (ctx, t) => {
    tone(ctx, "sine", 1320, 1318, t, 0.55, 0.5);
    tone(ctx, "sine", 2640, 2636, t, 0.35, 0.16);
    tone(ctx, "sine", 3960, 3954, t, 0.2, 0.07);
  },
};

function playBlip() {
  if (!context || context.state !== "running") return;
  tone(context, "sine", 880, 1320, context.currentTime, 0.08, 0.3);
}

// Plays the effect for a comic word ("KAPOW!" -> KAPOW), `delay` seconds from
// now. Silent unless the visitor has switched sound on and audio is unlocked.
export function playComicSfx(word: string, delay = 0) {
  if (!getSoundEnabled() || !context) return;
  const effect = effects[word.toUpperCase().replace(/[^A-Z]/g, "")] ?? effects.POW;
  effect(context, context.currentTime + delay);
}
