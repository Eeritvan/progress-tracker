import { For, createSignal } from "solid-js"

const OTP = () => {
  const [value, setValue] = createSignal("")

  return (
    <div class="relative">
      <input
        class="absolute inset-0 z-10 h-full w-full cursor-text opacity-0"
        type="text"
        inputMode="numeric"
        maxLength={6}
        value={value()}
        onInput={e => setValue(e.currentTarget.value)}
      />

      <div
        class="flex gap-1"
      >
        <For each={Array.from({ length: 6 })}>
          {(_, i) => (
            <div
              class="grid size-12 place-items-center rounded-md border border-gray-300" // TODO: why is this grid
              style={value().length === i() ? {"border-color": "red"} : {}}
            >
              {value()[i()]}
            </div>
          )}
        </For>
      </div>
    </div>
  )
}

export default OTP
