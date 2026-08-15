import { type ParentComponent } from "solid-js"

interface Props {
  id: string;
  class?: string;
}

const Popover: ParentComponent<Props> = (props) => {
  return (
    <div
      id={props.id}
      class={props.class}
      popover
    >
      {props.children}
    </div>
  )
}

export default Popover
