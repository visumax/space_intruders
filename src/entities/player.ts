import { type Rect } from '../systems/collision'
import { Bullet } from './bullet'

const PLAYER_W = 33
const PLAYER_H = 18
const PLAYER_SPEED = 4
const INVULN_TICKS = 120

export class Player {
  x: number
  y: number
  lives: number
  readonly bullet: Bullet
  private invulnTick = 0
  exploding = false
  private explodeTick = 0

  constructor() {
    this.x = 400; this.y = 550; this.lives = 3
    this.bullet = new Bullet()
  }

  get rect(): Rect {
    return { x: this.x - PLAYER_W / 2, y: this.y - PLAYER_H, w: PLAYER_W, h: PLAYER_H }
  }

  get isInvulnerable(): boolean {
    return this.invulnTick > 0
  }

  get isVisible(): boolean {
    if (this.exploding) return true
    return this.invulnTick === 0 || Math.floor(this.invulnTick / 8) % 2 === 0
  }

  moveLeft(): void {
    this.x = Math.max(PLAYER_W / 2, this.x - PLAYER_SPEED)
  }

  moveRight(): void {
    this.x = Math.min(800 - PLAYER_W / 2, this.x + PLAYER_SPEED)
  }

  tryFire(): boolean {
    if (this.bullet.active || this.exploding) return false
    this.bullet.fire(this.x, this.y - PLAYER_H)
    return true
  }

  die(): void {
    this.lives--
    this.exploding = true
    this.explodeTick = 0
    this.bullet.active = false
  }

  update(): void {
    if (this.exploding) {
      this.explodeTick++
      if (this.explodeTick > 60) {
        this.exploding = false
        this.invulnTick = INVULN_TICKS
        this.x = 400
      }
      return
    }
    if (this.invulnTick > 0) this.invulnTick--
    this.bullet.update()
  }

  reset(): void {
    this.x = 400; this.y = 550; this.lives = 3
    this.bullet.active = false
    this.invulnTick = 0; this.exploding = false
  }
}
