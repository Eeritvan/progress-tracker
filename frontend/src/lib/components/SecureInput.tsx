import { createSignal } from "solid-js";
import Eye from "lucide-solid/icons/eye";
import EyeOff from "lucide-solid/icons/eye-off";

interface Props {
  name: string;
  value: string;
  onInput: (value: string) => void;
  onBlur?: () => void;
  placeholder?: string;
  class?: string;
}

const SecureInput = (props: Props) => {
  const [show, setShow] = createSignal(false);

  return (
    <div class="flex">
      <input
        type={show() ? "text" : "password"}
        placeholder={props.placeholder}
        name={props.name}
        value={props.value}
        onInput={(e) => props.onInput(e.currentTarget.value)}
        onBlur={props.onBlur}
        class={`pr-8 ${props.class}`}
      />

      <button
        type="button"
        class="-ml-8 flex w-8 items-center justify-center"
        onClick={() => setShow((prev) => !prev)}
      >
        {show() ? (
          <EyeOff class="h-4 w-4 text-gray-400" />
        ) : (
          <Eye class="h-4 w-4 text-gray-400" />
        )}
      </button>
    </div>
  );
};

export default SecureInput;
