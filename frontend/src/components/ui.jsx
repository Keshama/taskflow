const field =
  'w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm focus:outline-2 focus:outline-emerald-500';

export function Button({ variant = 'primary', className = '', ...props }) {
  const styles = {
    primary: 'bg-emerald-600 text-white hover:bg-emerald-700',
    secondary: 'border border-slate-300 bg-white text-slate-700 hover:bg-slate-100',
    danger: 'bg-red-600 text-white hover:bg-red-700',
  };
  return (
    <button
      className={`rounded-lg px-4 py-2 text-sm font-medium disabled:opacity-50 ${styles[variant]} ${className}`}
      {...props}
    />
  );
}

function Field({ label, children }) {
  return (
    <label className="block space-y-1">
      <span className="text-sm font-medium text-slate-700">{label}</span>
      {children}
    </label>
  );
}

export function Input({ label, ...props }) {
  return (
    <Field label={label}>
      <input className={field} {...props} />
    </Field>
  );
}

export function Textarea({ label, ...props }) {
  return (
    <Field label={label}>
      <textarea className={field} rows={4} {...props} />
    </Field>
  );
}

export function Select({ label, options, placeholder, ...props }) {
  return (
    <Field label={label}>
      <select className={field} {...props}>
        {placeholder && <option value="">{placeholder}</option>}
        {Object.entries(options).map(([value, text]) => (
          <option key={value} value={value}>{text}</option>
        ))}
      </select>
    </Field>
  );
}

export function Card({ className = '', ...props }) {
  return <div className={`rounded-2xl border border-slate-200 bg-white p-5 ${className}`} {...props} />;
}

export function PageTitle({ title, children }) {
  return (
    <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
      <h1 className="text-2xl font-bold text-slate-900">{title}</h1>
      {children}
    </div>
  );
}