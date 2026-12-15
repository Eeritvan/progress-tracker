import { Plus, SettingsIcon } from '@lucide/solid'
import { useEscapeKey } from '@/lib/hooks/useEscapeKey'
import NewCardform from './NewCardForm'
import Settings from './Settings'
import { createSignal } from 'solid-js'

const TopBar = () => {
  const [visible, setVisible] = createSignal<'settings' | 'newcard' | null>(null)

  useEscapeKey(() => setVisible(null))

  const handleVisibility = (setting: 'settings' | 'newcard') => {
    setVisible(visible() === setting ? null : setting)
  }

  return (
    <div>
      <div class='flex justify-between'>
        <button
          class='flex justify-center items-center bg-buttonbg aspect-square h-14 rounded-xl'
          onClick={() => handleVisibility('settings')}
        >
          <SettingsIcon />
        </button>
        <button
          class='flex justify-center items-center bg-buttonbg aspect-square h-14 rounded-xl'
          onClick={() => handleVisibility('newcard')}
        >
          <Plus />
        </button>
      </div>

      {visible() === 'newcard' && <NewCardform />}
      {visible() === 'settings' && <Settings />}
    </div>
  )
}

export default TopBar
