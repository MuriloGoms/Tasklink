import { useEffect, useRef } from "react";
import { X } from "lucide-react";

export function Modal({
  title,
  subtitle,
  onClose,
  children,
  footer,
  widthClass = "max-w-lg",
}) {
  const closeRef = useRef(onClose);

  closeRef.current = onClose;

  // Esc fecha e a página de trás não rola enquanto o modal está aberto
  useEffect(() => {
    function handleKeyDown(event) {
      if (event.key === "Escape") closeRef.current();
    }

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-[2px]"
      onClick={() => closeRef.current()}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        onClick={(event) => event.stopPropagation()}
        className={`max-h-[92vh] w-full ${widthClass} overflow-y-auto rounded-2xl border border-tl-bd bg-tl-sf p-6 text-tl-tx shadow-2xl`}
      >
        <header className="mb-5 flex items-start justify-between gap-4">
          <div>
            <h2 id="modal-title" className="text-xl font-semibold">
              {title}
            </h2>

            {subtitle && <p className="mt-1 text-sm text-tl-mu">{subtitle}</p>}
          </div>

          <button
            type="button"
            onClick={() => closeRef.current()}
            aria-label="Fechar"
            className="flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-tl-bd text-tl-mu transition hover:text-tl-tx"
          >
            <X size={16} />
          </button>
        </header>

        {children}

        {footer && (
          <div className="mt-6 flex justify-end gap-3 border-t border-tl-bd pt-5">
            {footer}
          </div>
        )}
      </div>
    </div>
  );
}
