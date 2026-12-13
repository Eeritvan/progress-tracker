import { Check } from 'lucide-react'
import { COLORS } from '@/lib/utils/constants'
import { addTrackerCompletion, removeTrackerCompletion } from '@/api'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import type { Card } from '@/lib/types/card'
import { useCardQueryScope } from '@/lib/hooks/useCardsQuery'

interface Props {
  id: string;
  completed: boolean;
  color: (typeof COLORS)[number];
}

const ReadyButton = ({ id, completed, color }: Props) => {
  const queryClient = useQueryClient()
  const { isGuest, queryKey } = useCardQueryScope()

  const completeDayMutate = useMutation({
    mutationFn: async () => {
      if (isGuest) return
      return completed
        ? removeTrackerCompletion(id)
        : addTrackerCompletion(id)
    },
    onSuccess: () => {
      const today = new Date().toLocaleDateString('en-CA')
      queryClient.setQueryData<Card[]>(queryKey, (cards) =>
        cards?.map((card) => {
          if (card.id !== id) return card

          const completedDays = new Set(card.completedDays)
          if (completedDays.has(today)) {
            completedDays.delete(today)
          } else {
            completedDays.add(today)
          }

          return { ...card, completedDays }
        })
      )
    }
  })

  return (
    <button
      className={`flex items-center justify-center h-14 rounded-xl
        aspect-square ${completed ? '' : 'opacity-40 '}`}
      style={{ backgroundColor: color }}
      onClick={() => completeDayMutate.mutate()}
      disabled={completeDayMutate.isPending}
    >
      <Check />
    </button>
  )
}

export default ReadyButton
