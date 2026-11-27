const ShowcaseMetrics = ({ metrics }) => (
  <div className="mt-8 grid max-w-sm grid-cols-3 gap-4">
    {metrics.map((m) => (
      <div key={m.label}>
        <p className="gradient-text font-display text-xl font-semibold">{m.value}</p>
        <p className="mt-0.5 text-[11px] text-haze">{m.label}</p>
      </div>
    ))}
  </div>
);

export default ShowcaseMetrics;
