import CardEntry from './CardEntry'
import type { Card } from '@/lib/types/card'
import {
  closestCorners,
  DndContext,
  DragEndEvent,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors
} from '@dnd-kit/core'
import {
  restrictToVerticalAxis,
  restrictToParentElement
} from '@dnd-kit/modifiers'
import {
  SortableContext,
  arrayMove,
  verticalListSortingStrategy,
  sortableKeyboardCoordinates
} from '@dnd-kit/sortable'
import { useQueryClient } from '@tanstack/react-query'
import { useCardsQuery } from '@/lib/hooks/useCardsQuery'

const CardList = () => {
  const { queryKey, query } = useCardsQuery()
  const {
    data: cards = [],
    error,
    isError,
    isPending
  } = query
  const queryClient = useQueryClient()

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        delay: 200,
        tolerance: 5
      }
    }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  )

  if (isPending) return <div role='status'>Loading trackers…</div>
  if (isError) return <div role='alert'>{error.message}</div>

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event

    if (over && active.id !== over.id) {
      queryClient.setQueryData<Card[]>(queryKey, (currentCards) => {
        const current = currentCards ?? cards
        const currentOldIndex = current.findIndex(
          (card) => card.id === active.id
        )
        const currentNewIndex = current.findIndex(
          (card) => card.id === over.id
        )
        if (currentOldIndex === -1 || currentNewIndex === -1) return current
        return arrayMove(current, currentOldIndex, currentNewIndex)
      })
    }
  }

  return (
    <div>
      <DndContext
        sensors={sensors}
        collisionDetection={closestCorners}
        onDragEnd={handleDragEnd}
        modifiers={[restrictToVerticalAxis, restrictToParentElement]}
      >
        <SortableContext
          items={cards}
          strategy={verticalListSortingStrategy}
        >
          {cards.map((card) => (
            <CardEntry {...card} key={card.id} />
          ))}
        </SortableContext>
      </DndContext>
    </div>
  )
}

export default CardList
