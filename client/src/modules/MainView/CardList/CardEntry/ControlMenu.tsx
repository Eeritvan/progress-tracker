import { ControlledMenu, MenuItem } from '@szhsin/react-menu'
import { Trash2 } from 'lucide-react'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { deleteTracker } from '@/api'
import type { Card } from '@/lib/types/card'
import { useCardQueryScope } from '@/lib/hooks/useCardsQuery'

interface Props {
  id: string
  isOpen: boolean
  setOpen: (open: boolean) => void
  anchorPoint: { x: number; y: number }
}

const ControlMenu = ({
  id,
  isOpen,
  setOpen,
  anchorPoint
}: Props) => {
  const queryClient = useQueryClient()
  const { isGuest, queryKey } = useCardQueryScope()

  const deleteMutate = useMutation({
    mutationFn: (trackerId: string) =>
      isGuest ? Promise.resolve() : deleteTracker(trackerId),
    onSuccess: () => {
      queryClient.setQueryData<Card[]>(queryKey, (cards) =>
        cards?.filter((card) => card.id !== id)
      )
    }
  })

  const handleDelete = () => {
    const answer = confirm('Are you sure?')
    if (answer) deleteMutate.mutate(id)
  }

  return (
    <ControlledMenu
      anchorPoint={anchorPoint}
      state={isOpen ? 'open' : 'closed'}
      direction='right'
      onClose={() => setOpen(false)}
    >
      <MenuItem
        onClick={handleDelete}
        className='flex rounded-lg justify-center items-center h-8 w-20
          bg-iconbg border-2'
      >
        <Trash2 className='w-4 h-4' /> Delete
      </MenuItem>
    </ControlledMenu>
  )
}

export default ControlMenu
