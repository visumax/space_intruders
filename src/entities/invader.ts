import { type Rect } from '../systems/collision'
import { Bomb, type BombShape } from './bullet'

const COLS = 11
const ROWS = 5
const H_SPACING = 55
const V_SPACING = 40
const GRID_TOP = 80
const GRID_LEFT = 60
const DROP_AMOUNT = 20
const MAX_BOMBS = 3

export interface InvaderCell {
  alive: boolean
  row: number
  col: number
  x: number
  y: number
  points: number
}

const ROW_POINTS = [30, 20, 20, 10, 10]
const BOMB_SHAPES: BombShape[] = ['plunger', 'squiggly', 'rolling']

export class InvaderGrid {
  cells: InvaderCell[][]
  bombs: Bomb[]
  frame = 0
  private dx = 1
  private moveTimer = 0
  private stepIndex = 0
  private marchIndex = 0
  private marchCallback: ((idx: number) => void) | null = null
  private bombTimer = 0
  private baseSpeed: number
  wave: number

  constructor(wave = 1) {
    this.wave = wave
    this.baseSpeed = Math.min(30, Math.round(50 * Math.pow(0.9, wave - 1)))
    this.cells = this.buildGrid()
    this.bombs = Array.from({ length: MAX_BOMBS }, (_, i) => new Bomb(BOMB_SHAPES[i % 3]))
  }

  private buildGrid(): InvaderCell[][] {
    return Array.from({ length: ROWS }, (_, row) =>
      Array.from({ length: COLS }, (_, col) => ({
        alive: true,
        row, col,
        x: GRID_LEFT + col * H_SPACING,
        y: GRID_TOP + row * V_SPACING,
        points: ROW_POINTS[row]
      }))
    )
  }

  get aliveCount(): number {
    return this.cells.flat().filter(c => c.alive).length
  }

  get allDead(): boolean {
    return this.aliveCount === 0
  }

  onMarch(cb: (idx: number) => void): void {
    this.marchCallback = cb
  }

  private get speed(): number {
    const remaining = this.aliveCount
    const total = ROWS * COLS
    return Math.max(2, Math.round(this.baseSpeed * remaining / total))
  }

  private rightmostX(): number {
    let max = 0
    this.cells.flat().filter(c => c.alive).forEach(c => { if (c.x > max) max = c.x })
    return max
  }

  private leftmostX(): number {
    let min = 9999
    this.cells.flat().filter(c => c.alive).forEach(c => { if (c.x < min) min = c.x })
    return min
  }

  lowestY(): number {
    let max = 0
    this.cells.flat().filter(c => c.alive).forEach(c => { if (c.y > max) max = c.y })
    return max
  }

  update(): void {
    this.bombs.forEach(b => b.update())

    this.moveTimer++
    if (this.moveTimer < this.speed) return
    this.moveTimer = 0

    const marchSounds: Array<0|1|2|3> = [0, 1, 2, 3]
    this.marchCallback?.(marchSounds[this.marchIndex % 4])
    this.marchIndex++

    const alive = this.cells.flat().filter(c => c.alive)
    const rightX = this.rightmostX()
    const leftX = this.leftmostX()

    let shouldDrop = false
    if (this.dx > 0 && rightX >= 800 - 30) shouldDrop = true
    if (this.dx < 0 && leftX <= 30) shouldDrop = true

    if (shouldDrop) {
      alive.forEach(c => { c.y += DROP_AMOUNT })
      this.dx = -this.dx
    } else {
      alive.forEach(c => { c.x += this.dx * 10 })
    }

    this.stepIndex++
    this.frame = this.stepIndex % 2

    this.bombTimer++
    if (this.bombTimer >= 20) {
      this.bombTimer = 0
      this.tryFireBomb()
    }
  }

  private tryFireBomb(): void {
    const freeBomb = this.bombs.find(b => !b.active)
    if (!freeBomb) return
    const alive = this.cells.flat().filter(c => c.alive)
    if (alive.length === 0) return
    const bottom: InvaderCell[] = []
    for (let col = 0; col < COLS; col++) {
      const colCells = alive.filter(c => c.col === col)
      if (colCells.length > 0) {
        bottom.push(colCells.reduce((a, b) => a.row > b.row ? a : b))
      }
    }
    if (bottom.length === 0) return
    const target = bottom[Math.floor(Math.random() * bottom.length)]
    freeBomb.fire(target.x + 16, target.y + 16)
  }

  kill(row: number, col: number): number {
    const cell = this.cells[row][col]
    cell.alive = false
    return cell.points
  }

  getRect(cell: InvaderCell): Rect {
    return { x: cell.x, y: cell.y, w: 32, h: 24 }
  }

  reset(wave: number): void {
    this.wave = wave
    this.baseSpeed = Math.min(30, Math.round(50 * Math.pow(0.9, wave - 1)))
    this.cells = this.buildGrid()
    this.dx = 1
    this.moveTimer = 0
    this.stepIndex = 0
    this.marchIndex = 0
    this.bombTimer = 0
    this.bombs.forEach(b => { b.active = false })
    this.frame = 0
  }
}
