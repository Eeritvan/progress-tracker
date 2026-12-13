import { create } from 'zustand'
import { COLORS, ICONS } from '@/lib/utils/constants'

export interface Card {
  id: string
  title: string
  desc?: string
  completedDays: Set<string>
  color: (typeof COLORS)[number]
  icon: (typeof ICONS)[number]
}

interface CardListState {
  cards: Card[]
  setCardsOrder: (cards: Card[]) => void
  addNewCard: (card: Card) => void
  deleteCard: (id: string) => void
  toggleDay: (id: string) => void
  resetCards: () => void
}

const useCardListSlice = create<CardListState>((set) => ({
  cards: [],
  setCardsOrder: (cards: Card[]) => set({ cards }),
  addNewCard: (card: Card) =>
    set((state) => ({
      cards: [card, ...state.cards]
    })),
  deleteCard: (id: string) =>
    set((state) => ({
      cards: state.cards.filter((card) => card.id !== id)
    })),
  toggleDay: (id: string) => {
    const today = new Date().toLocaleDateString('en-CA')

    set((state) => ({
      cards: state.cards.map(card => {
        if (card.id !== id) return card

        const completedDays = new Set(card.completedDays)

        if (completedDays.has(today)) {
          completedDays.delete(today)
        } else {
          completedDays.add(today)
        }

        return {
          ...card,
          completedDays
        }
      })
    }))
  },
  resetCards: () => set(() => ({ cards: [] }))
}))

export default useCardListSlice
