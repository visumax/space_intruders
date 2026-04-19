import { DrawContext, SPRITES } from '../renderer/canvas'

export function renderTitleScreen(dc: DrawContext, tick: number, hiScore: number): void {
  dc.clear()

  dc.text('SPACE INTRUDERS', 400, 120, '#0f0', 36, 'center')
  dc.rect(80, 130, 640, 2, '#0f0')

  dc.text('HI-SCORE', 400, 175, '#fff', 14, 'center')
  dc.text(String(hiScore).padStart(5, '0'), 400, 198, '#0f0', 20, 'center')

  dc.text('SCORE TABLE', 400, 245, '#fff', 14, 'center')

  const rows = [
    { sprite: SPRITES.squid, label: '= 30 PTS', color: '#fff' },
    { sprite: SPRITES.crab, label: '= 20 PTS', color: '#0ff' },
    { sprite: SPRITES.octopus, label: '= 10 PTS', color: '#0f0' },
  ]
  rows.forEach(({ sprite, label, color }, i) => {
    dc.drawPixelSprite(sprite, 300, 268 + i * 44, color, 2)
    dc.text(label, 340, 284 + i * 44, color, 14)
  })

  dc.drawPixelSprite(SPRITES.ufo, 295, 400, '#f00', 2)
  dc.text('= ??? PTS', 340, 416, '#f00', 14)

  dc.blinkingText('PRESS SPACE TO START', 400, 490, tick, '#0f0', 16)
  dc.blinkingText('TOUCH FIRE BUTTON ON MOBILE', 400, 515, tick + 15, '#555', 12)

  dc.text('© 2026 SPACE INTRUDERS', 400, 570, '#333', 11, 'center')
}
