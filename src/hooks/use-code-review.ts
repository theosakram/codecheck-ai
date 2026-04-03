import { useState } from "react";
import type { Model } from "@/lib/constants";

interface UseCodeReviewOptions {
  apiKey: string;
}

export function useCodeReview({ apiKey }: UseCodeReviewOptions) {
  const [review, setReview] = useState<string>("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const submitReview = async (code: string, language: string, model: Model) => {
    if (!code.trim() || !apiKey) return;

    setIsLoading(true);
    setReview("");
    setError(null);

    try {
      const res = await fetch("/api/review", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-api-key": apiKey,
        },
        body: JSON.stringify({ code, language, model }),
      });

      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.message || "Review failed");
      }

      const reader = res.body?.getReader();
      const decoder = new TextDecoder();
      if (!reader) throw new Error("No response body");

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        setReview((prev) => prev + decoder.decode(value));
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setIsLoading(false);
    }
  };

  const reset = () => {
    setReview("");
    setError(null);
  };

  return { review, isLoading, error, submitReview, reset };
}
