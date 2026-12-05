import { useEffect, useState } from 'react'
import type { Card, Grade } from '../lib/types'
import { isDue, review } from '../lib/sm2'

interface Props {
  cards: Card[]
  onUpdate: (card: Card) => void
}

const BUTTONS: { grade: Grade; label: string; key: string }[] = [
  { grade: 'again', label: 'Otra vez', key: '1' },
  { grade: 'hard', label: 'Difícil', key: '2' },
  { grade: 'good', label: 'Bien', key: '3' },
  { grade: 'easy', label: 'Fácil', key: '4' },
]

export default function StudySession({ cards, onUpdate }: Props) {
  // Crea una vez la cola de tarjetas pendientes al iniciar la sesión.
  const [queue] = useState(() => cards.filter(isDue))
  // index identifica la tarjeta actual y revealed controla si se muestra la respuesta.
  const [index, setIndex] = useState(0)
  const [revealed, setRevealed] = useState(false)

  const card = queue[index]

  useEffect(() => {
    // Permite revelar la respuesta con Espacio y calificar con las teclas 1 a 4.
    const handleKey = (event: KeyboardEvent) => {
      if (!card) return
      if (event.code === 'Space') {
        event.preventDefault()
        setRevealed((value) => !value)
      }
      if (revealed) {
        const selected = BUTTONS.find((button) => button.key === event.key)
        if (selected) {
          onUpdate(review(card, selected.grade))
          setRevealed(false)
          setIndex((i) => i + 1)
        }
      }
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [card, revealed, onUpdate])

  if (!card) {
    return (
      <div className="study-complete">
        <div className="complete-mark">✓</div>
        <span className="section-kicker">Sesión completada</span>
        <h1>¡Buen trabajo!</h1>
        <p>Completaste todas las tarjetas pendientes por hoy.</p>
      </div>
    )
  }

  const answer = (grade: Grade) => {
    onUpdate(review(card, grade))
    setRevealed(false)
    setIndex((i) => i + 1)
  }

  return (
    <div className="study-page">
      <div className="study-progress">
        <div>
          <span>Progreso</span>
          <strong>{index + 1} de {queue.length}</strong>
        </div>
        <div className="progress-track">
          <span style={{ width: `${((index + 1) / queue.length) * 100}%` }} />
        </div>
      </div>

      <div className={`flashcard ${revealed ? 'is-revealed' : ''}`}>
        <div className="flashcard-label">{revealed ? 'Respuesta' : 'Pregunta'}</div>
        <div className="flashcard-content">
          <p className="question">{card.front}</p>
          {revealed && <p className="answer">{card.back}</p>}
        </div>
      </div>

      <div className="study-controls">
        {!revealed ? (
          <button onClick={() => setRevealed(true)} className="reveal-button">
            Mostrar respuesta <kbd>Espacio</kbd>
          </button>
        ) : (
          <div className="grade-grid">
            {BUTTONS.map((button) => (
              <button
                key={button.grade}
                onClick={() => answer(button.grade)}
                className={`grade-${button.grade}`}
              >
                <span>{button.label}</span>
                <kbd>{button.key}</kbd>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}