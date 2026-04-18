const STORAGE_KEY = 'space_intruders_scores'

export interface ScoreEntry {
  initials: string
  score: number
  wave: number
  date: string
}

export function getScores(): ScoreEntry[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw) as ScoreEntry[]
    return parsed.sort((a, b) => b.score - a.score)
  } catch {
    return []
  }
}

export function addScore(entry: ScoreEntry): boolean {
  const scores = getScores()
  if (scores.length >= 10 && entry.score <= scores[scores.length - 1].score) {
    return false
  }
  scores.push(entry)
  scores.sort((a, b) => b.score - a.score)
  const top10 = scores.slice(0, 10)
  localStorage.setItem(STORAGE_KEY, JSON.stringify(top10))
  return true
}

export function clearScores(): void {
  localStorage.removeItem(STORAGE_KEY)
}
