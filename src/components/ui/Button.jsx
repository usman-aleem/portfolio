import Magnetic from "./Magnetic";

const VARIANTS = {
  primary:
    "bg-brand-gradient text-ink-950 font-semibold shadow-glow hover:shadow-glow-cyan",
  ghost:
    "border border-white/15 text-snow hover:border-brand-cyan/60 hover:bg-white/5",
  solid: "bg-snow text-ink-950 font-semibold hover:bg-white",
};

const Button = ({ href, variant = "primary", children, external = false, download, icon: Icon }) => (
  <Magnetic>
    <a
      href={href}
      download={download}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={`group inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium transition-all duration-300 active:scale-95 ${VARIANTS[variant]}`}
    >
      {children}
      {Icon && (
        <Icon className="text-base transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      )}
    </a>
  </Magnetic>
);

export default Button;
