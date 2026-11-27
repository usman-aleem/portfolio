const CommandItem = ({ command, active, onSelect, onHover }) => (
  <li role="option" aria-selected={active}>
    <button
      type="button"
      onClick={() => onSelect(command)}
      onMouseEnter={onHover}
      className={`flex w-full items-center justify-between rounded-xl px-4 py-3 text-left text-sm transition-colors ${
        active ? "bg-brand-violet/15 text-snow" : "text-mist"
      }`}
    >
      <span>{command.label}</span>
      <span className="font-mono text-[10px] uppercase tracking-widest text-haze">{command.hint}</span>
    </button>
  </li>
);

export default CommandItem;
