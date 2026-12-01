// Peças visuais compartilhadas do tema preto e branco do Tasklink

export const btnPrimary =
  "cursor-pointer rounded-xl bg-tl-tx px-5 py-3 text-sm font-semibold text-tl-bg transition hover:opacity-90 active:scale-95 disabled:cursor-not-allowed disabled:opacity-50";

export const btnOutline =
  "cursor-pointer rounded-xl border border-tl-bd px-4 py-2.5 text-sm font-medium text-tl-tx transition hover:bg-tl-s2 active:scale-95";

export const inputClass =
  "h-11 w-full rounded-xl border border-tl-bd bg-tl-sf px-3.5 text-sm text-tl-tx outline-none transition placeholder:text-tl-mu focus:border-tl-tx";

export function Card({ className = "", children }) {
  return (
    <section
      className={`rounded-2xl border border-tl-bd bg-tl-sf p-5 ${className}`}
    >
      {children}
    </section>
  );
}

export function SectionTitle({ children, action, onAction }) {
  return (
    <header className="mb-3.5 flex items-center justify-between gap-3">
      <h2 className="font-semibold">{children}</h2>

      {action && (
        <button
          type="button"
          onClick={onAction}
          className="cursor-pointer text-xs font-medium text-tl-mu transition hover:text-tl-tx"
        >
          {action}
        </button>
      )}
    </header>
  );
}

export function Chip({ active = false, onClick, children }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`cursor-pointer rounded-[10px] border px-4 py-2 text-[13px] transition active:scale-95 ${
        active
          ? "border-tl-tx bg-tl-tx text-tl-bg"
          : "border-tl-bd text-tl-mu hover:text-tl-tx"
      }`}
    >
      {children}
    </button>
  );
}

const tagVariants = {
  default: "border-tl-bd text-tl-mu",
  filled: "border-tl-tx bg-tl-tx text-tl-bg",
  dashed: "border-dashed border-tl-tx text-tl-tx",
};

export function Tag({ variant = "default", className = "", children }) {
  return (
    <span
      className={`inline-flex whitespace-nowrap rounded-full border px-2.5 py-0.5 text-[11px] ${tagVariants[variant]} ${className}`}
    >
      {children}
    </span>
  );
}

export function ProgressBar({ value = 0, label }) {
  const progress = Math.min(Math.max(Number(value) || 0, 0), 100);

  return (
    <div
      className="h-1.5 w-full overflow-hidden rounded-full bg-tl-bd"
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={progress}
    >
      <div
        className="h-full rounded-full bg-tl-tx transition-all duration-500"
        style={{ width: `${progress}%` }}
      />
    </div>
  );
}

export function Field({ label, htmlFor, children }) {
  return (
    <div>
      <label htmlFor={htmlFor} className="mb-1.5 block text-xs text-tl-mu">
        {label}
      </label>

      {children}
    </div>
  );
}
