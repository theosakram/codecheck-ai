"use client";

import ReactMarkdown from "react-markdown";
import { cn } from "@/lib/utils";

interface ReviewPanelProps {
  review: string;
  isLoading: boolean;
  error: string | null;
}

export function ReviewPanel({ review, isLoading, error }: ReviewPanelProps) {
  if (error) {
    return (
      <div className="flex flex-col items-center justify-center h-full gap-2 px-8 text-center">
        <div className="w-10 h-10 rounded-xl bg-destructive/10 flex items-center justify-center">
          <span className="text-destructive text-sm font-medium">!</span>
        </div>
        <p className="text-sm text-destructive">{error}</p>
      </div>
    );
  }

  if (!review) {
    return (
      <div className="flex flex-col items-center justify-center h-full gap-2 text-center px-8">
        <p className="text-sm text-muted-foreground">
          Paste code and hit{" "}
          <span className="font-medium text-foreground">Review</span>
        </p>
        <p className="text-xs text-muted-foreground/60">
          Get scored feedback on bugs, performance, and style
        </p>
      </div>
    );
  }

  return (
    <div
      className={cn(
        "h-full overflow-y-auto px-5 py-4",
        "prose prose-sm dark:prose-invert max-w-none",
        "[&_h2]:text-sm [&_h2]:font-semibold [&_h2]:mt-5 [&_h2]:mb-2 [&_h2]:text-foreground",
        "[&_h3]:text-xs [&_h3]:font-medium [&_h3]:mt-3 [&_h3]:mb-1.5 [&_h3]:text-muted-foreground [&_h3]:uppercase [&_h3]:tracking-wide",
        "[&_ul]:space-y-1.5 [&_li]:text-sm [&_li]:text-foreground/90",
        "[&_strong]:font-medium [&_strong]:text-foreground",
        "[&_p]:text-sm [&_p]:text-foreground/90 [&_p]:leading-relaxed",
        "[&_hr]:border-border [&_hr]:my-4",
        isLoading && "opacity-75",
      )}
    >
      <ReactMarkdown>{review}</ReactMarkdown>
    </div>
  );
}
