"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { MessageSquare, Send, Sparkles, X } from "lucide-react";
import { getPathAIProvider, type ChatMessage } from "@/lib/pathai";
import { PATHAI_SUGGESTED_PROMPTS } from "@/lib/demo-data";
import { useReducedMotion } from "@/hooks/useReducedMotion";

interface PathAIChatboxProps {
  open: boolean;
  onToggle: (nextOpen: boolean) => void;
}

const WELCOME_MESSAGE: ChatMessage = {
  id: "welcome-1",
  role: "assistant",
  content:
    "Hi! Welcome to PlacePath. How can I help you with your placement journey today?",
  timestamp: "Now",
  isDemo: true,
};

export function PathAIChatbox({ open, onToggle }: PathAIChatboxProps) {
  const provider = useMemo(() => getPathAIProvider(), []);
  const reducedMotion = useReducedMotion();
  const [messages, setMessages] = useState<ChatMessage[]>([WELCOME_MESSAGE]);
  const [input, setInput] = useState("");
  const [isSending, setIsSending] = useState(false);

  const launcherRef = useRef<HTMLButtonElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const logEndRef = useRef<HTMLDivElement>(null);
  const wasOpen = useRef(false);
  const msgCounterRef = useRef(1);

  useEffect(() => {
    if (open) {
      wasOpen.current = true;
      const t = setTimeout(() => inputRef.current?.focus(), 40);
      return () => clearTimeout(t);
    } else if (wasOpen.current) {
      wasOpen.current = false;
      launcherRef.current?.focus();
    }
  }, [open]);

  useEffect(() => {
    logEndRef.current?.scrollIntoView({
      behavior: reducedMotion ? "auto" : "smooth",
    });
  }, [messages, reducedMotion]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onToggle(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onToggle]);

  const sendPrompt = async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || isSending) return;

    const userId = ++msgCounterRef.current;
    const userMsg: ChatMessage = {
      id: `user-${userId}`,
      role: "user",
      content: trimmed,
      timestamp: "Just now",
    };

    const nextHistory = [...messages, userMsg];
    setMessages(nextHistory);
    setInput("");
    setIsSending(true);

    try {
      const reply = await provider.sendMessage(trimmed, nextHistory);
      const aiId = ++msgCounterRef.current;
      const assistantMsg: ChatMessage = {
        id: `ai-${aiId}`,
        role: "assistant",
        content: reply,
        timestamp: "Just now",
        isDemo: provider.isDemo,
      };
      setMessages((prev) => [...prev, assistantMsg]);
    } finally {
      setIsSending(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void sendPrompt(input);
  };

  return (
    <div id="pathai" className="fixed right-4 bottom-4 z-40 sm:right-6 sm:bottom-6">
      <AnimatePresence>
        {open && (
          <motion.section
            role="dialog"
            aria-modal="false"
            aria-labelledby="pathai-title"
            initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 16, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.97 }}
            transition={{ duration: reducedMotion ? 0 : 0.2 }}
            className="glass-panel mb-3 flex h-[470px] w-[calc(100vw-2rem)] max-w-[380px] flex-col overflow-hidden rounded-2xl border border-[#258BFF]/40 shadow-[0_20px_60px_-15px_rgba(37,139,255,0.4)]"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-white/10 bg-gradient-to-r from-[#258BFF]/15 to-[#8855FF]/15 px-4 py-3">
              <div className="flex items-center gap-2.5">
                <div
                  className={`relative flex h-9 w-9 items-center justify-center rounded-xl border border-[#24D8FF]/40 bg-[#05091F] ${
                    reducedMotion ? "" : "animate-pulse"
                  }`}
                >
                  <Sparkles className="h-4 w-4 text-[#24D8FF]" aria-hidden="true" />
                </div>
                <div>
                  <h2 id="pathai-title" className="text-sm font-bold text-white">
                    PathAI
                  </h2>
                  <p className="text-[11px] italic text-[#AAB6D3]">
                    Your Personal Placement Assistant
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => onToggle(false)}
                aria-label="Close PathAI assistant"
                className="rounded-lg p-1.5 text-[#AAB6D3] hover:bg-white/10 hover:text-white cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Demo disclaimer banner */}
            <div className="border-b border-white/10 bg-[#05091F]/80 px-4 py-1.5 text-[11px] font-medium text-[#24D8FF]">
              Demo responses, not a live AI
            </div>

            {/* Message Log */}
            <div
              role="log"
              aria-live="polite"
              aria-label="PathAI conversation"
              className="flex-1 space-y-3 overflow-y-auto p-3.5"
            >
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${
                    msg.role === "user" ? "justify-end" : "justify-start"
                  }`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed whitespace-pre-line ${
                      msg.role === "user"
                        ? "bg-gradient-to-r from-[#258BFF] to-[#8855FF] text-white"
                        : "border border-white/10 bg-[#05091F]/80 text-[#FFFFFF]"
                    }`}
                  >
                    {msg.content}
                  </div>
                </div>
              ))}
              {isSending && (
                <div className="flex justify-start">
                  <div className="rounded-2xl border border-white/10 bg-[#05091F]/80 px-3.5 py-2 text-xs text-[#AAB6D3]">
                    PathAI is thinking...
                  </div>
                </div>
              )}
              <div ref={logEndRef} />
            </div>

            {/* Suggested Prompts */}
            <div className="flex flex-wrap gap-1.5 border-t border-white/10 bg-[#05091F]/60 px-3 py-2">
              {PATHAI_SUGGESTED_PROMPTS.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  onClick={() => void sendPrompt(prompt)}
                  disabled={isSending}
                  className="rounded-full border border-[#258BFF]/30 bg-[#0A1230]/90 px-2.5 py-1 text-[11px] text-[#AAB6D3] transition-colors hover:border-[#24D8FF]/60 hover:text-white disabled:opacity-50 cursor-pointer"
                >
                  {prompt}
                </button>
              ))}
            </div>

            {/* Input */}
            <form
              onSubmit={handleSubmit}
              className="flex items-center gap-2 border-t border-white/10 bg-[#05091F]/90 p-2.5"
            >
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask PathAI (demo)..."
                aria-label="Message PathAI"
                className="flex-1 rounded-xl border border-white/15 bg-[#0A1230] px-3 py-2 text-xs text-white placeholder:text-[#AAB6D3]/70 focus:border-[#24D8FF] focus:outline-none"
              />
              <button
                type="submit"
                disabled={isSending || !input.trim()}
                aria-label="Send message to PathAI"
                className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-r from-[#258BFF] to-[#8855FF] text-white transition-opacity hover:brightness-110 disabled:opacity-45 cursor-pointer"
              >
                <Send className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </form>
          </motion.section>
        )}
      </AnimatePresence>

      {/* Launcher Button */}
      <div className="flex justify-end">
        <button
          ref={launcherRef}
          type="button"
          onClick={() => onToggle(!open)}
          aria-expanded={open}
          aria-label={open ? "Close PathAI assistant" : "Open PathAI assistant"}
          className="inline-flex items-center gap-2.5 rounded-full border border-[#24D8FF]/45 bg-[#0A1230]/95 px-4 py-3 text-sm font-semibold text-white shadow-[0_10px_30px_-8px_rgba(37,139,255,0.6)] backdrop-blur-xl transition-transform hover:scale-[1.02] hover:border-[#24D8FF] cursor-pointer"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-r from-[#258BFF] to-[#8855FF]">
            {open ? (
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <MessageSquare className="h-3.5 w-3.5" aria-hidden="true" />
            )}
          </span>
          <span>PathAI</span>
        </button>
      </div>
    </div>
  );
}
