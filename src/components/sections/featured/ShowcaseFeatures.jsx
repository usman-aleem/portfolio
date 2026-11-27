const ShowcaseFeatures = ({ features }) => (
  <div className="mt-6 space-y-3">
    {features.map((f) => (
      <div key={f.label} className="flex gap-3 rounded-xl border border-white/[0.06] bg-white/[0.02] p-3.5">
        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-cyan" />
        <div>
          <p className="text-sm font-medium text-snow">{f.label}</p>
          <p className="mt-0.5 text-xs leading-relaxed text-haze">{f.detail}</p>
        </div>
      </div>
    ))}
  </div>
);

export default ShowcaseFeatures;
