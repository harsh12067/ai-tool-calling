'use client';

import React from 'react';
import SeoToolUi from './tools/seo-tool-ui';
import LeadToolUi from './tools/lead-tool-ui';

interface ToolRendererProps {
  toolInvocation: {
    toolCallId: string;
    toolName: string;
    args: any;
    state: 'partial-call' | 'input-streaming' | 'call' | 'result';
    result?: any;
  };
  onRetry?: () => void;
}

export default function ToolRenderer({ toolInvocation, onRetry }: ToolRendererProps) {
  const { toolName, state, args, result } = toolInvocation;

  // Route to the corresponding tool UI
  if (toolName === 'analyzeWebsite') {
    return (
      <SeoToolUi
        state={state}
        args={args}
        result={result}
        onRetry={onRetry}
      />
    );
  }

  if (toolName === 'scoreLead') {
    return (
      <LeadToolUi
        state={state}
        args={args}
        result={result}
        onRetry={onRetry}
      />
    );
  }

  // Fallback for any unknown tool calls
  return (
    <div className="p-4 bg-zinc-950/80 border border-zinc-800 rounded-xl text-left my-4 text-xs font-mono">
      <span className="text-zinc-500 uppercase tracking-wider block mb-1">Unknown Tool Called: {toolName}</span>
      <div className="text-zinc-400">
        <div>State: <span className="text-amber-400">{state}</span></div>
        <pre className="mt-2 text-zinc-500 overflow-x-auto text-[10px]">
          {JSON.stringify({ args, result }, null, 2)}
        </pre>
      </div>
    </div>
  );
}
