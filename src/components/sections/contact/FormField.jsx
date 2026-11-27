const BASE =
  "w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-snow placeholder:text-haze outline-none transition-all duration-300 focus:border-brand-cyan/60 focus:bg-white/[0.06] focus:shadow-glow-cyan";

const FormField = ({ label, id, textarea = false, ...props }) => (
  <label htmlFor={id} className="block text-left">
    <span className="mb-1.5 block font-mono text-[11px] uppercase tracking-widest text-haze">
      {label}
    </span>
    {textarea ? (
      <textarea id={id} rows={5} className={`${BASE} resize-none`} {...props} />
    ) : (
      <input id={id} className={BASE} {...props} />
    )}
  </label>
);

export default FormField;
