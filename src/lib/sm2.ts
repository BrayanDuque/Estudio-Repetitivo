import type { Card, Grade } from './types'

const QUALITY: Record<Grade, number> = { again: 1, hard: 3, good: 4, easy: 5 }

export function newCard(deckId: string, front: string, back: string): Card {
  return {
    id: crypto.randomUUID(),
    deckId, front, back,
    ease: 2.5, interval: 0, repetitions: 0,
    due: new Date().toISOString(),
  }
}

export function review(card: Card, grade: Grade): Card {
  const q = QUALITY[grade]
  let { ease, interval, repetitions } = card

  if (q < 3) {
    repetitions = 0
    interval = 1
  } else {
    repetitions += 1
    if (repetitions === 1) interval = 1
    else if (repetitions === 2) interval = 6
    else interval = Math.round(interval * ease)
  }

  ease = Math.max(1.3, ease + 0.1 - (5 - q) * (0.08 + (5 - q) * 0.02))

  const due = new Date()
  due.setDate(due.getDate() + interval)

  return { ...card, ease, interval, repetitions, due: due.toISOString() }
}

export const isDue = (card: Card) => new Date(card.due) <= new Date()