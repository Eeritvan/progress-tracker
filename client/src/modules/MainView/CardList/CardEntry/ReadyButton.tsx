import { Check } from 'lucide-react'
import useCardListSlice from '@/lib/store/cardListStore'
import { COLORS } from '@/lib/utils/constants'
import { addTrackerCompletion, removeTrackerCompletion } from '@/api'
import { useMutation } from '@tanstack/react-query'
import useSkipSlice from '@/lib/store/skippedAuthStore'

const ReadyButton = ({ id, completed, color }:
  { id: string, completed: boolean, color: (typeof COLORS)[number] }
) => {
  const toggleDay = useCardListSlice((state) => state.toggleDay)
  const skipped = useSkipSlice((state) => state.skipped)

  const completeDayMutate = useMutation({
    mutationFn: async () => {
      if (skipped) return
      return completed
        ? removeTrackerCompletion(id)
        : addTrackerCompletion(id)
    },
    onSuccess: () => toggleDay(id)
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
