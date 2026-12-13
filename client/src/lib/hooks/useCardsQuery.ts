import { useQuery } from '@tanstack/react-query'
import { getTrackers, type User } from '@/api'
import { useLocalStorage } from '@/lib/hooks/useLocalStorage'
import type { Card } from '@/lib/types/card'
import { trackerToCard } from '@/lib/utils/trackerToCard'
import useSkipSlice from '@/lib/store/skippedAuthStore'

export const cardQueryKeys = {
  all: ['cards'] as const,
  guest: ['cards', 'guest', ''] as const,
  user: (userId: string) => ['cards', 'user', userId] as const
}

export const useCardQueryScope = () => {
  const isGuest = useSkipSlice((state) => state.skipped)
  const { getItem } = useLocalStorage('user-info')
  const user = getItem() as User | null

  return {
    isGuest,
    userId: user?.id,
    queryKey: isGuest
      ? cardQueryKeys.guest
      : cardQueryKeys.user(user?.id ?? 'anonymous')
  }
}

export const useCardsQuery = () => {
  const scope = useCardQueryScope()
  const query = useQuery<Card[]>({
    queryKey: scope.queryKey,
    enabled: !scope.isGuest && Boolean(scope.userId),
    initialData: scope.isGuest ? [] : undefined,
    staleTime: Infinity,
    refetchOnWindowFocus: false,
    queryFn: async ({ queryKey }) => {
      const [, mode, userId] = queryKey
      if (mode === 'guest' || !userId || userId === 'anonymous') return []
      return (await getTrackers()).map(trackerToCard)
    }
  })

  return { ...scope, query }
}
