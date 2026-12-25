// Star-Voyage Symphonic Space Score + Crystalline UI Sound Engine
// Pure Web Audio API (0 KB external audio bloat, mobile-safe, with optional ./assets/bgm.mp3 hook)
// Inspired by classic grand Starfleet space-exploration orchestral scores (100% original royalty-free composition)

const NOTE_FREQ = {
  F1: 43.65, G1: 49.00, A1: 55.00, Bb1: 58.27, C2: 65.41, Db2: 69.30, D2: 73.42, Eb2: 77.78, E2: 82.41, F2: 87.31,
  G2: 98.00, Ab2: 103.83, A2: 110.00, Bb2: 116.54, B2: 123.47, C3: 130.81, Db3: 138.59, D3: 146.83, Eb3: 155.56,
  E3: 164.81, F3: 174.61, G3: 196.00, Ab3: 207.65, A3: 220.00, Bb3: 233.08, B3: 246.94,
  C4: 261.63, Db4: 277.18, D4: 293.66, Eb4: 311.13, E4: 329.63, F4: 349.23, G4: 392.00, Ab4: 415.30, A4: 440.00,
  Bb4: 466.16, B4: 493.88, C5: 523.25, Db5: 554.37, D5: 587.33, Eb5: 622.25, E5: 659.25, F5: 698.46,
  G5: 783.99, Ab5: 830.61, A5: 880.00, Bb5: 932.33, C6: 1046.50,
};

