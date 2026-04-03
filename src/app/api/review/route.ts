import { NextRequest } from "next/server";
import { REVIEW_SYSTEM_PROMPT } from "@/lib/constants";

export const runtime = "edge";

export async function POST(req: NextRequest) {
  const apiKey = req.headers.get("x-api-key");
  if (!apiKey)
    return Response.json({ message: "Missing API key" }, { status: 401 });

  const { code, language, model } = await req.json();
  if (!code?.trim())
    return Response.json({ message: "No code provided" }, { status: 400 });

  const res = await fetch("https://openrouter.ai/api/v1/chat/completions", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model,
      stream: true,
      messages: [
        { role: "system", content: REVIEW_SYSTEM_PROMPT },
        {
          role: "user",
          content: `Review this ${language} code:\n\n\`\`\`${language}\n${code}\n\`\`\``,
        },
      ],
    }),
  });

  if (!res.ok) {
    const err = await res.json();
    return Response.json(
      { message: err.error?.message ?? "OpenRouter error" },
      { status: res.status },
    );
  }

  // parse SSE and stream just the text back to client
  const encoder = new TextEncoder();
  const readable = new ReadableStream({
    async start(controller) {
      const reader = res.body!.getReader();
      const decoder = new TextDecoder();

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        const chunk = decoder.decode(value);
        for (const line of chunk.split("\n")) {
          const trimmed = line.replace(/^data: /, "").trim();
          if (!trimmed || trimmed === "[DONE]") continue;
          try {
            const json = JSON.parse(trimmed);
            const text = json.choices?.[0]?.delta?.content;
            if (text) controller.enqueue(encoder.encode(text));
          } catch {
            // skip malformed lines
          }
        }
      }
      controller.close();
    },
  });

  return new Response(readable, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
