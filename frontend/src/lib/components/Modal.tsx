import { createEffect, type ParentComponent } from 'solid-js';

type ModalProps = {
  open: boolean;
  onClose: () => void;
  class?: string;
};

const Modal: ParentComponent<ModalProps> = (props) => {
  let dialogElement: HTMLDialogElement | undefined;

  createEffect(() => {
    if (!dialogElement) {
      return;
    }

    if (props.open && !dialogElement.open) {
      dialogElement.showModal();
    }

    if (!props.open && dialogElement.open) {
      dialogElement.close();
    }
  });

  return (
    <dialog
      // class="m-auto backdrop:bg-black/80"
      class={`m-auto backdrop:bg-black/80 ${props.class}`}
      onClose={props.onClose}
      ref={(el) => (dialogElement = el)}
    >
      {props.children}
    </dialog>
  );
};

export default Modal;
