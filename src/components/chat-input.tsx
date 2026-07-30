'use client';

import React, { useState, useRef, useEffect } from 'react';
import { Send, Sparkles, AlertCircle } from 'lucide-react';

interface ChatInputProps {
  input: string;
  setInput: (value: string) => void;
  onSubmit: (e: React.FormEvent<HTMLFormElement>) => void;
  isLoading: boolean;
  onSelectTemplate: (text: string) => void;
}

const TEMPLATES = [
  {
    label: '🔍 Audit SEO (Vercel)',
    prompt: 'Analyze the SEO metadata of https://vercel.com',
    theme: 'border-emerald-500/20 text-emerald-400 hover:bg-emerald-500/10 hover:border-emerald-500/30',
  },
  {
    label: '📊 Score Lead (Stripe)',
    prompt: 'Score this enterprise lead: partner@stripe.com, company size 1000+, budget 120000',
    theme: 'border-violet-500/20 text-violet-400 hover:bg-violet-500/10 hover:border-violet-500/30',
  },
  {
    label: '⚠️ Test SEO Error',
    prompt: 'Perform an SEO audit on https://fail-crawler-error.org',
    theme: 'border-red-500/20 text-red-400 hover:bg-red-500/10 hover:border-red-500/30',
  },
  {
    label: '❌ Test Lead Error',
    prompt: 'Evaluate lead: error@database-crash.net',
    theme: 'border-amber-500/20 text-amber-400 hover:bg-amber-500/10 hover:border-amber-500/30',
  },
];

export default function ChatInput({ input, setInput, onSubmit, isLoading, onSelectTemplate }: ChatInputProps) {
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // Auto-resize input box height
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 180)}px`;
    }
  }, [input]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      if (input.trim() && !isLoading) {
        const form = e.currentTarget.form;
        if (form) {
          const submitEvent = new Event('submit', { cancelable: true, bubbles: true });
          form.dispatchEvent(submitEvent);
        }
      }
    }
  };

  return (
    <div className="w-full space-y-4">
      {/* Template Suggestions */}
      <div className="flex flex-wrap gap-2 justify-center max-w-4xl mx-auto px-4 select-none">
        {TEMPLATES.map((tpl, i) => (
          <button
            key={i}
            onClick={() => onSelectTemplate(tpl.prompt)}
            disabled={isLoading}
            className={`text-xs px-3 py-1.5 rounded-xl border bg-zinc-900/40 backdrop-blur-sm font-medium transition-all duration-200 shadow-sm ${tpl.theme} disabled:opacity-50 disabled:cursor-not-allowed`}
          >
            {tpl.label}
          </button>
        ))}
      </div>

      {/* Input Form Box */}
      <form onSubmit={onSubmit} className="max-w-4xl mx-auto px-4 relative">
        <div className="relative flex items-end w-full rounded-2xl border border-zinc-800 bg-zinc-900/60 backdrop-blur-md focus-within:border-indigo-500/50 shadow-2xl transition-all p-2 pl-3">
          <textarea
            ref={textareaRef}
            rows={1}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ask me to analyze a website URL, score a sales lead, or run diagnostic checks..."
            className="flex-1 bg-transparent text-sm text-zinc-100 placeholder-zinc-500 border-0 outline-none resize-none py-2 pr-12 focus:ring-0 max-h-[180px] min-h-[36px]"
            disabled={isLoading}
          />

          <div className="absolute right-3 bottom-3 flex items-center gap-2">
            <button
              type="submit"
              disabled={isLoading || !input.trim()}
              className="flex items-center justify-center w-8 h-8 rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:bg-zinc-800 text-white disabled:text-zinc-600 transition-all shadow-md shadow-indigo-600/10 cursor-pointer disabled:cursor-not-allowed"
            >
              {isLoading ? (
                <div className="w-3.5 h-3.5 border-2 border-zinc-600 border-t-zinc-200 rounded-full animate-spin" />
              ) : (
                <Send className="w-3.5 h-3.5" />
              )}
            </button>
          </div>
        </div>

        {/* Info/Warning footer */}
        <div className="flex items-center justify-between mt-2.5 px-2 text-[10px] text-zinc-500 select-none">
          <div className="flex items-center gap-1.5">
            <Sparkles className="w-3 h-3 text-indigo-400" />
            <span>AI Tool-Calling Mode Enabled</span>
          </div>
          <span>Shift + Enter for new line</span>
        </div>
      </form>
    </div>
  );
}
