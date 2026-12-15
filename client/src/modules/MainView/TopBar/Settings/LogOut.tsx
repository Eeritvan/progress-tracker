import { logout } from "@/api"
import { useLocalStorage } from "@/lib/hooks/useLocalStorage"
import useSkipSlice from "@/lib/store/skippedAuthStore"

const LogOut = () => {
  const { removeItem } = useLocalStorage("user-info")
  const handleLogout = async () => {
    if (!window.confirm("Are you sure?")) return

    const { skipped, resetSkip } = useSkipSlice.getState()
    if (skipped) {
      resetSkip()
      return
    }

    await logout()
    removeItem()
  }

  return (
    <button onClick={handleLogout}>
      logout
    </button>
  )
}

export default LogOut
