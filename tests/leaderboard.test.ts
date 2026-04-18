import { describe, it, expect, beforeEach, vi } from 'vitest'
import { getScores, addScore, clearScores, type ScoreEntry } from '../src/systems/leaderboard'

const mockStorage: Record<string, string> = {}

beforeEach(() => {
  Object.keys(mockStorage).forEach(k => delete mockStorage[k])
  vi.stubGlobal('localStorage', {
    getItem: (k: string) => mockStorage[k] ?? null,
    setItem: (k: string, v: string) => { mockStorage[k] = v },
    removeItem: (k: string) => { delete mockStorage[k] }
  })
})

describe('getScores', () => {
  it('returns empty array when no scores stored', () => {
    expect(getScores()).toEqual([])
  })

  it('returns stored scores sorted by score descending', () => {
    const entries: ScoreEntry[] = [
      { initials: 'AAA', score: 100, wave: 1, date: '2026-04-18' },
      { initials: 'BBB', score: 500, wave: 3, date: '2026-04-18' }
    ]
    mockStorage['space_intruders_scores'] = JSON.stringify(entries)
    const result = getScores()
    expect(result[0].score).toBe(500)
    expect(result[1].score).toBe(100)
  })
})

describe('addScore', () => {
  it('returns true and saves when leaderboard has fewer than 10 entries', () => {
    const made = addScore({ initials: 'AAA', score: 200, wave: 2, date: '2026-04-18' })
    expect(made).toBe(true)
    expect(getScores()).toHaveLength(1)
  })

  it('returns false when score is lower than all 10 existing entries', () => {
    for (let i = 0; i < 10; i++) {
      addScore({ initials: 'AAA', score: 1000 + i, wave: 1, date: '2026-04-18' })
    }
    const made = addScore({ initials: 'ZZZ', score: 1, wave: 1, date: '2026-04-18' })
    expect(made).toBe(false)
    expect(getScores()).toHaveLength(10)
  })

  it('displaces the lowest score when a higher score is added to a full board', () => {
    for (let i = 0; i < 10; i++) {
      addScore({ initials: 'AAA', score: 100 + i, wave: 1, date: '2026-04-18' })
    }
    addScore({ initials: 'TOP', score: 9999, wave: 10, date: '2026-04-18' })
    const scores = getScores()
    expect(scores).toHaveLength(10)
    expect(scores[0].initials).toBe('TOP')
    expect(scores[0].score).toBe(9999)
  })
})

describe('clearScores', () => {
  it('removes all scores', () => {
    addScore({ initials: 'AAA', score: 100, wave: 1, date: '2026-04-18' })
    clearScores()
    expect(getScores()).toEqual([])
  })
})
