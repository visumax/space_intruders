export const SHIELD_COLS = 24
export const SHIELD_ROWS = 16
export const CELL_SIZE = 4

export class Shield {
  readonly x: number
  readonly y: number
  private cells: boolean[][]

  constructor(x: number, y: number) {
    this.x = x
    this.y = y
    this.cells = this.buildFull()
  }

  private buildFull(): boolean[][] {
    return Array.from({ length: SHIELD_ROWS }, () =>
      Array(SHIELD_COLS).fill(true)
    )
  }

  isIntact(cx: number, cy: number): boolean {
    if (cx < 0 || cy < 0 || cx >= SHIELD_COLS || cy >= SHIELD_ROWS) return false
    return this.cells[cy][cx]
  }

  damage(cx: number, cy: number): void {
    for (let dy = -1; dy <= 1; dy++) {
      for (let dx = -1; dx <= 1; dx++) {
        const nx = cx + dx
        const ny = cy + dy
        if (nx >= 0 && nx < SHIELD_COLS && ny >= 0 && ny < SHIELD_ROWS) {
          this.cells[ny][nx] = false
        }
      }
    }
  }

  reset(): void {
    this.cells = this.buildFull()
  }

  hitTest(worldX: number, worldY: number): { cx: number; cy: number } | null {
    const cx = Math.floor((worldX - this.x) / CELL_SIZE)
    const cy = Math.floor((worldY - this.y) / CELL_SIZE)
    if (!this.isIntact(cx, cy)) return null
    return { cx, cy }
  }
}
