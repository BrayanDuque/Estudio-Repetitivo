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

export interface Deck {
  id: string
  name: string
}

export type Grade = 'again' | 'hard' | 'good' | 'easy'