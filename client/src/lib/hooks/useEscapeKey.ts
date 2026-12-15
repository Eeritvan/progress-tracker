import { onSettled } from 'solid-js'

export const useEscapeKey = (onEscape: () => void) => {
  onSettled(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onEscape()
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  })
}
