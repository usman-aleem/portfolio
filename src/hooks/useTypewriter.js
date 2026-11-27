import { useEffect, useState } from "react";

// Types a word, pauses, deletes it, then moves to the next one.
export default function useTypewriter(words, { type = 70, erase = 35, hold = 1400 } = {}) {
  const [text, setText] = useState("");
  const [index, setIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const word = words[index % words.length];
    let delay = deleting ? erase : type;

    if (!deleting && text === word) delay = hold;
    if (deleting && text === "") delay = 350;

    const id = setTimeout(() => {
      if (!deleting && text === word) {
        setDeleting(true);
      } else if (deleting && text === "") {
        setDeleting(false);
        setIndex((i) => i + 1);
      } else {
        setText(
          deleting ? word.slice(0, text.length - 1) : word.slice(0, text.length + 1),
        );
      }
    }, delay);

    return () => clearTimeout(id);
  }, [text, deleting, index, words, type, erase, hold]);

  return text;
}
