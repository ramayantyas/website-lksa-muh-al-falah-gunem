export function Field({ label, children, hint }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-medium text-ink-800">{label}</span>
      {children}
      {hint ? <span className="mt-1 block text-xs text-slate-500">{hint}</span> : null}
    </label>
  );
}

export function Input(props) {
  return (
    <input
      {...props}
      className={`w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm outline-none focus:border-brand-400 focus:ring-2 focus:ring-brand-100 ${props.className || ""}`}
    />
  );
}

export function Textarea(props) {
  return (
    <textarea
      {...props}
      className={`w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm outline-none focus:border-brand-400 focus:ring-2 focus:ring-brand-100 ${props.className || ""}`}
    />
  );
}

export function Select(props) {
  return (
    <select
      {...props}
      className={`w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm outline-none focus:border-brand-400 focus:ring-2 focus:ring-brand-100 ${props.className || ""}`}
    />
  );
}

export function Btn({ variant = "primary", className = "", ...props }) {
  const styles = {
    primary: "bg-brand-500 text-white hover:bg-brand-600",
    outline: "border border-slate-200 bg-white text-ink-800 hover:bg-slate-50",
    danger: "bg-red-50 text-red-700 hover:bg-red-100",
  };
  return (
    <button
      {...props}
      className={`inline-flex items-center justify-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition disabled:opacity-60 ${styles[variant]} ${className}`}
    />
  );
}

export function Alert({ type = "error", children }) {
  const styles = {
    error: "bg-red-50 text-red-700",
    success: "bg-emerald-50 text-emerald-700",
    info: "bg-brand-50 text-brand-700",
  };
  return <div className={`rounded-xl px-4 py-3 text-sm ${styles[type]}`}>{children}</div>;
}

export function Card({ title, children, actions }) {
  return (
    <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-soft sm:p-6">
      {(title || actions) && (
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          {title ? <h2 className="text-lg font-semibold text-ink-800">{title}</h2> : <div />}
          {actions}
        </div>
      )}
      {children}
    </div>
  );
}
