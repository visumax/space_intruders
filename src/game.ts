import { DrawContext, SPRITES } from './renderer/canvas'
import { InputSystem } from './systems/input'
import { AudioSystem } from './systems/audio'
import { InvaderGrid } from './entities/invader'
import { Player } from './entities/player'
import { Shield, CELL_SIZE, SHIELD_COLS, SHIELD_ROWS } from './entities/shield'
import { UFO } from './entities/ufo'
import { aabbIntersects, type Rect } from './systems/collision'
import { addScore, getScores } from './systems/leaderboard'
import { renderHud } from './screens/hud'
import { renderTitleScreen } from './screens/start'
import { GameOverScreen } from './screens/gameover'

type Screen = 'TITLE' | 'PLAYING' | 'GAME_OVER'

const SHIELD_POSITIONS = [130, 280, 430, 580] as const
const SHIELD_Y = 420

export class Game {
  private dc: DrawContext
  private input: InputSystem
  private audio: AudioSystem
  private player: Player
  private grid: InvaderGrid
  private shields: Shield[]
  private ufo: UFO
  private gameOver: GameOverScreen
  private screen: Screen = 'TITLE'
  private score = 0
  private hiScore = 0
  private wave = 1
  private tick = 0
  private lastLeft = false
  private lastRight = false
  private lastFire = false

  constructor(canvas: HTMLCanvasElement) {
    this.dc = new DrawContext(canvas.getContext('2d')!)
    this.input = new InputSystem()
    this.audio = new AudioSystem()
    this.player = new Player()
    this.grid = new InvaderGrid(1)
    this.shields = SHIELD_POSITIONS.map(x => new Shield(x, SHIELD_Y))
    this.ufo = new UFO()
    this.gameOver = new GameOverScreen()

    this.grid.onMarch(idx => {
      const sounds = ['march1', 'march2', 'march3', 'march4'] as const
      this.audio.playSound(sounds[idx])
    })

    const touchContainer = document.getElementById('touch-controls')
    if (touchContainer) this.input.bindTouchControls(touchContainer)

    this.hiScore = getScores()[0]?.score ?? 0
  }

  start(): void {
    const loop = () => { this.update(); this.render(); requestAnimationFrame(loop) }
    requestAnimationFrame(loop)
  }

  private update(): void {
    this.tick++
    const { state } = this.input
    const firePulse = state.fire && !this.lastFire
    const leftPulse = state.left && !this.lastLeft
    const rightPulse = state.right && !this.lastRight
    this.lastFire = state.fire
    this.lastLeft = state.left
    this.lastRight = state.right

    if (this.screen === 'TITLE') {
      if (firePulse || this.input.consumeConfirm()) this.startGame()
      return
    }

    if (this.screen === 'GAME_OVER') {
      this.gameOver.update()
      if (this.gameOver.initialsEntry) {
        this.gameOver.handleInput(leftPulse, rightPulse, firePulse)
        if (!this.gameOver.initialsEntry) {
          addScore({ ...this.gameOver.result, date: new Date().toISOString().slice(0, 10) })
          this.hiScore = Math.max(this.hiScore, this.gameOver.result.score)
        }
      } else {
        this.gameOver.handleInput(false, false, firePulse || this.input.consumeConfirm())
        if (this.gameOver.done) this.screen = 'TITLE'
      }
      return
    }

    if (state.left)  this.player.moveLeft()
    if (state.right) this.player.moveRight()
    if (firePulse)   { if (this.player.tryFire()) this.audio.playSound('laser') }

    this.player.update()
    this.grid.update()
    this.ufo.update(
      () => this.audio.startUfo(),
      () => this.audio.stopUfo()
    )

    this.checkCollisions()

    if (this.grid.allDead) this.nextWave()
    if (this.grid.lowestY() >= this.player.y - 10) this.triggerGameOver()
  }

