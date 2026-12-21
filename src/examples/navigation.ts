import { useEffect, useState } from "react";

/**
 * Minimal client-side navigation for the example pages.
 * Figma prototype "navigate to" interactions map to `navigate("/path")`.
 */
const NAVIGATE_EVENT = "sds:navigate";

export function navigate(path: string) {
  window.history.pushState({}, "", path);
  window.dispatchEvent(new Event(NAVIGATE_EVENT));
  window.scrollTo({ top: 0 });
}

export function usePath() {
  const [path, setPath] = useState(window.location.pathname);
  useEffect(() => {
    const update = () => setPath(window.location.pathname);
    window.addEventListener(NAVIGATE_EVENT, update);
    window.addEventListener("popstate", update);
    return () => {
      window.removeEventListener(NAVIGATE_EVENT, update);
      window.removeEventListener("popstate", update);
    };
  }, []);
  return path;
}
