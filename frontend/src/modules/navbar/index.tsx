import { createSignal, type JSX } from "solid-js"
import { A } from "@solidjs/router"
import House from "lucide-solid/icons/house"
import Popover from "../../lib/components/Popover"
import { logout } from "./api"
import { useUserContext } from "../../lib/context/auth"
import Settings from "../settings"

interface ItemProps {
  href: string
  label: string
  icon?: JSX.Element
}

const Item = (props: ItemProps) => {
  return (
    <A
      href={props.href}
      class="block py-2 px-4 rounded hover:bg-gray-300"
    >
      {props.icon && <span class="mr-2">{props.icon}</span>}
      {props.label}
    </A>
  )
}

const NavBar = () => {
  const [isModalOpen, setIsModalOpen] = createSignal(false);
  const { setUser } = useUserContext()

  const logOut = async () => {
    try {
      await logout()
      setUser(undefined)
    } catch {
      console.error("error")
    }
  }

  return (
    <>
      <nav class="w-60 bg-gray-200 text-gray-900 px-4 py-6 flex flex-col">
        <Item
          href="/"
          label="Home"
          icon={<House size={18} />}
        />
        {/*<Item*/}
          {/*// href="/"
          // label=""
          // icon={<House size={18} />}*/}
        {/*/>*/}

        <button
          class="flex mt-auto px-4 py-2 rounded hover:bg-gray-300 [anchor-name:--menu]"
          popovertarget="popover"
        >
          Menu
        </button>
        <Popover
          id="popover"
          class="[position-anchor:--menu] [position-area:bottom] mt-8"
        >
          <button
            onClick={() => setIsModalOpen(true)}
          >
            settings
          </button>
          <br />

          <button
            onClick={logOut}
          >
            log out
          </button>
        </Popover>
      </nav>

      <Settings
        isModalOpen={isModalOpen}
        setIsModalOpen={setIsModalOpen}
      />
    </>
  )
}

export default NavBar
