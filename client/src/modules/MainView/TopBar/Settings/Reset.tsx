// import { useQueryClient } from '@tanstack/react-query'
// import type { Card } from '@/lib/types/card'
// import { useCardQueryScope } from '@/lib/hooks/useCardsQuery'

const Reset = () => {
  // const queryClient = useQueryClient()
  // const { queryKey } = useCardQueryScope()

  const handleClick = () => {
    const answer = confirm('Are you sure?')
    if (answer) {
      // TODO: add a REST reset endpoint. This only clears the in-memory list.
      // queryClient.setQueryData<Card[]>(queryKey, [])
    }
  }

  return (
    <div>
      <button onClick={handleClick}>
        Reset everything
      </button>
    </div>
  )
}

export default Reset
