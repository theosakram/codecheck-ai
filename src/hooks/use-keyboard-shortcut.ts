import { useEffect } from "react";

export function useKeyboardShortcut(
  key: string,
  callback: () => void,
  options: { meta?: boolean; ctrl?: boolean; disabled?: boolean } = {},
) {
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (options.disabled) return;
      const metaMatch = options.meta ? e.metaKey || e.ctrlKey : true;
      const ctrlMatch = options.ctrl ? e.ctrlKey : true;
      if (metaMatch && ctrlMatch && e.key === key) {
        e.preventDefault();
        callback();
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [key, callback, options.disabled, options.meta, options.ctrl]);
}
