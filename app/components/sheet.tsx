import { useId, type MouseEvent, type ReactNode, type Ref } from "react";
import { Icon } from "./icons";

type Props = {
  ref: Ref<HTMLDialogElement>;
  title: string;
  /** "side" is a list of topics, "bottom" is a short meaning. */
  from: "side" | "bottom";
  onClose?: () => void;
  children: ReactNode;
};

const shapes = {
  side: "ml-auto h-dvh max-h-none w-full max-w-none sm:w-[500px] sm:pl-8",
  bottom: "mx-auto mt-auto w-full max-w-none rounded-t-3xl pb-7 sm:mb-auto sm:max-w-[480px] sm:rounded-3xl",
};

/** A panel over the page. The browser handles focus and the Escape key. Open it with ref.current.showModal(). */
export function Sheet({ ref, title, from, onClose, children }: Props) {
  const titleId = useId();
  return (
    <dialog ref={ref} closedby="any" onClick={closeOnBackdrop} onClose={onClose} aria-labelledby={titleId} className={`bg-page p-5 text-ink ${shapes[from]}`}>
      <div className="mb-2 flex items-center justify-between gap-3">
        <h2 id={titleId} className="text-[26px] leading-tight font-extrabold tracking-tight">
          {title}
        </h2>
        <form method="dialog">
          <button type="submit" className="icon-button" aria-label="Close">
            <Icon name="close" />
          </button>
        </form>
      </div>
      {children}
    </dialog>
  );
}

// Safari does not know closedby="any" yet, so close it ourselves on a click outside.
function closeOnBackdrop(event: MouseEvent<HTMLDialogElement>) {
  const dialog = event.currentTarget;
  if ("closedBy" in HTMLDialogElement.prototype || event.target !== dialog) return;
  const box = dialog.getBoundingClientRect();
  const inside =
    event.clientX >= box.left && event.clientX <= box.right && event.clientY >= box.top && event.clientY <= box.bottom;
  if (!inside) dialog.close();
}
