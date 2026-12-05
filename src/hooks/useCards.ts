import { useEffect, useState } from 'react'
import type { Card, Deck } from '../lib/types'

// Lee y valida de forma básica un valor persistido en localStorage.
// Si no existe o está corrupto, devuelve el valor predeterminado.
function load<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key)
    return raw ? (JSON.parse(raw) as T) : fallback
  } catch {
    return fallback
  }
}

export function useStore() {
  // El inicializador con función evita leer localStorage en cada render.
  const [decks, setDecks] = useState<Deck[]>(() => load('decks', []))
  const [cards, setCards] = useState<Card[]>(() => load('cards', []))

  // Estos efectos sincronizan automáticamente los cambios con el almacenamiento local.
  useEffect(() => localStorage.setItem('decks', JSON.stringify(decks)), [decks])
  useEffect(() => localStorage.setItem('cards', JSON.stringify(cards)), [cards])

  return { decks, setDecks, cards, setCards }
}