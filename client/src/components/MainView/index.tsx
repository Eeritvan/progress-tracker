import { useEffect } from 'react'
import { useQuery } from '@tanstack/react-query'
import CardList from './CardList'
import TopBar from './TopBar'
import { getTrackers } from '@/api'
import useCardListSlice from '@/lib/store/cardListStore'
import useSkipSlice from '@/lib/store/skippedAuthStore'
import { trackerToCard } from '@/lib/utils/trackerToCard'

const MainView = () => {
  const setCards = useCardListSlice((state) => state.setCardsOrder)
  const skipped = useSkipSlice((state) => state.skipped)

  const { data: cards } = useQuery({
    queryKey: ['cards'],
    refetchOnWindowFocus: false,
    enabled: !skipped,
    queryFn: async () => (await getTrackers()).map(trackerToCard)
  })

  useEffect(() => {
    if (cards) setCards(cards)
  }, [cards, setCards])

  return (
    <div className='container w-[600px]'>
      <TopBar />
      <CardList />
    </div>
  )
}

export default MainView
