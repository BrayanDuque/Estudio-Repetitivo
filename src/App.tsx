import { useState } from 'react'
import { useStore } from './hooks/useCards'
import type { Card } from './lib/types'
import DeckList from './components/DeckList'
import CardEditor from './components/CardEditor'
import StudySession from './components/StudySession'

// Las vistas son estados discretos: inicio, edición de un mazo o sesión de estudio.
// Guardar deckId permite identificar el mazo activo sin usar variables globales.
type View =
  | { name: 'decks' }
  | { name: 'edit'; deckId: string }
  | { name: 'study'; deckId: string }

export default function App() {
  // useStore carga los datos de localStorage y devuelve setters compatibles con React.
  const { decks, setDecks, cards, setCards } = useStore()
  // view controla qué pantalla se muestra actualmente.
  const [view, setView] = useState<View>({ name: 'decks' })

  // Crea un mazo nuevo con un identificador único.
  const addDeck = (name: string) =>
    setDecks((d) => [...d, { id: crypto.randomUUID(), name }])

  // Al eliminar un mazo también elimina todas sus tarjetas.
  const deleteDeck = (id: string) => {
    setDecks((d) => d.filter((x) => x.id !== id))
    setCards((c) => c.filter((x) => x.deckId !== id))
  }

  // Agrega, elimina o actualiza tarjetas usando actualizaciones funcionales.
  // Así se conserva siempre la versión más reciente del estado de React.
  const addCards = (newCards: Card[]) => setCards((c) => [...c, ...newCards])
  const deleteCard = (id: string) => setCards((c) => c.filter((x) => x.id !== id))
  const updateCard = (card: Card) =>
    setCards((c) => c.map((x) => (x.id === card.id ? card : x)))

  const currentDeck =
    view.name !== 'decks' ? decks.find((d) => d.id === view.deckId) : undefined

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="topbar-inner">
          <button className="brand" onClick={() => setView({ name: 'decks' })} aria-label="Ir al inicio">
            <span className="brand-mark">E</span>
            <span>
              <strong>Estudio</strong>
              <small>REPETICIÓN ESPACIADA</small>
            </span>
          </button>
          {view.name !== 'decks' && currentDeck && (
            <div className="current-deck">
              <span>Mazo actual</span>
              <strong>{currentDeck.name}</strong>
            </div>
          )}
        </div>
      </header>

      <main className="main-content">
        {view.name === 'decks' && (
          <DeckList
            decks={decks}
            cards={cards}
            onAdd={addDeck}
            onDelete={deleteDeck}
            onEdit={(deckId) => setView({ name: 'edit', deckId })}
            onStudy={(deckId) => setView({ name: 'study', deckId })}
          />
        )}

        {view.name === 'edit' && currentDeck && (
          <CardEditor
            deck={currentDeck}
            cards={cards.filter((c) => c.deckId === currentDeck.id)}
            onAdd={addCards}
            onDelete={deleteCard}
            onBack={() => setView({ name: 'decks' })}
          />
        )}

        {view.name === 'study' && currentDeck && (
          <div>
            <button
              onClick={() => setView({ name: 'decks' })}
              className="back-button"
            >
              ← Volver
            </button>
            <StudySession
              key={currentDeck.id}
              cards={cards.filter((c) => c.deckId === currentDeck.id)}
              onUpdate={updateCard}
            />
          </div>
        )}
      </main>
    </div>
  )
}