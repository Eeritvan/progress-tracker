import useCardListSlice from '@/lib/store/cardListStore'

const Reset = () => {
  const resetCards = useCardListSlice((state) => state.resetCards)

  const handleClick = () => {
    const answer = confirm('Are you sure?')
    if (answer) {
      // TODO: add a REST reset endpoint. This only clears the in-memory list.
      resetCards()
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
