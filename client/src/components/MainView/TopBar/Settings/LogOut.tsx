import { useMutation, useQueryClient } from '@tanstack/react-query'
import { logout } from '@/api'
import { useLocalStorage } from '@/lib/hooks/useLocalStorage'
import useCardListSlice from '@/lib/store/cardListStore'
import useSkipSlice from '@/lib/store/skippedAuthStore'

const LogOut = () => {
  const queryClient = useQueryClient()
  const { removeItem } = useLocalStorage('user-info')
  const resetStore = useCardListSlice((state) => state.resetCards)
  const skipped = useSkipSlice((state) => state.skipped)
  const resetSkip = useSkipSlice((state) => state.resetSkip)

  const logoutMutation = useMutation({
    mutationFn: logout,
    onSuccess: () => {
      removeItem()
      resetStore()
      queryClient.invalidateQueries({ queryKey: ['token'] })
    }
  })

  const handleLogout = async () => {
    const answer = confirm('are you sure?')
    if (!answer) return

    if (skipped) {
      resetStore()
      resetSkip()
      return
    }

    try {
      await logoutMutation.mutateAsync()
    } catch (error) {
      alert(error instanceof Error ? error.message : 'Logout failed')
    }
  }

  return (
    <button onClick={() => handleLogout()}>
      logout
    </button>
  )
}

export default LogOut
