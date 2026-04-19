export type SoundName = 'laser' | 'invaderDie' | 'playerDie' | 'shieldHit' | 'ufoFlyby' | 'march1' | 'march2' | 'march3' | 'march4'

export class AudioSystem {
  private ctx: AudioContext | null = null
  private ufoOsc: OscillatorNode | null = null
  private ufoGain: GainNode | null = null

  private getCtx(): AudioContext {
    if (!this.ctx) this.ctx = new AudioContext()
    return this.ctx
  }

  playSound(name: SoundName): void {
    try {
      const ctx = this.getCtx()
      switch (name) {
        case 'laser':      this.playLaser(ctx); break
        case 'invaderDie': this.playInvaderDie(ctx); break
        case 'playerDie':  this.playPlayerDie(ctx); break
        case 'shieldHit':  this.playShieldHit(ctx); break
        case 'march1':     this.playMarch(ctx, 160); break
        case 'march2':     this.playMarch(ctx, 130); break
        case 'march3':     this.playMarch(ctx, 120); break
        case 'march4':     this.playMarch(ctx, 100); break
      }
    } catch { /* silently fail if AudioContext blocked */ }
  }

  startUfo(): void {
    try {
      const ctx = this.getCtx()
      this.ufoOsc = ctx.createOscillator()
      this.ufoGain = ctx.createGain()
      this.ufoOsc.type = 'square'
      this.ufoOsc.frequency.setValueAtTime(880, ctx.currentTime)
      this.ufoGain.gain.setValueAtTime(0.08, ctx.currentTime)
      this.ufoOsc.connect(this.ufoGain)
      this.ufoGain.connect(ctx.destination)
      this.ufoOsc.start()
    } catch { /* silently fail */ }
  }

  stopUfo(): void {
    try {
      this.ufoOsc?.stop()
      this.ufoOsc?.disconnect()
      this.ufoGain?.disconnect()
      this.ufoOsc = null
      this.ufoGain = null
    } catch { /* silently fail */ }
  }

  private playLaser(ctx: AudioContext): void {
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()
    osc.type = 'sawtooth'
    osc.frequency.setValueAtTime(880, ctx.currentTime)
    osc.frequency.exponentialRampToValueAtTime(2200, ctx.currentTime + 0.08)
    gain.gain.setValueAtTime(0.15, ctx.currentTime)
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.1)
    osc.connect(gain); gain.connect(ctx.destination)
    osc.start(); osc.stop(ctx.currentTime + 0.1)
  }

  private playInvaderDie(ctx: AudioContext): void {
    const bufSize = ctx.sampleRate * 0.15
    const buf = ctx.createBuffer(1, bufSize, ctx.sampleRate)
    const data = buf.getChannelData(0)
    for (let i = 0; i < bufSize; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / bufSize)
    const src = ctx.createBufferSource()
    const gain = ctx.createGain()
    src.buffer = buf
    gain.gain.setValueAtTime(0.3, ctx.currentTime)
    src.connect(gain); gain.connect(ctx.destination)
    src.start()
  }

  private playPlayerDie(ctx: AudioContext): void {
    const freqs = [440, 330, 220]
    freqs.forEach((freq, i) => {
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()
      const t = ctx.currentTime + i * 0.15
      osc.type = 'sawtooth'
      osc.frequency.setValueAtTime(freq, t)
      gain.gain.setValueAtTime(0.2, t)
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.12)
      osc.connect(gain); gain.connect(ctx.destination)
      osc.start(t); osc.stop(t + 0.12)
    })
  }

  private playShieldHit(ctx: AudioContext): void {
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()
    osc.type = 'square'
    osc.frequency.setValueAtTime(80, ctx.currentTime)
    gain.gain.setValueAtTime(0.1, ctx.currentTime)
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.06)
    osc.connect(gain); gain.connect(ctx.destination)
    osc.start(); osc.stop(ctx.currentTime + 0.06)
  }

  private playMarch(ctx: AudioContext, freq: number): void {
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()
    osc.type = 'square'
    osc.frequency.setValueAtTime(freq, ctx.currentTime)
    gain.gain.setValueAtTime(0.12, ctx.currentTime)
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.06)
    osc.connect(gain); gain.connect(ctx.destination)
    osc.start(); osc.stop(ctx.currentTime + 0.06)
  }
}
