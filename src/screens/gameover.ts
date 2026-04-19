import { DrawContext } from '../renderer/canvas'
import { getScores, type ScoreEntry } from '../systems/leaderboard'

const CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789 '

export class GameOverScreen {
  private initialsEntry = false
  private initials = ['A', 'A', 'A']
  private cursor = 0
  private scores: ScoreEntry[] = []
  private tick = 0
  qualified = false
  done = false
  readonly result: { initials: string; score: number; wave: number } = { initials: '', score: 0, wave: 0 }

  begin(score: number, wave: number, qualifies: boolean): void {
    this.result.score = score
    this.result.wave = wave
    this.qualified = qualifies
    this.initialsEntry = qualifies
    this.initials = ['A', 'A', 'A']
    this.cursor = 0
    this.scores = getScores()
    this.tick = 0
    this.done = false
  }

  handleInput(left: boolean, right: boolean, fire: boolean): void {
    if (!this.initialsEntry) { if (fire) this.done = true; return }
    if (fire) {
      this.cursor++
      if (this.cursor >= 3) {
        this.result.initials = this.initials.join('')
        this.initialsEntry = false
      }
      return
    }
    if (left) this.cycleChar(-1)
    if (right) this.cycleChar(1)
  }

  private cycleChar(dir: number): void {
    const idx = CHARS.indexOf(this.initials[this.cursor])
    this.initials[this.cursor] = CHARS[(idx + dir + CHARS.length) % CHARS.length]
  }

  update(): void { this.tick++ }

  render(dc: DrawContext): void {
    dc.clear()

    if (this.initialsEntry) {
      dc.text('GAME OVER', 400, 100, '#f00', 40, 'center')
      dc.text(`SCORE: ${String(this.result.score).padStart(5, '0')}`, 400, 160, '#0f0', 20, 'center')
      dc.text('YOU MADE THE LEADERBOARD!', 400, 205, '#ff0', 16, 'center')
      dc.text('ENTER YOUR INITIALS', 400, 240, '#fff', 16, 'center')

      this.initials.forEach((ch, i) => {
        const x = 340 + i * 42
        const active = i === this.cursor
        dc.rect(x - 2, 268, 36, 42, active ? '#0f0' : '#111')
        dc.text(ch, x + 14, 300, active ? '#000' : '#0f0', 24, 'center')
      })

      dc.text('← → CHANGE    FIRE SELECT', 400, 340, '#555', 12, 'center')
      return
    }

    dc.text('GAME OVER', 400, 60, '#f00', 32, 'center')
    dc.text('LEADERBOARD', 400, 105, '#0f0', 20, 'center')
    dc.rect(100, 115, 600, 1, '#0f0')

    dc.text('RANK  SCORE   WAVE  INITIALS  DATE', 400, 136, '#555', 11, 'center')

    this.scores.forEach((s, i) => {
      const y = 158 + i * 30
      const color = i === 0 ? '#ff0' : i < 3 ? '#0ff' : '#0f0'
      const rank = `${i + 1}`.padStart(2)
      const score = String(s.score).padStart(6)
      dc.text(`${rank}    ${score}    ${s.wave}      ${s.initials}    ${s.date}`, 400, y, color, 13, 'center')
    })

    if (this.scores.length === 0) {
      dc.text('NO SCORES YET', 400, 280, '#555', 16, 'center')
    }

    dc.blinkingText('PRESS SPACE TO PLAY AGAIN', 400, 560, this.tick, '#0f0', 16)
  }
}
