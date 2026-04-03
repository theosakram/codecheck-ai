import { useState } from "react";

const KEY = "codecheck_openrouter_key";

export function useApiKey() {
  const [apiKey, setApiKey] = useState<string>(() =>
    typeof window !== "undefined" ? (localStorage.getItem(KEY) ?? "") : "",
  );

  const saveKey = (key: string) => {
    localStorage.setItem(KEY, key);
    setApiKey(key);
  };

  const clearKey = () => {
    localStorage.removeItem(KEY);
    setApiKey("");
  };

  return { apiKey, saveKey, clearKey };
}
