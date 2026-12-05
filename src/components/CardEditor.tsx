import { useState } from 'react'
import type { Card, Deck } from '../lib/types'
import { newCard } from '../lib/sm2'

interface Props {
  deck: Deck
  cards: Card[]
  onAdd: (cards: Card[]) => void
  onDelete: (id: string) => void
  onBack: () => void
}

export default function CardEditor({ deck, cards, onAdd, onDelete, onBack }: Props) {
  // Estados independientes para una tarjeta individual y el bloque de importación masiva.
  const [front, setFront] = useState('')
  const [back, setBack] = useState('')
  const [bulk, setBulk] = useState('')

  // Agrega una sola tarjeta y limpia el formulario al completarlo.
  const addOne = () => {
    if (!front.trim() || !back.trim()) return
    onAdd([newCard(deck.id, front.trim(), back.trim())])
    setFront('')
    setBack('')
  }

  // Convierte cada línea pregunta;respuesta en una tarjeta nueva.
  const addBulk = () => {
    const parsed = bulk
      .split('\n')
      .map((line) => line.split(';'))
      .filter(([q, a]) => q?.trim() && a?.trim())
      .map(([q, ...rest]) => newCard(deck.id, q.trim(), rest.join(';').trim()))

    if (parsed.length === 0) return
    onAdd(parsed)
    setBulk('')
  }

  return (
    <div className="editor-page">
      <button onClick={onBack} className="back-button">
        ← Volver a mazos
      </button>

      <div className="page-title">
        <span className="section-kicker">Editor de tarjetas</span>
        <h1>{deck.name}</h1>
      </div>

      <div className="editor-grid">
        <section className="editor-panel">
          <h2>Nueva tarjeta</h2>
          <label>
            <span>Pregunta</span>
            <textarea value={front} onChange={(e) => setFront(e.target.value)} placeholder="Escribe el concepto..." rows={3} />
          </label>
          <label>
            <span>Respuesta</span>
            <textarea value={back} onChange={(e) => setBack(e.target.value)} placeholder="Escribe la respuesta..." rows={3} />
          </label>
          <button onClick={addOne} className="primary-button" disabled={!front.trim() || !back.trim()}>
            Agregar tarjeta
          </button>
        </section>

        <section className="editor-panel">
          <h2>Importar varias</h2>
          <p className="panel-description">Una tarjeta por línea usando <code>pregunta;respuesta</code></p>
          <textarea
            className="bulk-input"
            value={bulk}
            onChange={(e) => setBulk(e.target.value)}
            placeholder={'Capital de Colombia;Bogotá\n2 + 2;4'}
            rows={8}
          />
          <button onClick={addBulk} className="secondary-button" disabled={!bulk.trim()}>
            Importar tarjetas
          </button>
        </section>
      </div>

      <section className="cards-list-section">
        <div className="cards-list-heading">
          <h2>Tarjetas del mazo</h2>
          <span>{cards.length}</span>
        </div>
        {cards.length === 0 && (
          <div className="compact-empty">Todavía no hay tarjetas en este mazo.</div>
        )}
        <ul className="cards-list">
          {cards.map((c) => (
            <li key={c.id}>
              <div className="card-sides">
                <p><span>Q</span>{c.front}</p>
                <p><span>A</span>{c.back}</p>
              </div>
              <button
                onClick={() => onDelete(c.id)}
                className="card-delete"
                aria-label={`Borrar ${c.front}`}
              >×</button>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}