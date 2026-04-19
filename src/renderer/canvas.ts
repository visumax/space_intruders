export class DrawContext {
  readonly ctx: CanvasRenderingContext2D
  readonly W = 800
  readonly H = 600

  constructor(ctx: CanvasRenderingContext2D) {
    this.ctx = ctx
  }

  clear(): void {
    this.ctx.fillStyle = '#000'
    this.ctx.fillRect(0, 0, this.W, this.H)
  }

  text(str: string, x: number, y: number, color = '#fff', size = 16, align: CanvasTextAlign = 'left'): void {
    this.ctx.fillStyle = color
    this.ctx.font = `${size}px 'Courier New', monospace`
    this.ctx.textAlign = align
    this.ctx.fillText(str, x, y)
    this.ctx.textAlign = 'left'
  }

  rect(x: number, y: number, w: number, h: number, color: string): void {
    this.ctx.fillStyle = color
    this.ctx.fillRect(x, y, w, h)
  }

  drawPixelSprite(sprite: number[][], x: number, y: number, color: string, scale = 3): void {
    this.ctx.fillStyle = color
    for (let row = 0; row < sprite.length; row++) {
      for (let col = 0; col < sprite[row].length; col++) {
        if (sprite[row][col]) {
          this.ctx.fillRect(x + col * scale, y + row * scale, scale, scale)
        }
      }
    }
  }

  blinkingText(str: string, x: number, y: number, tick: number, color = '#fff', size = 16): void {
    if (Math.floor(tick / 30) % 2 === 0) {
      this.text(str, x, y, color, size, 'center')
    }
  }
}

export const SPRITES = {
  squid: [
    [0,0,1,1,0,0,1,1,0,0],
    [0,1,1,1,1,1,1,1,1,0],
    [1,1,0,1,1,1,1,0,1,1],
    [1,1,1,1,1,1,1,1,1,1],
    [0,0,1,0,0,0,0,1,0,0],
    [0,1,0,1,1,1,1,0,1,0],
    [1,0,1,0,0,0,0,1,0,1],
    [0,1,0,0,0,0,0,0,1,0],
  ] as number[][],
  squid2: [
    [0,0,1,1,0,0,1,1,0,0],
    [0,1,1,1,1,1,1,1,1,0],
    [1,1,0,1,1,1,1,0,1,1],
    [1,1,1,1,1,1,1,1,1,1],
    [0,1,0,0,0,0,0,0,1,0],
    [1,0,1,1,1,1,1,1,0,1],
    [0,0,1,0,0,0,0,1,0,0],
    [0,0,0,1,1,1,1,0,0,0],
  ] as number[][],
  crab: [
    [0,0,0,1,0,0,0,0,1,0,0,0],
    [0,0,0,0,1,0,0,1,0,0,0,0],
    [0,0,0,1,1,1,1,1,1,0,0,0],
    [0,0,1,1,0,1,1,0,1,1,0,0],
    [0,1,1,1,1,1,1,1,1,1,1,0],
    [0,1,0,1,1,1,1,1,1,0,1,0],
    [0,1,0,1,0,0,0,0,1,0,1,0],
    [0,0,0,0,1,1,1,1,0,0,0,0],
  ] as number[][],
  crab2: [
    [0,0,0,1,0,0,0,0,1,0,0,0],
    [1,0,0,0,1,0,0,1,0,0,0,1],
    [1,0,0,1,1,1,1,1,1,0,0,1],
    [1,1,1,1,0,1,1,0,1,1,1,1],
    [1,1,1,1,1,1,1,1,1,1,1,1],
    [0,1,1,1,1,1,1,1,1,1,1,0],
    [0,0,1,0,0,0,0,0,0,1,0,0],
    [0,1,0,0,0,0,0,0,0,0,1,0],
  ] as number[][],
  octopus: [
    [0,0,0,0,1,1,1,1,0,0,0,0],
    [0,0,1,1,1,1,1,1,1,1,0,0],
    [0,1,1,0,1,1,1,1,0,1,1,0],
    [0,1,1,1,1,1,1,1,1,1,1,0],
    [0,0,0,1,1,0,0,1,1,0,0,0],
    [0,0,1,1,1,1,1,1,1,1,0,0],
    [0,1,1,0,0,0,0,0,0,1,1,0],
    [0,0,1,0,0,0,0,0,0,1,0,0],
  ] as number[][],
  octopus2: [
    [0,0,0,0,1,1,1,1,0,0,0,0],
    [0,0,1,1,1,1,1,1,1,1,0,0],
    [0,1,1,0,1,1,1,1,0,1,1,0],
    [0,1,1,1,1,1,1,1,1,1,1,0],
    [0,0,1,0,0,1,1,0,0,1,0,0],
    [0,1,0,1,0,0,0,0,1,0,1,0],
    [1,0,0,0,1,0,0,1,0,0,0,1],
    [0,0,0,0,0,0,0,0,0,0,0,0],
  ] as number[][],
  player: [
    [0,0,0,0,0,1,0,0,0,0,0],
    [0,0,0,0,1,1,1,0,0,0,0],
    [0,0,0,0,1,1,1,0,0,0,0],
    [0,1,1,1,1,1,1,1,1,1,0],
    [1,1,1,1,1,1,1,1,1,1,1],
    [1,1,1,1,1,1,1,1,1,1,1],
  ] as number[][],
  ufo: [
    [0,0,0,0,1,1,1,1,1,0,0,0,0],
    [0,0,1,1,1,1,1,1,1,1,1,0,0],
    [0,1,1,0,1,0,1,0,1,0,1,1,0],
    [1,1,1,1,1,1,1,1,1,1,1,1,1],
    [0,0,1,0,0,1,0,1,0,0,1,0,0],
  ] as number[][],
  explosion: [
    [1,0,1,0,1,0,1,0,1],
    [0,1,0,1,0,1,0,1,0],
    [1,0,0,0,1,0,0,0,1],
    [0,1,0,1,0,1,0,1,0],
    [1,0,1,0,1,0,1,0,1],
  ] as number[][],
}
