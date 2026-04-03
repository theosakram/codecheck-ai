"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { KeyRound, Play, RotateCcw, Zap } from "lucide-react";
import { CodeEditor } from "@/components/code-editor";
import { ReviewPanel } from "@/components/review-panel";
import { ApiKeyDialog } from "@/components/api-key-dialog";
import { LanguageSelector } from "@/components/language-selector";
import { ModelSelector } from "@/components/model-selector";
import { useApiKey } from "@/hooks/use-api-key";
import { useCodeReview } from "@/hooks/use-code-review";
import type { Language, Model } from "@/lib/constants";
import { MODELS } from "@/lib/constants";
import { cn } from "@/lib/utils";
import { BorderBeam } from "@/components/ui/border-beam";
import { AnimatedThemeToggler } from "@/components/ui/animated-theme-toggler";
import { ErrorBoundary } from "@/components/error-boundary";
import { useCallback } from "react";
import { CopyButton } from "@/components/copy-button";
import { useKeyboardShortcut } from "@/hooks/use-keyboard-shortcut";
import { SAMPLES } from "@/lib/samples";
import { Sparkles } from "lucide-react";

export default function Home() {
  const [code, setCode] = useState("");
  const [language, setLanguage] = useState<Language>("typescript");
  const [model, setModel] = useState<Model>(MODELS[0].value);
  const [showKeyDialog, setShowKeyDialog] = useState(false);

  const { apiKey, saveKey } = useApiKey();
  const { review, isLoading, error, submitReview, reset } = useCodeReview({
    apiKey,
  });

  const handleReset = () => {
    setCode("");
    reset();
  };
  const handleSaveKey = (key: string) => {
    saveKey(key);
    setShowKeyDialog(false);
  };
  const noKey = !apiKey;

  const handleReview = useCallback(
    () => submitReview(code, language, model),
    [code, language, model, submitReview],
  );

  useKeyboardShortcut("Enter", handleReview, {
    meta: true,
    disabled: isLoading || !code.trim() || noKey,
  });

  const loadSample = () => {
    const sample = SAMPLES[language];
    if (sample) setCode(sample.code);
  };

  return (
    <main className="flex flex-col h-screen bg-background text-foreground overflow-hidden">
      {/* Header */}
      <header className="flex items-center justify-between px-5 h-14 border-b shrink-0 bg-background/80 backdrop-blur-sm">
        {/* Logo */}
        <div className="flex items-center gap-2.5">
          <div className="flex items-center justify-center w-7 h-7 rounded-md bg-primary">
            <Zap className="w-3.5 h-3.5 text-primary-foreground fill-primary-foreground" />
          </div>
          <span className="font-semibold text-base tracking-tight">
            codecheck
          </span>
          <span className="text-[10px] font-medium px-1.5 py-0.5 rounded-full bg-muted text-muted-foreground border border-border">
            AI
          </span>
        </div>

        {/* Controls */}
        <div className="flex items-center gap-1.5">
          <ModelSelector value={model} onChange={setModel} />
          <LanguageSelector value={language} onChange={setLanguage} />
          <AnimatedThemeToggler />

          <div className="w-px h-5 bg-border mx-1" />

          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShowKeyDialog(true)}
                className={cn(
                  "h-8 px-3 text-xs gap-1.5",
                  noKey
                    ? "text-primary border border-primary/30 bg-primary/5 hover:bg-primary/10"
                    : "text-muted-foreground",
                )}
              >
                <KeyRound className="w-3 h-3" />
                {noKey ? "Add key" : "Key"}
              </Button>
            </TooltipTrigger>
            <TooltipContent side="bottom">
              {noKey ? "Add your OpenRouter API key" : "Change API key"}
            </TooltipContent>
          </Tooltip>

          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8 text-muted-foreground"
                onClick={handleReset}
                disabled={isLoading}
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </Button>
            </TooltipTrigger>
            <TooltipContent side="bottom">Reset</TooltipContent>
          </Tooltip>

          <Tooltip>
            <TooltipTrigger asChild>
              <span>
                <Button
                  onClick={handleReview}
                  disabled={isLoading || !code.trim() || noKey}
                  size="sm"
                  className="h-8 px-4 text-xs gap-1.5 font-medium"
                  title="Review code (⌘+Enter)"
                >
                  <Play className="w-3 h-3 fill-current" />
                  {isLoading ? "Reviewing…" : "Review"}
                </Button>
              </span>
            </TooltipTrigger>
            {noKey && (
              <TooltipContent side="bottom">
                Add your API key first
              </TooltipContent>
            )}
          </Tooltip>
        </div>
      </header>

      {/* Main split */}
      <div className="flex flex-1 overflow-hidden">
        {/* Editor pane */}
        <div className="relative flex flex-col flex-1 overflow-hidden border-r border-border">
          {/* Pane header */}
          <div className="flex items-center justify-between px-4 h-9 border-b border-border bg-muted/30 shrink-0">
            <span className="text-[11px] font-medium text-muted-foreground uppercase tracking-widest">
              Editor
            </span>
            <div className="flex items-center gap-2">
              {code ? (
                <span className="text-[11px] text-muted-foreground tabular-nums">
                  {code.split("\n").length} lines · {code.length} chars
                </span>
              ) : (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={loadSample}
                  className="h-6 px-2 text-[11px] gap-1 text-muted-foreground hover:text-foreground"
                >
                  <Sparkles className="w-3 h-3" />
                  Try example
                </Button>
              )}
            </div>
          </div>

          <div className="relative flex-1 overflow-hidden">
            <ErrorBoundary>
              <CodeEditor value={code} onChange={setCode} language={language} />
            </ErrorBoundary>
            {!code && (
              <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none gap-3">
                <div className="flex flex-col items-center gap-1.5">
                  <p className="text-sm text-muted-foreground">
                    Paste your code to get started
                  </p>
                  <p className="text-xs text-muted-foreground/60">
                    Supports TS, JS, Python, Rust, Go, CSS, HTML, SQL
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Review pane */}
        <div className="relative flex flex-col w-[44%] overflow-hidden bg-background">
          {/* Pane header */}
          <div className="flex items-center justify-between px-4 h-9 border-b border-border bg-muted/30 shrink-0">
            <span className="text-[11px] font-medium text-muted-foreground uppercase tracking-widest">
              Review
            </span>
            <div className="flex items-center gap-1">
              {review && !isLoading && (
                <>
                  <CopyButton text={review} />
                  <span className="text-[11px] text-primary font-medium ml-1">
                    Done
                  </span>
                </>
              )}
              {isLoading && (
                <span className="flex items-center gap-1.5 text-[11px] text-muted-foreground">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
                  Analyzing
                </span>
              )}
            </div>
          </div>

          <div className="flex-1 overflow-hidden relative">
            <BorderBeam
              size={300}
              duration={10}
              colorFrom="var(--primary)"
              colorTo="var(--primary)"
            />
            {noKey && !review ? (
              <div className="flex flex-col items-center justify-center h-full gap-4">
                <div className="flex flex-col items-center gap-2 text-center px-8">
                  <div className="w-10 h-10 rounded-xl bg-muted flex items-center justify-center mb-1">
                    <KeyRound className="w-4 h-4 text-muted-foreground" />
                  </div>
                  <p className="text-sm font-medium text-foreground">
                    No API key set
                  </p>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    Add your free OpenRouter key to start reviewing code with AI
                  </p>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setShowKeyDialog(true)}
                  className="h-8 px-4 text-xs gap-1.5"
                >
                  <KeyRound className="w-3 h-3" />
                  Add key
                </Button>
              </div>
            ) : (
              <ReviewPanel
                review={review}
                isLoading={isLoading}
                error={error}
              />
            )}
          </div>
        </div>
      </div>

      <ApiKeyDialog
        open={showKeyDialog}
        onSave={handleSaveKey}
        onDismiss={() => setShowKeyDialog(false)}
      />
    </main>
  );
}
