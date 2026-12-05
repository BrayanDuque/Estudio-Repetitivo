// Representa una tarjeta con su pregunta, respuesta y progreso de repetición.
export interface Card {
  id: string
  deckId: string
  front: string
  back: string
  ease: number        // factor de facilidad (inicia en 2.5)
  interval: number    // días hasta el próximo repaso
  repetitions: number // aciertos consecutivos
  due: string         // fecha ISO del próximo repaso
}

// Representa un mazo y su nombre visible.
export interface Deck {
  id: string
  name: string
}

// Calificación que el usuario elige después de recordar una respuesta.
export type Grade = 'again' | 'hard' | 'good' | 'easy'