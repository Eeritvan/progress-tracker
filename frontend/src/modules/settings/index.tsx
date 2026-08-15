import Modal from "../../lib/components/Modal"
import UserRoundCog from 'lucide-solid/icons/user-round-cog';
import SettingsIcon from 'lucide-solid/icons/settings';
import DatabaseX from 'lucide-solid/icons/database-x';
import { createSignal, type JSX, Match, Switch } from "solid-js";
import UserTab from "./UserTab";
import DataTab from "./DataTab";

type SettingsTab = "general" | "data" | "user";

interface ItemProps {
  label: string;
  icon: JSX.Element;
  onClick: () => void;
  currentTab: SettingsTab;
  activeTab: () => SettingsTab;
}

const Item = (props: ItemProps) => {
  const isActive = () => props.currentTab === props.activeTab();

  return (
    <button
      class={`flex flex-row rounded hover:bg-gray-300 h-10 items-center ${isActive() && "bg-gray-200"}`}
      onClick={props.onClick}
    >
      {props.icon && <span class="mr-2">{props.icon}</span>}
      {props.label}
    </button>
  )
}

interface Props {
  isModalOpen: () => boolean;
  setIsModalOpen: (value: boolean) => void;
}

const Settings = (props: Props) => {
  const [activeTab, setActiveTab] = createSignal<SettingsTab>("general")

  return (
    // <Transition
    //   onEnter="motion-scale-in-[0.92] motion-opacity-in-[0%] motion-blur-in-[0px] motion-duration-[0.15s]"
    //   onExit="motion-scale-out-[0.92] motion-opacity-out-[0%] motion-duration-[0.15s]"
    // >
    <Modal
      open={props.isModalOpen()}
      onClose={() => props.setIsModalOpen(false)}
      class="rounded-2xl w-170 h-80 border border-green-500"
    >
      <div class="flex flex-row h-full">
        <div class="bg-amber-400 gap-1 w-1/4 p-2 flex flex-col">
          <Item
            label="General"
            icon={<SettingsIcon />}
            onClick={() => setActiveTab("general")}
            currentTab="general"
            activeTab={activeTab}
          />
          <Item
            label="Data"
            icon={<DatabaseX />}
            onClick={() => setActiveTab("data")}
            currentTab="data"
            activeTab={activeTab}
          />
          <Item
            label="User settings"
            icon={<UserRoundCog />}
            onClick={() => setActiveTab("user")}
            currentTab="user"
            activeTab={activeTab}
          />
        </div>
        <div class="bg-red-400 w-3/4">
          <Switch>
            <Match when={activeTab() === "general"}>
              <p>general</p>
              <button>
                dark
              </button>

              <br />
              <button>
                light
              </button>

              <br />
              <button>
                auto
              </button>
            </Match>
            <Match when={activeTab() === "data"}>
              <DataTab />
            </Match>
            <Match when={activeTab() === "user"}>
              <UserTab />
            </Match>
          </Switch>
        </div>
      </div>
    </Modal>
    // </Transition>
  )
}

export default Settings
