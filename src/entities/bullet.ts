import { type Rect } from '../systems/collision'

export type BombShape = 'plunger' | 'squiggly' | 'rolling'

export class Bullet {
  x: number
  y: number
  active: boolean
  readonly W = 3
  readonly H = 12

  constructor() {
    this.x = 0; this.y = 0; this.active = false
  }

  fire(x: number, y: number): void {
    this.x = x; this.y = y; this.active = true
  }

  update(): void {
    if (!this.active) return
    this.y -= 10
    if (this.y + this.H < 0) this.active = false
  }

  get rect(): Rect {
    return { x: this.x - this.W / 2, y: this.y, w: this.W, h: this.H }
  }
}

export class Bomb {
  x: number
  y: number
  active: boolean
  shape: BombShape
  readonly W = 3
  readonly H = 12
  private tick = 0

  constructor(shape: BombShape = 'plunger') {
    this.x = 0; this.y = 0; this.active = false; this.shape = shape
  }

  fire(x: number, y: number): void {
    this.x = x; this.y = y; this.active = true; this.tick = 0
  }

  update(): void {
    if (!this.active) return
    this.y += 3
    this.tick++
    if (this.y > 620) this.active = false
  }

  get rect(): Rect {
    return { x: this.x - this.W / 2, y: this.y, w: this.W, h: this.H }
  }
}
