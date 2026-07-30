'use client';

import React from 'react';
import { 
  Building2, 
  TrendingUp, 
  Mail, 
  DollarSign, 
  CheckCircle2, 
  AlertCircle,
  RefreshCw,
  Award,
  ChevronRight,
  ShieldCheck,
  ShieldAlert
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { LeadScoringResult } from '../../types';

interface LeadToolUiProps {
  state: 'input-streaming' | 'partial-call' | 'call' | 'result';
  args: { email?: string; companySize?: string; useCase?: string; estimatedBudget?: number };
  result?: LeadScoringResult | { success: false; error: string };
  onRetry?: () => void;
}

export default function LeadToolUi({ state, args, result, onRetry }: LeadToolUiProps) {
  const isStreaming = state === 'input-streaming' || state === 'partial-call';
  const isCallWaiting = state === 'call';
  const isResult = state === 'result';

  // Determine if error result
  const hasError = isResult && result && ('error' in result || (result as any).success === false);
  const errorMsg = hasError ? (result as any).error : null;
  const leadData = isResult && !hasError ? (result as LeadScoringResult) : null;

  return (
    <div className="w-full my-4">
      <AnimatePresence mode="wait">
        {/* 1. INPUT STREAMING STATE */}
        {isStreaming && (
          <motion.div
            key="streaming"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="rounded-2xl border border-zinc-800 bg-zinc-900/60 backdrop-blur-md p-6 shadow-xl relative overflow-hidden"
          >
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-violet-500 via-fuchsia-500 to-violet-500 bg-[length:200%_auto] animate-[shimmer_2s_infinite]" />
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 rounded-xl bg-zinc-800 border border-zinc-700">
                <Building2 className="w-5 h-5 text-violet-400 animate-pulse" />
              </div>
              <div>
                <h4 className="font-semibold text-zinc-100 text-sm">Lead Scoring Engine</h4>
                <p className="text-xs text-zinc-400">Parsing lead contact schema...</p>
              </div>
            </div>

            <div className="space-y-3">
              <div className="h-4 bg-zinc-800 rounded animate-pulse w-2/3" />
              <div className="h-4 bg-zinc-800 rounded animate-pulse w-5/12" />
              <div className="flex gap-2 pt-2">
                <div className="h-6 bg-zinc-800 rounded-full animate-pulse w-24" />
                <div className="h-6 bg-zinc-800 rounded-full animate-pulse w-16" />
              </div>
            </div>
          </motion.div>
        )}

        {/* 2. INPUT AVAILABLE STATE (WAITING FOR SERVER) */}
        {isCallWaiting && (
          <motion.div
            key="call-waiting"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="rounded-2xl border border-zinc-800 bg-zinc-900/60 backdrop-blur-md p-6 shadow-xl relative overflow-hidden"
          >
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-violet-500 to-fuchsia-500 animate-pulse" />
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-xl bg-zinc-800 border border-zinc-700">
                  <Building2 className="w-5 h-5 text-violet-400" />
                </div>
                <div>
                  <h4 className="font-semibold text-zinc-100 text-sm">Lead Scoring Engine</h4>
                  <p className="text-xs text-violet-300">Lead Metadata Assembled</p>
                </div>
              </div>
              <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-800/80 border border-zinc-700 text-xs text-zinc-300">
                <RefreshCw className="w-3.5 h-3.5 animate-spin text-violet-400" />
                <span>Running sales scoring...</span>
              </div>
            </div>

            <div className="bg-zinc-950/80 border border-zinc-800 rounded-xl p-4 space-y-3 text-xs text-left text-zinc-300">
              <div className="flex justify-between border-b border-zinc-900 pb-1.5 font-mono">
                <span className="text-zinc-500">LEAD_EMAIL:</span>
                <span className="text-violet-400 break-all select-all">{args.email || 'None'}</span>
              </div>
              <div className="grid grid-cols-2 gap-4 pt-1 font-mono">
                <div className="flex flex-col">
                  <span className="text-zinc-500 text-[10px] uppercase">Company Size</span>
                  <span className="text-zinc-200 mt-0.5">{args.companySize || 'Pending'}</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-zinc-500 text-[10px] uppercase">Est. Budget (Annual)</span>
                  <span className="text-zinc-200 mt-0.5">
                    {args.estimatedBudget ? `$${args.estimatedBudget.toLocaleString()}` : 'Not Specified'}
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* 3. OUTPUT ERROR STATE */}
        {hasError && (
          <motion.div
            key="error"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="rounded-2xl border border-red-500/20 bg-red-950/10 backdrop-blur-md p-6 shadow-xl relative overflow-hidden"
          >
            <div className="absolute top-0 left-0 right-0 h-1 bg-red-500/30" />
            <div className="flex items-start gap-4 text-left">
              <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400">
                <ShieldAlert className="w-6 h-6" />
              </div>
              <div className="flex-1 space-y-2">
                <h4 className="font-semibold text-red-200 text-sm">Lead Scoring Failed</h4>
                <p className="text-xs text-red-300/80 leading-relaxed">
                  {errorMsg || 'An error occurred while communicating with the database or CRM integration.'}
                </p>
                <div className="pt-2 flex items-center gap-3">
                  <button
                    onClick={onRetry}
                    className="flex items-center gap-2 px-4 py-2 rounded-xl bg-red-500/10 hover:bg-red-500/20 border border-red-500/20 text-red-300 text-xs font-medium transition-colors"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    <span>Re-evaluate Lead</span>
                  </button>
                  <span className="text-[10px] text-zinc-500">Database Connection Error</span>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* 4. OUTPUT AVAILABLE STATE (REAL COMPONENT OUTPUT) */}
        {leadData && (
          <motion.div
            key="result"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className="rounded-2xl border border-zinc-800 bg-zinc-900/60 backdrop-blur-md p-6 shadow-xl space-y-6 text-left"
          >
            {/* Header section with badge */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-4 border-b border-zinc-800">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-violet-500/10 border border-violet-500/20">
                  <Building2 className="w-6 h-6 text-violet-400" />
                </div>
                <div>
                  <h4 className="font-semibold text-zinc-100 text-base">Lead Analysis Report</h4>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-xs text-zinc-400 truncate max-w-[200px] sm:max-w-none">{args.email}</span>
                  </div>
                </div>
              </div>

              {/* Priority badge */}
              <div className="flex items-center gap-2.5">
                <span className={`text-xs font-semibold px-3 py-1 rounded-full border ${
                  leadData.priorityTier === 'P0' ? 'bg-rose-500/10 border-rose-500/30 text-rose-400' :
                  leadData.priorityTier === 'P1' ? 'bg-amber-500/10 border-amber-500/30 text-amber-400' :
                  leadData.priorityTier === 'P2' ? 'bg-yellow-500/10 border-yellow-500/30 text-yellow-400' :
                  'bg-blue-500/10 border-blue-500/30 text-blue-400'
                }`}>
                  {leadData.priorityTier} Priority
                </span>
                <span className="text-xs px-2.5 py-1 rounded-full bg-zinc-800 border border-zinc-700 text-zinc-300 font-medium">
                  {leadData.fitRating} Fit
                </span>
              </div>
            </div>

            {/* Metrics block */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {/* Score ring */}
              <div className="p-4 bg-zinc-950/40 border border-zinc-800/80 rounded-xl flex items-center justify-between sm:flex-col sm:justify-center sm:gap-2">
                <div className="text-left sm:text-center">
                  <span className="text-[10px] text-zinc-500 uppercase tracking-wider block">Qualification Score</span>
                  <span className="text-lg font-bold text-zinc-100 mt-1 block sm:hidden">{leadData.score}/100</span>
                </div>
                <div className="relative w-16 h-16 flex items-center justify-center self-center">
                  <svg className="w-full h-full transform -rotate-90">
                    <circle
                      cx="32"
                      cy="32"
                      r="28"
                      stroke="#18181b"
                      strokeWidth="5.5"
                      fill="transparent"
                    />
                    <circle
                      cx="32"
                      cy="32"
                      r="28"
                      stroke={leadData.score >= 80 ? '#8b5cf6' : leadData.score >= 50 ? '#d946ef' : '#a1a1aa'}
                      strokeWidth="5.5"
                      fill="transparent"
                      strokeDasharray={2 * Math.PI * 28}
                      strokeDashoffset={2 * Math.PI * 28 * (1 - leadData.score / 100)}
                    />
                  </svg>
                  <span className="absolute text-xs font-bold text-zinc-100">{leadData.score}%</span>
                </div>
              </div>

              {/* Enrichment Stats */}
              <div className="p-4 bg-zinc-950/40 border border-zinc-800/80 rounded-xl space-y-3 col-span-2">
                <div className="flex items-center gap-2 text-xs text-zinc-400 border-b border-zinc-900 pb-1.5 font-medium">
                  <Award className="w-3.5 h-3.5 text-violet-400" />
                  <span>Enriched Company Metadata</span>
                </div>
                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div>
                    <span className="text-zinc-500 block">Industry Sector</span>
                    <span className="text-zinc-200 font-semibold">{leadData.enrichment.industry}</span>
                  </div>
                  <div>
                    <span className="text-zinc-500 block">Est. Revenue</span>
                    <span className="text-zinc-200 font-semibold">{leadData.enrichment.estimatedRevenue}</span>
                  </div>
                  <div>
                    <span className="text-zinc-500 block">Employee Target</span>
                    <span className="text-zinc-200 font-semibold">{args.companySize || 'Unknown'}</span>
                  </div>
                  <div>
                    <span className="text-zinc-500 block">CRM Domain Match</span>
                    <span className="text-zinc-200 font-mono font-semibold truncate block">{leadData.enrichment.domain}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Insights Panel */}
            <div className="space-y-2">
              <span className="text-xs text-zinc-400 font-medium block">Key Evaluation Insights</span>
              <div className="p-4 bg-zinc-950/50 border border-zinc-800 rounded-xl space-y-2.5">
                {leadData.insights.map((insight, idx) => (
                  <div key={idx} className="flex gap-2.5 items-start text-xs text-zinc-300">
                    <span className="text-violet-400 font-semibold mt-0.5">•</span>
                    <span>{insight}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Recommended Next Actions */}
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-xs text-zinc-400 font-medium">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                <span>Recommended Action Checklist (Sales Ops)</span>
              </div>
              <div className="border border-zinc-800 bg-zinc-950/20 rounded-xl divide-y divide-zinc-900 text-xs">
                {leadData.recommendedActions.map((action, idx) => (
                  <div key={idx} className="flex items-center gap-3 p-3 bg-zinc-950/10 hover:bg-zinc-950/40 transition-colors">
                    <div className="flex-shrink-0">
                      <ChevronRight className="w-4 h-4 text-zinc-500" />
                    </div>
                    <span className="text-zinc-300 leading-normal">{action}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
