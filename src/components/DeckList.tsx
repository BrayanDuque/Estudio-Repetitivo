import { useState } from 'react'
import type { Card, Deck } from '../lib/types'
import { isDue } from '../lib/sm2'

interface Props {
  decks: Deck[]
  cards: Card[]
  onAdd: (name: string) => void
  onDelete: (id: string) => void
  onEdit: (id: string) => void
  onStudy: (id: string) => void
}

export default function DeckList({ decks, cards, onAdd, onDelete, onEdit, onStudy }: Props) {
  // name almacena temporalmente el texto del formulario de creación.
  const [name, setName] = useState('')

  // Valida el nombre, crea el mazo y vacía el campo.
  const submit = () => {
    const trimmed = name.trim()
    if (!trimmed) return
    onAdd(trimmed)
    setName('')
  }

  return (
    <div className="deck-page">
      <section className="hero">
        <div className="hero-copy">
          <span className="eyebrow">Tu centro de aprendizaje</span>
          <h1>Convierte el repaso en progreso.</h1>
          <p>Crea mazos, estudia con constancia y deja que la repetición espaciada guíe tu memoria.</p>
        </div>
        <div className="hero-orbit" aria-hidden="true">
          <span className="orbit-card orbit-card-one">A</span>
          <span className="orbit-card orbit-card-two">B</span>
          <span className="orbit-core">✦</span>
        </div>
      </section>

      <section className="create-deck">
        <div>
          <span className="section-kicker">Nuevo mazo</span>
          <h2>¿Qué quieres aprender hoy?</h2>
        </div>
        <div className="create-form">
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && submit()}
            placeholder="Ej. Inglés intermedio"
          />
          <button onClick={submit} disabled={!name.trim()}><span>+</span> Crear mazo</button>
        </div>
      </section>

      <div className="deck-section-heading">
        <div>
          <span className="section-kicker">Biblioteca</span>
          <h2>Mis mazos <span>{decks.length}</span></h2>
        </div>
      </div>

      {decks.length === 0 && (
        <div className="empty-state">
          <div className="empty-icon">＋</div>
          <h3>Tu primer mazo te espera</h3>
          <p>Escribe un tema arriba y empieza a construir tu colección.</p>
        </div>
      )}

      <ul className="deck-grid">
        {decks.map((deck) => {
          const deckCards = cards.filter((c) => c.deckId === deck.id)
          const due = deckCards.filter(isDue).length
          const progress = deckCards.length
            ? Math.round((deckCards.filter((c) => c.repetitions > 0).length / deckCards.length) * 100)
            : 0

          return (
            <li key={deck.id} className="deck-card">
              <div className="deck-card-top">
                <div className="deck-icon">{deck.name.charAt(0).toUpperCase()}</div>
                <button
                  className="delete-button"
                  onClick={() => {
                    if (confirm(`¿Eliminar "${deck.name}" y todas sus tarjetas?`)) onDelete(deck.id)
                  }}
                  aria-label={`Eliminar ${deck.name}`}
                >×</button>
              </div>

              <div className="deck-info">
                <h3>{deck.name}</h3>
                <p>{deckCards.length} tarjetas <span>·</span> <strong>{due} por repasar</strong></p>
              </div>

              <div className="mini-progress"><span style={{ width: `${progress}%` }} /></div>

              <div className="deck-actions">
                <button className="secondary-action" onClick={() => onEdit(deck.id)}>Editar</button>
                <button
                  className="study-action"
                  onClick={() => onStudy(deck.id)}
                  disabled={due === 0}
                >{due > 0 ? 'Estudiar →' : 'Al día'}</button>
              </div>
            </li>
          )
        })}
      </ul>
    </div>
  )
}