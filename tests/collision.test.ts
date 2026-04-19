import { describe, it, expect } from 'vitest'
import { aabbIntersects, type Rect } from '../src/systems/collision'

describe('aabbIntersects', () => {
  it('returns true for overlapping rectangles', () => {
    const a: Rect = { x: 0, y: 0, w: 10, h: 10 }
    const b: Rect = { x: 5, y: 5, w: 10, h: 10 }
    expect(aabbIntersects(a, b)).toBe(true)
  })

  it('returns false for non-overlapping rectangles', () => {
    const a: Rect = { x: 0, y: 0, w: 10, h: 10 }
    const b: Rect = { x: 20, y: 20, w: 10, h: 10 }
    expect(aabbIntersects(a, b)).toBe(false)
  })

  it('returns false for adjacent (touching) rectangles', () => {
    const a: Rect = { x: 0, y: 0, w: 10, h: 10 }
    const b: Rect = { x: 10, y: 0, w: 10, h: 10 }
    expect(aabbIntersects(a, b)).toBe(false)
  })

  it('returns true when one rect is inside another', () => {
    const a: Rect = { x: 0, y: 0, w: 100, h: 100 }
    const b: Rect = { x: 25, y: 25, w: 10, h: 10 }
    expect(aabbIntersects(a, b)).toBe(true)
  })
})
