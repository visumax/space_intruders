import { type Rect } from '../systems/collision'

const POINTS = [50, 100, 150, 200, 300]
const UFO_W = 39
const UFO_Y = 48
const UFO_SPEED = 2

export class UFO {
  x = -UFO_W
  active = false
  points = 0
  private spawnTimer: number
  private direction = 1

  constructor() {
    this.spawnTimer = this.nextSpawnTick()
  }

  private nextSpawnTick(): number {
    return 1800 + Math.floor(Math.random() * 1800)
  }

  get rect(): Rect {
    return { x: this.x, y: UFO_Y, w: UFO_W, h: 15 }
  }

  update(onSpawn: () => void, onExit: () => void): void {
    if (!this.active) {
      this.spawnTimer--
      if (this.spawnTimer <= 0) {
        this.spawn(onSpawn)
      }
      return
    }
    this.x += UFO_SPEED * this.direction
    if (this.x > 820 || this.x < -UFO_W - 10) {
      this.active = false
      this.spawnTimer = this.nextSpawnTick()
      onExit()
    }
  }

  private spawn(onSpawn: () => void): void {
    this.direction = Math.random() > 0.5 ? 1 : -1
    this.x = this.direction > 0 ? -UFO_W : 820
    this.points = POINTS[Math.floor(Math.random() * POINTS.length)]
    this.active = true
    onSpawn()
  }

  kill(): number {
    const pts = this.points
    this.active = false
    this.spawnTimer = this.nextSpawnTick()
    return pts
  }
}
