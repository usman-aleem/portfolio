import { useEffect, useState } from "react";

// Returns the href ("#about") of the section currently in the middle of the screen.
export default function useScrollSpy(hrefs) {
  const [active, setActive] = useState("");

  useEffect(() => {
    const sections = hrefs
      .map((href) => document.querySelector(href))
      .filter(Boolean);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(`#${entry.target.id}`);
        });
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, [hrefs]);

  return active;
}
