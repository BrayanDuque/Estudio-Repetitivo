import { useEffect, useState } from 'react'
import type { Card, Deck } from '../lib/types'

function load<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key)
    return raw ? (JSON.parse(raw) as T) : fallback
  } catch {
    return fallback
  }
}

export function useStore() {
  const [decks, setDecks] = useState<Deck[]>(() => load('decks', []))
  const [cards, setCards] = useState<Card[]>(() => load('cards', []))

  useEffect(() => localStorage.setItem('decks', JSON.stringify(decks)), [decks])
  useEffect(() => localStorage.setItem('cards', JSON.stringify(cards)), [cards])

  return { decks, setDecks, cards, setCards }
}