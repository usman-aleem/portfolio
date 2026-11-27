import { useEffect, useState } from "react";

// Live profile + repos straight from the public GitHub API (no key needed).
export default function useGithub(username) {
  const [state, setState] = useState({ status: "loading", user: null, repos: [] });

  useEffect(() => {
    const ctrl = new AbortController();
    (async () => {
      try {
        const [u, r] = await Promise.all([
          fetch(`https://api.github.com/users/${username}`, { signal: ctrl.signal }),
          fetch(`https://api.github.com/users/${username}/repos?sort=pushed&per_page=30`, { signal: ctrl.signal }),
        ]);
        if (!u.ok || !r.ok) throw new Error("github request failed");
        const user = await u.json();
        const repos = (await r.json()).filter((repo) => !repo.fork);
        setState({ status: "ready", user, repos });
      } catch (err) {
        if (err.name !== "AbortError") setState({ status: "error", user: null, repos: [] });
      }
    })();
    return () => ctrl.abort();
  }, [username]);

  return state;
}
