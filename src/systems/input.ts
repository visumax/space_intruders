export interface InputState {
  left: boolean
  right: boolean
  fire: boolean
  confirm: boolean
}

export class InputSystem {
  readonly state: InputState = { left: false, right: false, fire: false, confirm: false }

  constructor() {
    window.addEventListener('keydown', this.onKeyDown)
    window.addEventListener('keyup', this.onKeyUp)
  }

  private onKeyDown = (e: KeyboardEvent): void => {
    switch (e.code) {
      case 'ArrowLeft':  this.state.left = true; break
      case 'ArrowRight': this.state.right = true; break
      case 'Space':      this.state.fire = true; this.state.confirm = true; e.preventDefault(); break
      case 'Enter':      this.state.confirm = true; break
    }
  }

  private onKeyUp = (e: KeyboardEvent): void => {
    switch (e.code) {
      case 'ArrowLeft':  this.state.left = false; break
      case 'ArrowRight': this.state.right = false; break
      case 'Space':      this.state.fire = false; this.state.confirm = false; break
      case 'Enter':      this.state.confirm = false; break
    }
  }

  bindTouchControls(container: HTMLElement): void {
    const btn = (label: string, key: keyof InputState, extraClass: string) => {
      const el = document.createElement('button')
      el.textContent = label
      el.className = `touch-btn ${extraClass} select-none text-green-400 border border-green-600 bg-black bg-opacity-60 rounded text-2xl font-mono px-6 py-4 active:bg-green-900`
      el.addEventListener('touchstart', (e) => { e.preventDefault(); this.state[key] = true }, { passive: false })
      el.addEventListener('touchend', (e) => { e.preventDefault(); this.state[key] = false }, { passive: false })
      el.addEventListener('touchcancel', (e) => { e.preventDefault(); this.state[key] = false }, { passive: false })
      return el
    }

    container.className = 'flex justify-between items-end w-full px-4 pb-4 gap-4'
    container.appendChild(btn('◄', 'left', 'flex-1'))
    container.appendChild(btn('🔥', 'fire', 'flex-1 text-center'))
    container.appendChild(btn('►', 'right', 'flex-1 text-right'))
  }

  consumeConfirm(): boolean {
    if (this.state.confirm) { this.state.confirm = false; return true }
    return false
  }

  consumeFire(): boolean {
    if (this.state.fire) { this.state.fire = false; return true }
    return false
  }

  destroy(): void {
    window.removeEventListener('keydown', this.onKeyDown)
    window.removeEventListener('keyup', this.onKeyUp)
  }
}
