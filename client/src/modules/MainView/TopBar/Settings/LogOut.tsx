import { useMutation, useQueryClient } from '@tanstack/react-query'
import { logout } from '@/api'
import { useLocalStorage } from '@/lib/hooks/useLocalStorage'
import useSkipSlice from '@/lib/store/skippedAuthStore'
import { cardQueryKeys } from '@/lib/hooks/useCardsQuery'

const LogOut = () => {
  const queryClient = useQueryClient()
  const { removeItem } = useLocalStorage('user-info')
  const skipped = useSkipSlice((state) => state.skipped)
  const resetSkip = useSkipSlice((state) => state.resetSkip)

  const logoutMutation = useMutation({
    mutationFn: logout,
    onSuccess: async () => {
      removeItem()
      await queryClient.invalidateQueries({ queryKey: ['token'] })
      queryClient.removeQueries({ queryKey: cardQueryKeys.all })
    }
  })

  const handleLogout = async () => {
    const answer = confirm('are you sure?')
    if (!answer) return

    if (skipped) {
      queryClient.removeQueries({ queryKey: cardQueryKeys.guest })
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
