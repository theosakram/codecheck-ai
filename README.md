# codecheck-ai

Instant AI-powered code review in the browser. Paste your code, pick a model, get structured feedback on bugs, performance, readability, and security — streamed token by token.

Built as a personal project to showcase AI integration, streaming UIs, and clean developer tooling.

![codecheck screenshot](./public/screenshot.png)

## Features

- Structured review with severity levels (critical, warnings, suggestions)
- Streaming response — feedback appears as it's generated
- Multi-model support via OpenRouter (Claude, GPT-4o, Gemini, Deepseek)
- BYOK (bring your own key) — your API key never touches the server, stored in localStorage only
- Language-aware syntax highlighting via CodeMirror 6
- Light/dark mode

## Stack

- **Framework** — Next.js 16 (App Router)
- **Language** — TypeScript
- **Styling** — Tailwind CSS v4
- **UI** — shadcn/ui + Magic UI
- **Editor** — CodeMirror 6
- **AI** — OpenRouter API (streaming SSE)
- **Deployment** — Vercel

## Getting Started

```bash
bun install
bun dev
```

Open [http://localhost:3000](http://localhost:3000).

You'll need a free OpenRouter API key → [openrouter.ai/keys](https://openrouter.ai/keys)

Add it via the **Add key** button in the app. It's stored only in your browser's localStorage.

## How BYOK works

Your API key is:

1. Entered in the browser
2. Stored in `localStorage` — never in a database or environment variable
3. Sent as a request header to a Next.js Edge Route Handler on each review
4. Used in-memory to call OpenRouter, then discarded

The server never logs or persists your key.

## Project Structure

```

src/
├── app/
│   ├── page.tsx              # Main page
│   └── api/review/route.ts   # Edge route — proxies OpenRouter streaming
├── components/
│   ├── code-editor.tsx        # CodeMirror 6 wrapper
│   ├── review-panel.tsx       # Streaming markdown output
│   ├── api-key-dialog.tsx     # BYOK modal
│   ├── language-selector.tsx  # Language dropdown
│   └── model-selector.tsx     # Model dropdown
├── hooks/
│   ├── use-api-key.ts         # localStorage key management
│   └── use-code-review.ts     # Streaming fetch logic
└── lib/
└── constants.ts           # Languages, models, system prompt
```

## Author

**Theophany Sakra Muhammad** — Senior Frontend Engineer

[Portfolio](https://theosakram.vercel.app) · [LinkedIn](https://linkedin.com/in/theosakram) · [GitHub](https://github.com/theosakram)
