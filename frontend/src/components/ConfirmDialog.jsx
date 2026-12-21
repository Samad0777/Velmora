import { useEffect, useId, useRef } from "react";
import { AlertTriangle, X } from "lucide-react";

const ConfirmDialog = ({
  isOpen,
  onClose,
  onConfirm,
  title = "Confirm action",
  message = "Are you sure you want to continue?",
  confirmText = "Confirm",
  cancelText = "Cancel",
  isLoading = false,
  variant = "danger",
}) => {
  const dialogRef = useRef(null);
  const cancelButtonRef = useRef(null);
  const previousFocusRef = useRef(null);

  const id = useId();

  const titleId = `${id}-title`;
  const messageId = `${id}-message`;

  const isDisabled = isLoading;

  // Handle focus and background scroll
  useEffect(() => {
    if (!isOpen) return;

    previousFocusRef.current = document.activeElement;

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    // Focus cancel button when dialog opens
    cancelButtonRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;

      previousFocusRef.current?.focus();
    };
  }, [isOpen]);

  // Handle Escape and keyboard focus trap
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        if (!isDisabled) {
          event.preventDefault();
          onClose();
        }
        return;
      }

      if (event.key !== "Tab") return;

      const focusableElements = dialogRef.current?.querySelectorAll(
        'button:not(:disabled), [href], input:not(:disabled), select:not(:disabled), textarea:not(:disabled), [tabindex]:not([tabindex="-1"])',
      );

      if (!focusableElements?.length) {
        event.preventDefault();
        dialogRef.current?.focus();
        return;
      }

      const firstElement = focusableElements[0];
      const lastElement = focusableElements[focusableElements.length - 1];

      if (
        event.shiftKey &&
        (document.activeElement === firstElement ||
          !dialogRef.current?.contains(document.activeElement))
      ) {
        event.preventDefault();
        lastElement.focus();
      } else if (
        !event.shiftKey &&
        (document.activeElement === lastElement ||
          !dialogRef.current?.contains(document.activeElement))
      ) {
        event.preventDefault();
        firstElement.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, isDisabled, onClose]);

  if (!isOpen) return null;

  const isDanger = variant === "danger";

  const styles = {
    icon: isDanger ? "bg-[#f7e7df] text-[#b66d55]" : "bg-[#edf2ed] text-forest",

    confirm: isDanger
      ? "bg-[#b66d55] hover:bg-[#a45d47]"
      : "bg-forest hover:bg-[#1d3025]",
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-charcoal/40 px-4"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget && !isDisabled) {
          onClose();
        }
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={messageId}
        aria-busy={isLoading}
        tabIndex={-1}
        className="w-full max-w-[420px] border border-[#dedbd4] bg-soft-white shadow-xl outline-none"
      >
        {/* Header */}
        <div className="flex items-start justify-between border-b border-[#e8e5de] px-5 py-4">
          <div className="flex items-center gap-3">
            <span
              className={`flex h-9 w-9 shrink-0 items-center justify-center ${styles.icon}`}
            >
              <AlertTriangle size={18} aria-hidden="true" />
            </span>

            <h2 id={titleId} className="font-serif text-[20px] text-charcoal">
              {title}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            disabled={isDisabled}
            aria-label="Close dialog"
            className="mt-1 cursor-pointer text-warm-gray hover:text-charcoal disabled:cursor-not-allowed disabled:opacity-50"
          >
            <X size={18} aria-hidden="true" />
          </button>
        </div>

        {/* Body */}
        <div className="px-5 py-5">
          <p id={messageId} className="text-[13px] leading-6 text-warm-gray">
            {message}
          </p>
        </div>

        {/* Footer */}
        <div className="flex justify-end gap-3 border-t border-[#e8e5de] px-5 py-4">
          <button
            ref={cancelButtonRef}
            type="button"
            onClick={onClose}
            disabled={isDisabled}
            className="h-9 cursor-pointer border border-[#dedbd4] bg-white px-4 text-[12px] text-charcoal hover:bg-[#efeee8] disabled:cursor-not-allowed disabled:opacity-50"
          >
            {cancelText}
          </button>

          <button
            type="button"
            onClick={onConfirm}
            disabled={isDisabled}
            className={`flex h-9 min-w-[100px] items-center justify-center gap-2 px-4 text-[12px] font-medium cursor-pointer text-white transition-colors disabled:cursor-not-allowed disabled:opacity-70 ${styles.confirm}`}
          >
            {isLoading && (
              <span
                className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-white/30 border-t-white"
                aria-hidden="true"
              />
            )}

            {isLoading ? "Please wait..." : confirmText}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ConfirmDialog;
