import { PROFILE } from "../../../data/profile";
import useTypewriter from "../../../hooks/useTypewriter";

const TypingRole = () => {
  const text = useTypewriter(PROFILE.roles);
  return (
    <span className="mt-5 inline-flex h-8 items-center font-mono text-lg tracking-tight text-brand-cyan sm:text-xl">
      <span className="mr-2 text-brand-violet">&gt;</span>
      {text}
      <span className="ml-1 inline-block h-5 w-[3px] bg-brand-cyan animate-blink" />
    </span>
  );
};

export default TypingRole;
