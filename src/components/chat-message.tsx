'use client';

import React from 'react';
import { User, Sparkles } from 'lucide-react';
import ToolRenderer from './tool-renderer';

interface MessageProps {
  message: {
    id: string;
    role: 'user' | 'assistant' | 'system' | 'data';
    content?: string;
    toolInvocations?: Array<{
      toolCallId: string;
      toolName: string;
      args: any;
      state: 'partial-call' | 'input-streaming' | 'call' | 'result';
      result?: any;
    }>;
  };
  onRetry?: () => void;
}

export default function ChatMessage({ message, onRetry }: MessageProps) {
  const isUser = message.role === 'user';

  return (
    <div className={`flex w-full gap-3 ${isUser ? 'justify-end' : 'justify-start'} mb-6`}>
      {/* Assistant Avatar */}
      {!isUser && (
        <div className="flex-shrink-0 w-8 h-8 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center border border-indigo-400/20 text-white shadow-lg shadow-indigo-500/10">
          <Sparkles className="w-4 h-4" />
        </div>
      )}

      <div className={`flex flex-col gap-2 max-w-[85%] sm:max-w-[75%]`}>
        {/* Content Bubble */}
        {message.content && (
          <div
            className={`text-sm leading-relaxed px-4 py-3 rounded-2xl shadow-md ${
              isUser
                ? 'bg-indigo-600 border border-indigo-500/20 text-zinc-100 rounded-tr-sm self-end'
                : 'bg-zinc-900/60 border border-zinc-800/80 text-zinc-200 rounded-tl-sm backdrop-blur-sm'
            }`}
          >
            {/* Simple paragraph/line break rendering */}
            <p className="whitespace-pre-wrap">{message.content}</p>
          </div>
        )}

        {/* Tool Invocations Rendering */}
        {!isUser && message.toolInvocations && message.toolInvocations.length > 0 && (
          <div className="w-full">
            {message.toolInvocations.map((toolInvocation) => (
              <ToolRenderer
                key={toolInvocation.toolCallId}
                toolInvocation={toolInvocation}
                onRetry={onRetry}
              />
            ))}
          </div>
        )}
      </div>

      {/* User Avatar */}
      {isUser && (
        <div className="flex-shrink-0 w-8 h-8 rounded-xl bg-zinc-800 border border-zinc-700 flex items-center justify-center text-zinc-300 shadow-md">
          <User className="w-4.5 h-4.5" />
        </div>
      )}
    </div>
  );
}
