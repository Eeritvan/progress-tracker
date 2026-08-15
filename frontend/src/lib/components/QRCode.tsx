import { generate } from "lean-qr/nano"
import { onMount, createEffect } from "solid-js"

interface Props {
  value: string;
  class?: string;
}

export default function QRCode(props: Props) {
  // oxlint-disable-next-line no-unassigned-vars
  let canvas!: HTMLCanvasElement

  const render = () => {
    const code = generate(props.value)
    code.toCanvas(canvas)
  }

  onMount(render)
  createEffect(render)

  return (
    <canvas
      style={"image-rendering: pixelated;"}
      ref={canvas}
      class={props.class}
    />
  )
}
