"use client";

import { useChat } from "@ai-sdk/react";
import { lastAssistantMessageIsCompleteWithApprovalResponses } from "ai";
import { useState } from "react";
import type { AddReviewInput } from "@/lib/agent/catalog";
const SUGGESTIONS = [
  "Books by Martin Wickramasinghe under Rs. 1500",
  "What do readers say about Madol Doova?",
  "Recommend a book rated 4+",
];

// Label for each tool chip: [while running, when done]
const TOOL_LABELS: Record<string, [string, string]> = {
  "tool-searchBooks": ["Searching books…", "Searched books"],
  "tool-getBookDetails": ["Looking up book details…", "Looked up book details"],
  "tool-addReview": ["Adding review…", "Review added"],
};

export default function Chat() {
  const [input, setInput] = useState("");
  const { messages, sendMessage, status, error, addToolApprovalResponse } = useChat({
    sendAutomaticallyWhen: lastAssistantMessageIsCompleteWithApprovalResponses,
  });

  const isBusy = status === "submitted" || status === "streaming";

  function send(text: string) {
    if (!text.trim() || isBusy) return;
    sendMessage({ text });
    setInput("");
  }

  return (
    <div className="mt-6 flex min-h-0 flex-1 flex-col rounded-xl border border-stone-200 bg-white shadow-sm">
      {/* Messages */}
      <div className="flex-1 space-y-4 overflow-y-auto p-5">
        {/* Empty state + suggestions */}
        {messages.length === 0 && (
          <div className="py-10 text-center">
            <p className="font-medium">What would you like to know?</p>
            <div className="mt-4 flex flex-wrap justify-center gap-2">
              {SUGGESTIONS.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => send(s)}
                  className="rounded-full border border-stone-300 px-3 py-1.5 text-sm text-stone-700 hover:bg-stone-100"
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        )}

        {messages.map((m) => (
          <div key={m.id} className={m.role === "user" ? "flex justify-end" : "flex justify-start"}>
            <div className="max-w-[80%] space-y-2">
              {m.parts.map((part, i) => {
                const key = `${m.id}-${i}`;

                // 1. Text parts
                if (part.type === "text") {
                  return m.role === "user" ? (
                    <div key={key} className="rounded-2xl rounded-br-sm bg-stone-900 px-4 py-2 text-white">
                      {part.text}
                    </div>
                  ) : (
                    <div key={key} className="whitespace-pre-wrap rounded-2xl rounded-bl-sm bg-stone-100 px-4 py-2 text-stone-800">
                      {part.text}
                    </div>
                  );
                }
                // Approval card for addReview
if (part.type === "tool-addReview" && part.state === "approval-requested") {
    const r = part.input as AddReviewInput;
  return (
    <div key={key} className="rounded-xl border border-amber-200 bg-amber-50 p-4">
      <p className="text-sm font-medium text-amber-800">Add this review?</p>
      <div className="mt-2 rounded-lg bg-white p-3">
        <div className="flex items-center justify-between">
          <span className="font-medium">{r.name}</span>
          <span className="text-sm text-amber-600">{"★".repeat(r.rating)}</span>
        </div>
        <p className="mt-1 text-sm text-stone-700">{r.comment}</p>
        <p className="mt-1 text-xs text-stone-400">Book: {r.bookId}</p>
      </div>
      <div className="mt-3 flex gap-2">
        <button type="button"
          onClick={() => addToolApprovalResponse({ id: part.approval.id, approved: true })}
          className="rounded-lg bg-stone-900 px-4 py-1.5 text-sm font-medium text-white hover:bg-stone-700">
          Approve
        </button>
        <button type="button"
          onClick={() => addToolApprovalResponse({ id: part.approval.id, approved: false })}
          className="rounded-lg border border-stone-300 px-4 py-1.5 text-sm text-stone-700 hover:bg-stone-100">
          Deny
        </button>
      </div>
    </div>
  );
}
if (part.type === "tool-addReview" && part.state === "output-denied") {
  return (
    <div key={key} className="mr-2 inline-flex rounded-full bg-stone-100 px-3 py-1 text-xs font-medium text-stone-600">
      ✕ Review not added
    </div>
  );
}
                
                // 2. Tool parts → status chip
                const labels = TOOL_LABELS[part.type];
                if (labels && "state" in part) {
                  if (part.state === "output-error") {
                    return (
                      <div key={key} className="mr-2 inline-flex rounded-full bg-red-50 px-3 py-1 text-xs font-medium text-red-700">
                        ✕ Tool failed
                      </div>
                    );
                  }
                  return part.state === "output-available" ? (
                    <div key={key} className="mr-2 inline-flex items-center gap-2 rounded-full bg-stone-100 px-3 py-1 text-xs font-medium text-stone-600">
                      ✓ {labels[1]}
                    </div>
                  ) : (
                    <div key={key} className="mr-2 inline-flex items-center gap-2 rounded-full bg-amber-50 px-3 py-1 text-xs font-medium text-amber-700">
                      <span className="h-2 w-2 animate-pulse rounded-full bg-amber-500" />
                      {labels[0]}
                    </div>
                  );
                }

                // 3. Anything else (step markers etc.) → render nothing
                return null;
              })}
            </div>
          </div>
        ))}

        {/* Thinking indicator: sent, but nothing streamed back yet */}
        {status === "submitted" && (
          <div className="flex justify-start">
            <div className="rounded-2xl rounded-bl-sm bg-stone-100 px-4 py-2 text-sm text-stone-500">
              Thinking…
            </div>
          </div>
        )}

        {/* Error */}
        {error && (
          <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-2 text-sm text-red-700">
            Something went wrong. Please try again.
          </div>
        )}
      </div>

      {/* Input */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          send(input);
        }}
        className="flex gap-2 border-t border-stone-200 p-4"
      >
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          type="text"
          placeholder="Ask about a book…"
          className="flex-1 rounded-lg border border-stone-300 px-3 py-2 outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-200"
        />
        <button
          disabled={isBusy || !input.trim()}
          type="submit"
          className="rounded-lg bg-stone-900 px-5 py-2 text-sm font-medium text-white hover:bg-stone-700 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {isBusy ? "…" : "Send"}
        </button>
      </form>
    </div>
  );
}
