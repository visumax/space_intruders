export class Game {
  private canvas: HTMLCanvasElement
  private ctx: CanvasRenderingContext2D

  constructor(canvas: HTMLCanvasElement) {
    this.canvas = canvas
    this.ctx = canvas.getContext('2d')!
  }

  start(): void {
    this.ctx.fillStyle = '#000'
    this.ctx.fillRect(0, 0, 800, 600)
    this.ctx.fillStyle = '#0f0'
    this.ctx.font = '24px monospace'
    this.ctx.fillText('SPACE INTRUDERS', 280, 300)
  }
}
