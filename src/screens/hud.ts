import { DrawContext, SPRITES } from '../renderer/canvas'

export function renderHud(
  dc: DrawContext,
  score: number,
  hiScore: number,
  lives: number,
  wave: number
): void {
  const scoreStr = String(score).padStart(5, '0')
  const hiStr = String(hiScore).padStart(5, '0')

  dc.text('SCORE', 20, 22, '#fff', 12)
  dc.text(scoreStr, 20, 38, '#0f0', 16)

  dc.text('HI-SCORE', 360, 22, '#fff', 12, 'center')
  dc.text(hiStr, 360, 38, '#0f0', 16, 'center' as CanvasTextAlign)

  dc.text(`WAVE ${wave}`, 760, 22, '#0f0', 12, 'right' as CanvasTextAlign)

  for (let i = 0; i < lives; i++) {
    dc.drawPixelSprite(SPRITES.player, 740 - i * 22, 28, '#0f0', 2)
  }

  dc.rect(0, 46, 800, 1, '#0f0')
  dc.rect(0, 585, 800, 1, '#0f0')
}