// 16-bar noble Star-Voyage harmonic progression (Key of F Major with heroic bVII & bVI space modulations)
// Each bar = 4 beats @ 76 BPM (~3.16s per bar, ~50.5s full symphonic cycle!)
const SCORE_BARS = [
  // Bars 1-4: Opening Deep-Space Horizon & French Horn Call
  {
    bass: "F2",
    pad: ["F3", "A3", "C4", "E4"],
    arp: ["F4", "C5", "A4", "E5", "C5", "A4", "F4", "C5"],
    horn: [[0.0, "C4", 1.5], [1.5, "F4", 2.4]],
    theremin: null,
  },
  {
    bass: "Eb2",
    pad: ["Eb3", "G3", "Bb3", "F4"],
    arp: ["Eb4", "Bb4", "G4", "F5", "Bb4", "G4", "Eb4", "Bb4"],
    horn: [[0.0, "G4", 1.2], [1.25, "F4", 0.75], [2.0, "Bb4", 1.9]],
    theremin: null,
  },
  {
    bass: "Db2",
    pad: ["Db3", "F3", "Ab3", "C4"],
    arp: ["Db4", "Ab4", "F4", "C5", "Ab4", "F4", "Db4", "Ab4"],
    horn: [[0.0, "Ab4", 1.5], [1.5, "G4", 0.5], [2.0, "F4", 1.9]],
    theremin: [[2.0, "C5", "F5", 2.0]],
  },
  {
    bass: "C2",
    pad: ["C3", "G3", "Bb3", "E4"],
    arp: ["C4", "G4", "Bb4", "E5", "G4", "C5", "Bb4", "G4"],
    horn: [[0.0, "G4", 2.5], [2.5, "E4", 1.3]],
    theremin: null,
  },

  // Bars 5-8: Soaring Starfleet Noble Theme
  {
    bass: "F2",
    pad: ["F3", "C4", "A4", "E5"],
    arp: ["F4", "A4", "C5", "F5", "C5", "A4", "E5", "C5"],
    horn: [[0.0, "F4", 1.0], [1.0, "C5", 1.5], [2.5, "Bb4", 0.5], [3.0, "A4", 1.0]],
    theremin: [[0.0, "A5", "C6", 3.5]],
  },
  {
    bass: "D2",
    pad: ["D3", "A3", "F4", "C5"],
    arp: ["D4", "A4", "F5", "C5", "A4", "F4", "D4", "A4"],
    horn: [[0.0, "A4", 1.5], [1.5, "G4", 0.5], [2.0, "F4", 1.9]],
    theremin: null,
  },
  {
    bass: "Bb1",
    pad: ["Bb2", "F3", "D4", "A4"],
    arp: ["Bb3", "F4", "D5", "A4", "F4", "D5", "A4", "F4"],
    horn: [[0.0, "D4", 1.0], [1.0, "F4", 1.0], [2.0, "A4", 1.9]],
    theremin: [[1.5, "F5", "A5", 2.4]],
  },
  {
    bass: "C2",
    pad: ["C3", "G3", "D4", "E4"],
    arp: ["C4", "G4", "C5", "D5", "E5", "D5", "C5", "G4"],
    horn: [[0.0, "G4", 2.0], [2.0, "C5", 1.8]],
    theremin: null,
  },

  // Bars 9-12: Interstellar Nebula Wonder (Lush Cosmic Drift)
  {
    bass: "Db2",
    pad: ["Db3", "Ab3", "F4", "C5"],
    arp: ["Db4", "F4", "Ab4", "C5", "F5", "C5", "Ab4", "F4"],
    horn: [[0.0, "C5", 1.8], [2.0, "Bb4", 0.9], [3.0, "Ab4", 1.0]],
    theremin: [[0.5, "F5", "Ab5", 3.2]],
  },
  {
    bass: "Eb2",
    pad: ["Eb3", "Bb3", "G4", "D5"],
    arp: ["Eb4", "G4", "Bb4", "D5", "G5", "D5", "Bb4", "G4"],
    horn: [[0.0, "Bb4", 1.8], [2.0, "C5", 1.0], [3.0, "D5", 1.0]],
    theremin: null,
  },
  {
    bass: "F2",
    pad: ["F3", "C4", "G4", "A4"],
    arp: ["F4", "C5", "G5", "A5", "G5", "C5", "A4", "F4"],
    horn: [[0.0, "C5", 2.2], [2.5, "A4", 1.4]],
    theremin: [[0.0, "A5", "C6", 3.6]],
  },
  {
    bass: "G1",
    pad: ["G2", "D3", "Bb3", "F4"],
    arp: ["G3", "D4", "Bb4", "F5", "D5", "Bb4", "F4", "D4"],
    horn: [[0.0, "Bb4", 1.5], [1.5, "A4", 0.5], [2.0, "G4", 1.9]],
    theremin: null,
  },

  // Bars 13-16: Grand Finale Fanfare & Return to Warp Cruise
  {
    bass: "Bb1",
    pad: ["Bb2", "F3", "C4", "D4"],
    arp: ["Bb3", "F4", "C5", "D5", "F5", "D5", "C5", "F4"],
    horn: [[0.0, "F4", 0.9], [1.0, "Bb4", 1.0], [2.0, "D5", 1.9]],
    theremin: [[2.0, "D5", "F5", 2.0]],
  },
  {
    bass: "C2",
    pad: ["C3", "G3", "C4", "E4"],
    arp: ["C4", "G4", "E5", "G5", "E5", "C5", "G4", "E4"],
    horn: [[0.0, "E5", 1.5], [1.5, "D5", 0.5], [2.0, "C5", 1.9]],
    theremin: null,
  },
  {
    bass: "Eb2",
    pad: ["Eb3", "Bb3", "F4", "G4"],
    arp: ["Eb4", "Bb4", "F5", "G5", "F5", "Bb4", "G4", "Eb4"],
    horn: [[0.0, "Bb4", 1.4], [1.5, "G4", 0.5], [2.0, "F4", 1.8]],
    theremin: [[0.0, "G5", "F5", 3.2]],
  },
  {
    bass: "F2",
    pad: ["F3", "A3", "C4", "G4"],
    arp: ["F4", "A4", "C5", "G5", "F5", "C5", "A4", "F4"],
    horn: [[0.0, "F4", 3.6]],
    theremin: [[0.5, "C5", "F5", 3.2]],
  },
];

class StarVoyageSoundEngine {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.bgmGain = null;
    this.sfxGain = null;
    this.reverbNode = null;

    this.enabled = true;       // SFX enabled
    this.bgmPlaying = false;   // Music active state
    this.userMutedBgm = false; // True if user explicitly paused music
    this.bgmVolume = 0.62;     // Pleasant balanced volume (0..1)
    this.onStateChange = () => {};

    // Lookahead scheduler state
    this.tempo = 76;
    this.barDuration = (60 / this.tempo) * 4;
    this.currentBar = 0;
    this.nextBarTime = 0;
    this._schedTimer = null;

