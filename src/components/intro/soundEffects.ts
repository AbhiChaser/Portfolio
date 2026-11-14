/**
 * Synthesized Web Audio API sound generator for cinematic intro
 * Fully self-contained, zero external asset dependencies, silent by default.
 */

class IntroSoundSystem {
  private ctx: AudioContext | null = null;
  private isMuted: boolean = true;
  private droneOsc: OscillatorNode | null = null;
  private droneGain: GainNode | null = null;

  public init() {
    if (typeof window === "undefined") return;
    if (!this.ctx) {
      const AudioContextClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioContextClass) {
        this.ctx = new AudioContextClass();
      }
    }
  }

  public toggleMute(): boolean {
    this.init();
    if (this.ctx && this.ctx.state === "suspended") {
      this.ctx.resume();
    }
    this.isMuted = !this.isMuted;
    if (this.isMuted) {
      this.stopDrone();
    } else {
      this.playEmergenceDrone();
    }
    return !this.isMuted;
  }

  public getMuted(): boolean {
    return this.isMuted;
  }

  public playEmergenceDrone() {
    if (this.isMuted || !this.ctx) return;
    try {
      this.stopDrone();
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      const filter = this.ctx.createBiquadFilter();

      filter.type = "lowpass";
      filter.frequency.setValueAtTime(140, this.ctx.currentTime);

      osc.type = "sawtooth";
      osc.frequency.setValueAtTime(45, this.ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(55, this.ctx.currentTime + 3);

      gain.gain.setValueAtTime(0.001, this.ctx.currentTime);
      gain.gain.linearRampToValueAtTime(0.12, this.ctx.currentTime + 2.5);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start();
      this.droneOsc = osc;
      this.droneGain = gain;
    } catch {
      // Audio safety fallback
    }
  }

  public playRoarShimmer() {
    if (this.isMuted || !this.ctx) return;
    try {
      const now = this.ctx.currentTime;
      // High frequency iridescent chime
      [523.25, 659.25, 783.99, 1046.5].forEach((freq, idx) => {
        if (!this.ctx) return;
        const chime = this.ctx.createOscillator();
        const chimeGain = this.ctx.createGain();

        chime.type = "sine";
        chime.frequency.setValueAtTime(freq, now + idx * 0.08);

        chimeGain.gain.setValueAtTime(0.001, now);
        chimeGain.gain.linearRampToValueAtTime(0.04, now + idx * 0.08 + 0.1);
        chimeGain.gain.exponentialRampToValueAtTime(0.0001, now + 2.5);

        chime.connect(chimeGain);
        chimeGain.connect(this.ctx.destination);

        chime.start(now + idx * 0.08);
        chime.stop(now + 2.8);
      });
    } catch {
      // Audio safety fallback
    }
  }

  public stopDrone() {
    if (this.droneGain && this.ctx) {
      try {
        this.droneGain.gain.linearRampToValueAtTime(0.001, this.ctx.currentTime + 0.5);
        setTimeout(() => {
          this.droneOsc?.stop();
          this.droneOsc?.disconnect();
          this.droneOsc = null;
          this.droneGain = null;
        }, 600);
      } catch {
        this.droneOsc = null;
        this.droneGain = null;
      }
    }
  }
}

export const soundSystem = new IntroSoundSystem();
