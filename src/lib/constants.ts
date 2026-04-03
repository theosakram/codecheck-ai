export const LANGUAGES = [
  { label: "TypeScript", value: "typescript" },
  { label: "JavaScript", value: "javascript" },
  { label: "Python", value: "python" },
  { label: "Rust", value: "rust" },
  { label: "Go", value: "go" },
  { label: "CSS", value: "css" },
  { label: "HTML", value: "html" },
  { label: "SQL", value: "sql" },
] as const;

export type Language = (typeof LANGUAGES)[number]["value"];

export const MODELS = [
  { label: "Claude Haiku 3.5", value: "anthropic/claude-haiku-4-5" },
  { label: "Claude Sonnet 4", value: "anthropic/claude-sonnet-4-5" },
  { label: "GPT-4o Mini", value: "openai/gpt-4o-mini" },
  { label: "GPT-4o", value: "openai/gpt-4o" },
  { label: "Gemini Flash 2.0", value: "google/gemini-flash-2.0" },
  { label: "Deepseek R1", value: "deepseek/deepseek-r1" },
] as const;

export type Model = (typeof MODELS)[number]["value"];

export const REVIEW_SYSTEM_PROMPT = `You are an expert senior software engineer doing a structured code review.

Analyze the provided code and return a review in this EXACT markdown format:

## Overall Score
X/10 — one sentence summary

## Issues

### 🔴 Critical
- **[Line N]** Description of bug or critical issue

### 🟡 Warnings  
- **[Line N]** Description of code smell or potential issue

### 🟢 Suggestions
- **[Line N]** Description of improvement or style tip

## Summary
2-3 sentences on overall code quality and what to focus on.

Be specific, reference line numbers when possible, be direct. No fluff.`;