    // Optional external licensed MP3 track support (./assets/bgm.mp3)
    this._customAudio = null;
    this._customChecked = false;
    this._useCustomMp3 = false;

    document.addEventListener("visibilitychange", () => {
      if (!this.ctx) return;
      if (document.hidden) {
        if (this.bgmPlaying) {
          this.ctx.suspend().catch(() => {});
          if (this._customAudio) this._customAudio.pause();
        }
      } else if (this.bgmPlaying) {
        this.ctx.resume().catch(() => {});
        if (this._customAudio && this._useCustomMp3) {
          this._customAudio.play().catch(() => {});
        }
      }
    });
  }

  _initGraph() {
    if (this.ctx) return this.ctx;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;
    const ctx = new AudioCtx();
    this.ctx = ctx;

    // Master limiter/compressor prevents any clipping on phones or headphones
    const comp = ctx.createDynamicsCompressor();
    comp.threshold.setValueAtTime(-16, ctx.currentTime);
    comp.knee.setValueAtTime(18, ctx.currentTime);
    comp.ratio.setValueAtTime(4, ctx.currentTime);
    comp.attack.setValueAtTime(0.01, ctx.currentTime);
    comp.release.setValueAtTime(0.22, ctx.currentTime);

    this.masterGain = ctx.createGain();
    this.masterGain.gain.setValueAtTime(0.88, ctx.currentTime);

    this.bgmGain = ctx.createGain();
    this.bgmGain.gain.setValueAtTime(0.0001, ctx.currentTime);

    this.sfxGain = ctx.createGain();
    this.sfxGain.gain.setValueAtTime(0.85, ctx.currentTime);

    // Synthesize lush 2.8s stereo cathedral concert-hall reverb impulse response
    this.reverbNode = this._createCathedralReverb(ctx, 2.8, 2.6);
    const reverbWet = ctx.createGain();
    reverbWet.gain.setValueAtTime(0.42, ctx.currentTime);

    const bgmDry = ctx.createGain();
    bgmDry.gain.setValueAtTime(0.76, ctx.currentTime);

    this.bgmGain.connect(bgmDry);
    this.bgmGain.connect(this.reverbNode);
    this.reverbNode.connect(reverbWet);
    bgmDry.connect(comp);
    reverbWet.connect(comp);

    this.sfxGain.connect(comp);
    comp.connect(this.masterGain);
    this.masterGain.connect(ctx.destination);

    return ctx;
  }

  _createCathedralReverb(ctx, seconds = 2.8, decay = 2.6) {
    const rate = ctx.sampleRate;
    const len = Math.floor(rate * seconds);
    const impulse = ctx.createBuffer(2, len, rate);
    for (let ch = 0; ch < 2; ch++) {
      const data = impulse.getChannelData(ch);
      for (let i = 0; i < len; i++) {
        const env = Math.pow(1 - i / len, decay);
        data[i] = (Math.random() * 2 - 1) * env * 0.5;
      }
    }
    const conv = ctx.createConvolver();
    conv.buffer = impulse;
    return conv;
  }

  ensureCtx() {
    const ctx = this._initGraph();
    if (!ctx) return null;
    if (ctx.state === "suspended") {
      ctx.resume().catch(() => {});
    }
    return ctx;
  }

  // Called once on first user pointer/key gesture to auto-start space symphony seamlessly
  unlockAndAutoStart() {
    if (this.userMutedBgm || this.bgmPlaying) return false;
    return this.startBgm();
  }

  startBgm() {
    const ctx = this.ensureCtx();
    if (!ctx) return false;
    if (this.bgmPlaying) return true;

    this.bgmPlaying = true;
    this.userMutedBgm = false;
    this.enabled = true;

    const now = ctx.currentTime;
    this.bgmGain.gain.cancelScheduledValues(now);
    this.bgmGain.gain.setValueAtTime(Math.max(0.0001, this.bgmGain.gain.value), now);
    this.bgmGain.gain.linearRampToValueAtTime(this.bgmVolume * 0.55, now + 2.0);

    this.nextBarTime = now + 0.08;
    this._scheduleLoop();
    clearInterval(this._schedTimer);
    this._schedTimer = setInterval(() => this._scheduleLoop(), 320);

    this.onStateChange(this.getState());
    return true;
  }

  stopBgm(explicitByUser = false) {
    if (explicitByUser) this.userMutedBgm = true;
    this.bgmPlaying = false;
    clearInterval(this._schedTimer);
    this._schedTimer = null;

    if (this._customAudio) this._customAudio.pause();
    if (this.ctx && this.bgmGain) {
      const now = this.ctx.currentTime;
      this.bgmGain.gain.cancelScheduledValues(now);
      this.bgmGain.gain.setValueAtTime(Math.max(0.0001, this.bgmGain.gain.value), now);
      this.bgmGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.4);
    }
    this.onStateChange(this.getState());
  }

  toggleBgm() {
    if (this.bgmPlaying) {
      this.stopBgm(true);
      return false;
    }
    this.startBgm();
    this.playChime(523.25, 0.08);
    return true;
  }

  toggle() {
    return this.toggleBgm();
  }

  setVolume(norm) {
    this.bgmVolume = Math.max(0, Math.min(1, Number(norm)));
    if (this._customAudio) this._customAudio.volume = this.bgmVolume;
    if (this.ctx && this.bgmGain && this.bgmPlaying) {
      const now = this.ctx.currentTime;
      this.bgmGain.gain.cancelScheduledValues(now);
      this.bgmGain.gain.setTargetAtTime(Math.max(0.0001, this.bgmVolume * 0.55), now, 0.08);
    }
    this.onStateChange(this.getState());
  }

  getState() {
    return {
      playing: this.bgmPlaying,
      volume: this.bgmVolume,
      enabled: this.enabled,
    };
  }

  // --- Symphonic Lookahead Bar Scheduler ---
  _scheduleLoop() {
    if (!this.bgmPlaying || !this.ctx || document.hidden) return;
    const lookahead = 0.85;
    while (this.nextBarTime < this.ctx.currentTime + lookahead) {
      const bar = SCORE_BARS[this.currentBar % SCORE_BARS.length];
      this._playBar(bar, this.nextBarTime, this.barDuration);
      this.nextBarTime += this.barDuration;
      this.currentBar = (this.currentBar + 1) % SCORE_BARS.length;
    }
  }

  _playBar(bar, t0, dur) {
    const beat = dur / 4;

    // 1. Deep Warp-Core Cello + Sub-Bass Pedal
    const bassF = NOTE_FREQ[bar.bass];
    if (bassF) this._playBass(bassF, t0, dur + 0.35);

    // 2. Lush Wide-Stereo Space String Ensemble Pad
    bar.pad.forEach((n, idx) => {
      const f = NOTE_FREQ[n];
      if (f) this._playStringPad(f, t0, dur + 0.45, idx * 0.03);
    });

    // 3. Shimmering Celesta / Starfield Harp Arpeggio (8th notes)
    bar.arp.forEach((n, idx) => {
      const f = NOTE_FREQ[n];
      if (f) this._playCelesta(f, t0 + idx * (beat * 0.5), 1.35, idx % 2 === 0 ? 0.055 : 0.036);
    });

    // 4. Heroic French Horn / Brass Ensemble Melody
    if (bar.horn) {
      bar.horn.forEach(([bOff, n, bLen]) => {
        const f = NOTE_FREQ[n];
        if (f) this._playFrenchHorn(f, t0 + bOff * beat, bLen * beat);
      });
    }

    // 5. Ethereal Cosmic Soprano / Vintage Sci-Fi Theremin Glide
    if (bar.theremin) {
      bar.theremin.forEach(([bOff, nStart, nEnd, bLen]) => {
        const f1 = NOTE_FREQ[nStart];
        const f2 = NOTE_FREQ[nEnd];
        if (f1 && f2) this._playSpaceTheremin(f1, f2, t0 + bOff * beat, bLen * beat);
      });
    }
  }

  _playBass(freq, t, dur) {
    const ctx = this.ctx;
    // Pure sub-octave weight + warm bowed cello sawtooth
    const sub = ctx.createOscillator();
    const cello = ctx.createOscillator();
    const flt = ctx.createBiquadFilter();
    const g = ctx.createGain();

    sub.type = "sine";
    sub.frequency.setValueAtTime(freq * 0.5, t);
    cello.type = "sawtooth";
    cello.frequency.setValueAtTime(freq, t);

    flt.type = "lowpass";
    flt.frequency.setValueAtTime(220, t);
    flt.frequency.linearRampToValueAtTime(340, t + dur * 0.45);
    flt.frequency.linearRampToValueAtTime(190, t + dur);

    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(0.24, t + 0.45);
    g.gain.setValueAtTime(0.22, t + dur - 0.55);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);

    const subG = ctx.createGain();
    subG.gain.value = 0.55;
    const celloG = ctx.createGain();
    celloG.gain.value = 0.45;

    sub.connect(subG);
    cello.connect(flt);
    flt.connect(celloG);
    subG.connect(g);
    celloG.connect(g);
    g.connect(this.bgmGain);

    sub.start(t);
    cello.start(t);
    sub.stop(t + dur + 0.05);
    cello.stop(t + dur + 0.05);
  }

  _playStringPad(freq, t, dur, delay = 0) {
    const ctx = this.ctx;
    const start = t + delay;
    const o1 = ctx.createOscillator();
    const o2 = ctx.createOscillator();
    const flt = ctx.createBiquadFilter();
    const g = ctx.createGain();

    o1.type = "sawtooth";
    o2.type = "triangle";
    o1.frequency.setValueAtTime(freq * 0.997, start);
    o2.frequency.setValueAtTime(freq * 1.003, start);

    flt.type = "lowpass";
    flt.frequency.setValueAtTime(950, start);
    flt.frequency.linearRampToValueAtTime(1550, start + dur * 0.55);
    flt.frequency.linearRampToValueAtTime(880, start + dur);
    flt.Q.value = 0.9;

    g.gain.setValueAtTime(0.0001, start);
    g.gain.linearRampToValueAtTime(0.052, start + 0.75);
    g.gain.setValueAtTime(0.048, start + dur - 0.7);
    g.gain.exponentialRampToValueAtTime(0.0001, start + dur);

    o1.connect(flt);
    o2.connect(flt);
    flt.connect(g);
    g.connect(this.bgmGain);

    o1.start(start);
    o2.start(start);
    o1.stop(start + dur + 0.05);
    o2.stop(start + dur + 0.05);
  }

  _playFrenchHorn(freq, t, dur) {
    const ctx = this.ctx;
    const o1 = ctx.createOscillator();
    const o2 = ctx.createOscillator();
    const flt = ctx.createBiquadFilter();
    const g = ctx.createGain();

    // Dual detuned sawtooths with classic brass filter swell (authentic warm French horn tone!)
    o1.type = "sawtooth";
    o2.type = "sawtooth";
    o1.frequency.setValueAtTime(freq * 0.9985, t);
    o2.frequency.setValueAtTime(freq * 1.0018, t);

    // Expressive vibrato on sustained notes
    if (dur > 0.7) {
      const vib = ctx.createOscillator();
      const vibG = ctx.createGain();
      vib.frequency.setValueAtTime(4.7, t);
      vibG.gain.setValueAtTime(0.0001, t);
      vibG.gain.linearRampToValueAtTime(freq * 0.0042, t + 0.45);
      vib.connect(vibG);
      vibG.connect(o1.frequency);
      vibG.connect(o2.frequency);
      vib.start(t);
      vib.stop(t + dur + 0.15);
    }

    flt.type = "lowpass";
    flt.Q.value = 1.6;
    flt.frequency.setValueAtTime(340, t);
    flt.frequency.exponentialRampToValueAtTime(Math.min(2400, freq * 4.2), t + Math.min(0.22, dur * 0.35));
    flt.frequency.exponentialRampToValueAtTime(Math.max(480, freq * 1.7), t + dur);

    const endT = t + dur + 0.12;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(0.115, t + Math.min(0.16, dur * 0.3));
    g.gain.setValueAtTime(0.095, Math.max(t + 0.17, t + dur - 0.18));
    g.gain.exponentialRampToValueAtTime(0.0001, endT);

    o1.connect(flt);
    o2.connect(flt);
    flt.connect(g);
    g.connect(this.bgmGain);

    o1.start(t);
    o2.start(t);
    o1.stop(endT + 0.05);
    o2.stop(endT + 0.05);
  }

  _playSpaceTheremin(fStart, fEnd, t, dur) {
    const ctx = this.ctx;
    const osc = ctx.createOscillator();
    const vib = ctx.createOscillator();
    const vibG = ctx.createGain();
    const flt = ctx.createBiquadFilter();
    const g = ctx.createGain();

    osc.type = "sine";
    osc.frequency.setValueAtTime(fStart, t);
    osc.frequency.exponentialRampToValueAtTime(fEnd, t + Math.min(0.75, dur * 0.42));

    // Classic dreamy sci-fi soprano shimmer vibrato
    vib.frequency.setValueAtTime(5.6, t);
    vibG.gain.setValueAtTime(0.0001, t);
    vibG.gain.linearRampToValueAtTime(fEnd * 0.009, t + 0.55);
    vib.connect(vibG);
    vibG.connect(osc.frequency);

    flt.type = "lowpass";
    flt.frequency.setValueAtTime(2600, t);

    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(0.055, t + 0.55);
    g.gain.setValueAtTime(0.048, Math.max(t + 0.6, t + dur - 0.65));
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur + 0.1);

    osc.connect(flt);
    flt.connect(g);
    g.connect(this.bgmGain);

    osc.start(t);
    vib.start(t);
    osc.stop(t + dur + 0.15);
    vib.stop(t + dur + 0.15);
  }

  _playCelesta(freq, t, dur, peak = 0.048) {
    const ctx = this.ctx;
    const osc = ctx.createOscillator();
    const over = ctx.createOscillator();
    const g = ctx.createGain();
    const og = ctx.createGain();

    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, t);
    over.type = "triangle";
    over.frequency.setValueAtTime(freq * 2, t);
    og.gain.value = 0.16;

    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(peak, t + 0.014);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);

    osc.connect(g);
    over.connect(og);
    og.connect(g);
    g.connect(this.bgmGain);

    osc.start(t);
    over.start(t);
    osc.stop(t + dur + 0.04);
    over.stop(t + dur + 0.04);
  }

  // --- Crystalline UI Sound Effects (Harmonized in F Major to match the Space Score!) ---
  playSelect(bp = -30) {
    if (!this.enabled) return;
    const ctx = this.ensureCtx();
    if (!ctx) return;
    const now = ctx.currentTime;
    // F-Major pentatonic chimes so clicking any molecule blends harmoniously with the orchestra!
    const scale = [349.23, 392.0, 440.0, 523.25, 587.33, 698.46, 783.99, 880.0];
    const norm = Math.max(0, Math.min(1, (bp + 120) / 200));
    const freq = scale[Math.floor((1 - norm) * (scale.length - 1))];
    this.playChime(freq, 0.13, now);
    this.playChime(freq * 1.5, 0.06, now + 0.045);
  }

  playChime(freq, gainPeak = 0.11, startTime = null) {
    if (!this.enabled) return;
    const ctx = this.ensureCtx();
    if (!ctx) return;
    const t = startTime ?? ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, t);
    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.exponentialRampToValueAtTime(gainPeak, t + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.5);
    osc.connect(gain);
    gain.connect(this.sfxGain || ctx.destination);
    osc.start(t);
    osc.stop(t + 0.55);
  }

  playMorph() {
    if (!this.enabled) return;
    const ctx = this.ensureCtx();
    if (!ctx) return;
    const now = ctx.currentTime;
    const notes = [349.23, 440.0, 523.25, 698.46];
    notes.forEach((f, i) => this.playChime(f, 0.075, now + i * 0.055));
  }

  playSupernova() {
    if (!this.enabled) return;
    const ctx = this.ensureCtx();
    if (!ctx) return;
    const now = ctx.currentTime;
    const chord = [174.61, 261.63, 349.23, 440.0, 523.25, 698.46, 880.0];
    chord.forEach((f, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = i % 2 === 0 ? "triangle" : "sine";
      const t = now + i * 0.065;
      osc.frequency.setValueAtTime(f, t);
      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.exponentialRampToValueAtTime(0.09, t + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 1.5);
      osc.connect(gain);
      gain.connect(this.sfxGain || ctx.destination);
      osc.start(t);
      osc.stop(t + 1.55);
    });
  }
}

export const soundEngine = new StarVoyageSoundEngine();
