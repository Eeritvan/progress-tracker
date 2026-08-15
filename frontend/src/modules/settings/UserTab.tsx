import { createSignal } from "solid-js"
import Modal from "../../lib/components/Modal"

const UserTab = () => {
  const [isOpen, setIsOpen] = createSignal(false)

  return (
    <div>
      <button onClick={() => setIsOpen(prev => !prev)}>
        enable 2fa
      </button>

      <Modal open={isOpen()} onClose={() => setIsOpen(false)}>
        ggs
      </Modal>
    </div>
  )
}

export default UserTab
