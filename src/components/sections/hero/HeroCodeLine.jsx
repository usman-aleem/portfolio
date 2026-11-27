const TOKEN_COLORS = {
  kw: "text-brand-violet",
  type: "text-brand-cyan",
  str: "text-brand-mint",
  fn: "text-brand-gold",
  plain: "text-snow/80",
};

const HeroCodeLine = ({ tokens, visible }) => (
  <div
    className="whitespace-pre transition-all duration-500"
    style={{ opacity: visible ? 1 : 0, transform: visible ? "none" : "translateX(-8px)" }}
  >
    {tokens.map(([text, type], i) => (
      <span key={i} className={TOKEN_COLORS[type]}>
        {text}
      </span>
    ))}
  </div>
);

export default HeroCodeLine;
