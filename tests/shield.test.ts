import { describe, it, expect } from 'vitest'
import { Shield } from '../src/entities/shield'

describe('Shield', () => {
  it('initializes with all cells intact', () => {
    const s = new Shield(100, 500)
    expect(s.isIntact(0, 0)).toBe(true)
    expect(s.isIntact(23, 15)).toBe(true)
  })

  it('damage() sets cells in a 3x3 cluster to false', () => {
    const s = new Shield(100, 500)
    s.damage(12, 8)
    expect(s.isIntact(12, 8)).toBe(false)
    expect(s.isIntact(11, 7)).toBe(false)
    expect(s.isIntact(13, 9)).toBe(false)
  })

  it('damage() clamps to grid bounds', () => {
    const s = new Shield(100, 500)
    expect(() => s.damage(0, 0)).not.toThrow()
    expect(() => s.damage(23, 15)).not.toThrow()
  })

  it('reset() restores all cells to intact', () => {
    const s = new Shield(100, 500)
    s.damage(12, 8)
    s.reset()
    expect(s.isIntact(12, 8)).toBe(true)
    expect(s.isIntact(11, 7)).toBe(true)
  })

  it('hitTest() returns cell coords when a point lands on an intact cell', () => {
    const s = new Shield(100, 500)
    const hit = s.hitTest(100, 500)
    expect(hit).not.toBeNull()
    expect(hit!.cx).toBe(0)
    expect(hit!.cy).toBe(0)
  })

  it('hitTest() returns null when cell is already damaged', () => {
    const s = new Shield(100, 500)
    s.damage(0, 0)
    const hit = s.hitTest(100, 500)
    expect(hit).toBeNull()
  })
})
