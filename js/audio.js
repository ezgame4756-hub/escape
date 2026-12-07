// Procedural Web Audio API sound & atmospheric horror BGM engine
class SoundEngine {
  constructor() {
    this.ctx = null;
    this.muted = false;
    this.volume = 1.0;
    this.bgmInterval = null;
    this.droneOsc = null;
    this.droneGain = null;
    this.chaseMode = false;
    this.stepTick = 0;
  }

  setVolume(v) {
    this.volume = Math.max(0, Math.min(1, v));
    if (this.droneGain && this.ctx) {
      this.droneGain.gain.setValueAtTime((this.chaseMode ? 0.045 : 0.025) * this.volume, this.ctx.currentTime);
    }
  }

  init() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) this.ctx = new AudioCtx();
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  toggleMute() {
    this.muted = !this.muted;
    if (this.muted) this.stopBgm();
    else this.startBgm(this.chaseMode);
    return this.muted;
  }

  playTone(freq, duration, type = 'sine', vol = 0.12, slideTo = null) {
    if (this.muted || !this.ctx || this.volume <= 0) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (slideTo) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(20, slideTo), now + duration);
    }
    const scaledVol = Math.max(0.001, vol * this.volume);
    gain.gain.setValueAtTime(scaledVol, now);
    gain.gain.exponentialRampToValueAtTime(0.0008, now + duration);
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + duration);
  }

  playStep(running = false) {
    this.playTone(running ? 140 : 100, 0.05, 'triangle', 0.04, 50);
  }

  playTextBlip() {
    this.playTone(520 + Math.random() * 80, 0.03, 'square', 0.018);
  }

  playPickup() {
    this.playTone(523.25, 0.12, 'triangle', 0.11);
    setTimeout(() => this.playTone(659.25, 0.12, 'triangle', 0.11), 80);
    setTimeout(() => this.playTone(783.99, 0.22, 'triangle', 0.13), 160);
  }

  playDoor() {
    this.playTone(170, 0.14, 'sawtooth', 0.07, 85);
  }

  playLocked() {
    this.playTone(150, 0.08, 'square', 0.07);
    setTimeout(() => this.playTone(120, 0.1, 'square', 0.07), 90);
  }

  playBeep(ok = true) {
    this.playTone(ok ? 880 : 220, 0.08, 'square', 0.07);
  }

  playAlert() {
    this.playTone(660, 0.14, 'sawtooth', 0.15, 980);
    setTimeout(() => this.playTone(980, 0.22, 'sawtooth', 0.16, 440), 110);
  }

  playDamage() {
    this.playTone(140, 0.35, 'sawtooth', 0.2, 45);
    setTimeout(() => this.playTone(95, 0.3, 'square', 0.16, 35), 80);
  }

  playEndingChime(isTrue = false) {
    if (isTrue) {
      [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => {
        setTimeout(() => this.playTone(f, 0.65, 'triangle', 0.1), i * 180);
      });
    } else {
      [293.66, 261.63, 220.0, 164.81].forEach((f, i) => {
        setTimeout(() => this.playTone(f, 0.55, 'sine', 0.1), i * 220);
      });
    }
  }

  playGateRattle() {
    [0, 160, 320, 520, 700].forEach((delay) => {
      setTimeout(() => {
        this.playTone(95, 0.12, 'sawtooth', 0.14, 55);
        this.playTone(180, 0.08, 'square', 0.08, 110);
      }, delay);
    });
  }

  playInfection() {
    this.playTone(220, 0.4, 'sawtooth', 0.16, 65);
    setTimeout(() => this.playTone(165, 0.45, 'sawtooth', 0.18, 45), 240);
    setTimeout(() => this.playTone(90, 0.6, 'square', 0.15, 32), 520);
  }

  playTalisman() {
    [587.33, 880, 1174.66].forEach((f, i) => {
      setTimeout(() => this.playTone(f, 0.35, 'triangle', 0.14), i * 70);
    });
  }

  startDrone(freq = 55, vol = 0.03) {
    if (this.muted || !this.ctx) return;
    this.stopDrone();
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(freq, this.ctx.currentTime);

    // Lowpass filter for dark muffled school ambiance
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(180, this.ctx.currentTime);

    gain.gain.setValueAtTime(vol * this.volume, this.ctx.currentTime);
    osc.connect(filter);
    filter.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start();

    this.droneOsc = osc;
    this.droneGain = gain;
  }

  stopDrone() {
    if (this.droneOsc) {
      try { this.droneOsc.stop(); } catch {}
      this.droneOsc.disconnect();
      this.droneOsc = null;
    }
    if (this.droneGain) {
      this.droneGain.disconnect();
      this.droneGain = null;
    }
  }

  startBgm(chase = false) {
    this.chaseMode = chase;
    this.stopBgm();
    if (this.muted) return;
    this.init();
    this.stepTick = 0;

    if (chase) {
      this.startDrone(65.41, 0.045);
      const chaseBass = [110, 116.54, 123.47, 110, 146.83, 138.59, 110, 98];
      const chaseHigh = [440, 0, 466.16, 0, 523.25, 0, 415.3, 0];
      this.bgmInterval = setInterval(() => {
        if (this.muted || !this.ctx) return;
        const idx = this.stepTick % chaseBass.length;
        this.playTone(chaseBass[idx], 0.16, 'sawtooth', 0.055, chaseBass[idx] * 0.82);
        if (chaseHigh[idx] > 0) {
          this.playTone(chaseHigh[idx], 0.12, 'square', 0.03);
        }
        if (this.stepTick % 2 === 0) {
          this.playTone(58, 0.12, 'sine', 0.11, 32); // heartbeat
        }
        this.stepTick++;
      }, 210);
    } else {
      // Eerie RPG Maker horror music-box melody in A minor
      this.startDrone(55, 0.025);
      const melody = [
        440.0, 523.25, 659.25, 587.33,
        440.0, 0, 493.88, 523.25,
        392.0, 493.88, 587.33, 523.25,
        349.23, 0, 329.63, 0
      ];
      this.bgmInterval = setInterval(() => {
        if (this.muted || !this.ctx) return;
        const idx = this.stepTick % melody.length;
        const note = melody[idx];
        if (note > 0) {
          this.playTone(note, 0.75, 'sine', 0.038);
          this.playTone(note * 2, 0.35, 'triangle', 0.012);
        }
        if (idx % 4 === 0) {
          this.playTone(110, 1.2, 'triangle', 0.028);
        }
        this.stepTick++;
      }, 520);
    }
  }

  stopBgm() {
    if (this.bgmInterval) {
      clearInterval(this.bgmInterval);
      this.bgmInterval = null;
    }
    this.stopDrone();
  }
}

window.soundEngine = new SoundEngine();