  private checkCollisions(): void {
    const bullet = this.player.bullet

    if (bullet.active) {
      for (const row of this.grid.cells) {
        for (const cell of row) {
          if (!cell.alive) continue
          if (aabbIntersects(bullet.rect, this.grid.getRect(cell))) {
            bullet.active = false
            this.score += this.grid.kill(cell.row, cell.col)
            this.hiScore = Math.max(this.hiScore, this.score)
            this.audio.playSound('invaderDie')
          }
        }
      }

      if (this.ufo.active && aabbIntersects(bullet.rect, this.ufo.rect)) {
        bullet.active = false
        const pts = this.ufo.kill()
        this.score += pts
        this.hiScore = Math.max(this.hiScore, this.score)
        this.audio.stopUfo()
        this.audio.playSound('invaderDie')
      }

      for (const shield of this.shields) {
        const shieldRect: Rect = { x: shield.x, y: shield.y, w: SHIELD_COLS * CELL_SIZE, h: SHIELD_ROWS * CELL_SIZE }
        if (aabbIntersects(bullet.rect, shieldRect)) {
          const hit = shield.hitTest(bullet.rect.x + bullet.rect.w / 2, bullet.rect.y + bullet.rect.h / 2)
          if (hit) {
            bullet.active = false
            shield.damage(hit.cx, hit.cy)
            this.audio.playSound('shieldHit')
          }
        }
      }
    }

    for (const bomb of this.grid.bombs) {
      if (!bomb.active) continue
      if (!this.player.isInvulnerable && !this.player.exploding && aabbIntersects(bomb.rect, this.player.rect)) {
        bomb.active = false
        this.audio.playSound('playerDie')
        this.player.die()
        if (this.player.lives <= 0) this.triggerGameOver()
      }

      for (const shield of this.shields) {
        const shieldRect: Rect = { x: shield.x, y: shield.y, w: SHIELD_COLS * CELL_SIZE, h: SHIELD_ROWS * CELL_SIZE }
        if (aabbIntersects(bomb.rect, shieldRect)) {
          const hit = shield.hitTest(bomb.rect.x + bomb.rect.w / 2, bomb.rect.y + bomb.rect.h)
          if (hit) {
            bomb.active = false
            shield.damage(hit.cx, hit.cy)
            this.audio.playSound('shieldHit')
          }
        }
      }
    }
  }

  private nextWave(): void {
    this.wave++
    this.grid.reset(this.wave)
    this.shields.forEach(s => s.reset())
    this.player.bullet.active = false
    this.ufo.active = false
    this.audio.stopUfo()
  }

  private triggerGameOver(): void {
    this.screen = 'GAME_OVER'
    this.audio.stopUfo()
    const scores = getScores()
    const qualifies = scores.length < 10 || this.score > (scores[scores.length - 1]?.score ?? 0)
    this.gameOver.begin(this.score, this.wave, qualifies)
  }

  private startGame(): void {
    this.score = 0
    this.wave = 1
    this.player.reset()
    this.grid.reset(1)
    this.shields.forEach(s => s.reset())
    this.ufo.active = false
    this.tick = 0
    this.screen = 'PLAYING'
  }

  private render(): void {
    if (this.screen === 'TITLE') {
      renderTitleScreen(this.dc, this.tick, this.hiScore)
      return
    }

    if (this.screen === 'GAME_OVER') {
      this.gameOver.render(this.dc)
      return
    }

    this.dc.clear()
    renderHud(this.dc, this.score, this.hiScore, this.player.lives, this.wave)

    for (const shield of this.shields) {
      for (let cy = 0; cy < SHIELD_ROWS; cy++) {
        for (let cx = 0; cx < SHIELD_COLS; cx++) {
          if (shield.isIntact(cx, cy)) {
            this.dc.rect(shield.x + cx * CELL_SIZE, shield.y + cy * CELL_SIZE, CELL_SIZE, CELL_SIZE, '#0f0')
          }
        }
      }
    }

    for (const row of this.grid.cells) {
      for (const cell of row) {
        if (!cell.alive) continue
        const frame = this.grid.frame
        let sprite
        if (cell.row === 0) sprite = frame ? SPRITES.squid2 : SPRITES.squid
        else if (cell.row <= 2) sprite = frame ? SPRITES.crab2 : SPRITES.crab
        else sprite = frame ? SPRITES.octopus2 : SPRITES.octopus
        const colors = ['#fff', '#0ff', '#0ff', '#0f0', '#0f0']
        this.dc.drawPixelSprite(sprite, cell.x, cell.y, colors[cell.row], 2)
      }
    }

    if (this.ufo.active) {
      this.dc.drawPixelSprite(SPRITES.ufo, this.ufo.x, this.ufo.rect.y, '#f00', 2)
    }

    if (this.player.isVisible) {
      if (this.player.exploding) {
        this.dc.drawPixelSprite(SPRITES.explosion, this.player.x - 13, this.player.y - 18, '#f80', 3)
      } else {
        this.dc.drawPixelSprite(SPRITES.player, this.player.x - 16, this.player.y - SPRITES.player.length * 3, '#0f0', 3)
      }
    }

    if (this.player.bullet.active) {
      this.dc.rect(this.player.bullet.rect.x, this.player.bullet.rect.y, 3, 12, '#fff')
    }

    for (const bomb of this.grid.bombs) {
      if (bomb.active) {
        this.dc.rect(bomb.rect.x, bomb.rect.y, 3, 12, '#f0f')
      }
    }
  }
}
