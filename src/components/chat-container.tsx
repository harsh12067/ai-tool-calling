'use client';

import React, { useRef, useEffect, useState } from 'react';
import { useChat } from '@ai-sdk/react';
import { Terminal, ShieldAlert, Cpu, Sparkles, HelpCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import ChatMessage from './chat-message';
import ChatInput from './chat-input';

export default function ChatContainer() {
  const [input, setInput] = useState('');
  const { messages, sendMessage, status, regenerate, setMessages } = useChat();

  const isLoading = status === 'streaming' || status === 'submitted';

  const handleFormSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;
    sendMessage({ text: input });
    setInput('');
  };

  const scrollRef = useRef<HTMLDivElement>(null);

  // Auto Scroll to bottom on new message / stream
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isLoading]);

  const handleSelectTemplate = (prompt: string) => {
    setInput(prompt);
  };

  const handleReset = () => {
    setMessages([]);
    setInput('');
  };

  return (
    <div className="flex-1 flex flex-col h-screen bg-[#09090b] text-zinc-100 overflow-hidden relative">
      {/* Background radial glow */}
      <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] rounded-full bg-indigo-500/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-violet-600/5 blur-[100px] pointer-events-none" />

      {/* Header */}
      <header className="flex-shrink-0 flex items-center justify-between px-6 py-4 border-b border-zinc-900 bg-zinc-950/40 backdrop-blur-md z-10">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center border border-indigo-400/20 text-white shadow-md shadow-indigo-600/10">
            <Cpu className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-sm font-bold tracking-tight text-zinc-100 flex items-center gap-1.5">
              <span>Antigravity Tool-Calling Capstone</span>
            </h1>
            <p className="text-[10px] text-zinc-400 flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              <span>Next.js 15 · Vercel AI SDK</span>
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={handleReset}
            className="text-xs px-3 py-1.5 rounded-lg border border-zinc-800 bg-zinc-900/60 hover:bg-zinc-800 text-zinc-400 hover:text-zinc-200 transition-colors shadow-sm"
          >
            Clear Thread
          </button>
          <div className="hidden sm:flex items-center gap-1.5 text-xs text-zinc-500 bg-zinc-900/40 border border-zinc-800/80 px-3 py-1.5 rounded-lg">
            <Terminal className="w-3.5 h-3.5 text-indigo-400" />
            <span>Sandbox Mode</span>
          </div>
        </div>
      </header>

      {/* Message Area */}
      <div className="flex-1 overflow-y-auto px-4 py-6 md:px-8 space-y-6">
        <div className="max-w-4xl mx-auto min-h-full flex flex-col">
          {messages.length === 0 ? (
            /* Splash / Welcome Screen */
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="my-auto py-12 text-center max-w-2xl mx-auto space-y-8 select-none"
            >
              <div className="inline-flex p-4 rounded-3xl bg-zinc-900/40 border border-zinc-800 shadow-2xl relative">
                <div className="absolute inset-0 rounded-3xl bg-indigo-500/10 blur-xl animate-pulse" />
                <Sparkles className="w-10 h-10 text-indigo-400 relative z-10" />
              </div>

              <div className="space-y-3">
                <h2 className="text-2xl font-extrabold tracking-tight bg-gradient-to-r from-zinc-100 via-indigo-100 to-indigo-300 bg-clip-text text-transparent">
                  Generative UI Tool-Calling
                </h2>
                <p className="text-sm text-zinc-400 leading-relaxed">
                  Experience a complete server-side AI tool lifecycle. Ask the model to analyze metadata of any URL or score sales leads, and watch it stream through 4 distinct rendering states:
                </p>
              </div>

              {/* State Machine Legend */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-left">
                <div className="p-3 rounded-xl border border-zinc-850 bg-zinc-900/20 backdrop-blur-sm">
                  <span className="text-[10px] uppercase font-bold tracking-wider text-indigo-400 block mb-1">State 1</span>
                  <h4 className="text-xs font-semibold text-zinc-200">Input Streaming</h4>
                  <p className="text-[10px] text-zinc-500 mt-1">Skeleton loaders pulse while AI generates arguments.</p>
                </div>
                <div className="p-3 rounded-xl border border-zinc-850 bg-zinc-900/20 backdrop-blur-sm">
                  <span className="text-[10px] uppercase font-bold tracking-wider text-purple-400 block mb-1">State 2</span>
                  <h4 className="text-xs font-semibold text-zinc-200">Input Available</h4>
                  <p className="text-[10px] text-zinc-500 mt-1">Preview parameters and display a waiting indicator.</p>
                </div>
                <div className="p-3 rounded-xl border border-zinc-850 bg-zinc-900/20 backdrop-blur-sm">
                  <span className="text-[10px] uppercase font-bold tracking-wider text-emerald-400 block mb-1">State 3</span>
                  <h4 className="text-xs font-semibold text-zinc-200">Output Success</h4>
                  <p className="text-[10px] text-zinc-500 mt-1">Render verified result as a rich, premium React dashboard.</p>
                </div>
                <div className="p-3 rounded-xl border border-zinc-850 bg-zinc-900/20 backdrop-blur-sm">
                  <span className="text-[10px] uppercase font-bold tracking-wider text-rose-400 block mb-1">State 4</span>
                  <h4 className="text-xs font-semibold text-zinc-200">Output Error</h4>
                  <p className="text-[10px] text-zinc-500 mt-1">Soft error panels show diagnostics with full retry flow.</p>
                </div>
              </div>

              {/* Notice */}
              <div className="p-3.5 rounded-xl border border-zinc-850 bg-zinc-900/10 text-left flex items-start gap-3 max-w-lg mx-auto">
                <HelpCircle className="w-4 h-4 text-indigo-400 flex-shrink-0 mt-0.5" />
                <p className="text-[11px] text-zinc-400 leading-normal">
                  <strong>How to run:</strong> Use the suggestions below to trigger either tool flow. If you want to connect to a live API, simply write your key in a `.env.local` file as `GOOGLE_GENERATIVE_AI_API_KEY`.
                </p>
              </div>
            </motion.div>
          ) : (
            /* Message Thread */
            <div className="w-full flex-1 flex flex-col justify-end">
              <AnimatePresence initial={false}>
                {messages.map((message) => (
                  <motion.div
                    key={message.id}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <ChatMessage
                      message={message}
                      onRetry={regenerate}
                    />
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          )}
          {/* Scroll Target */}
          <div ref={scrollRef} className="h-2" />
        </div>
      </div>

      {/* Input Area */}
      <footer className="flex-shrink-0 py-6 bg-gradient-to-t from-zinc-950 via-zinc-950/90 to-transparent border-t border-zinc-900/40 backdrop-blur-sm z-10">
        <ChatInput
          input={input}
          setInput={setInput}
          onSubmit={handleFormSubmit}
          isLoading={isLoading}
          onSelectTemplate={handleSelectTemplate}
        />
      </footer>
    </div>
  );
}
