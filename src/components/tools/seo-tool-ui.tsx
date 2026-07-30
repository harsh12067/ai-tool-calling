'use client';

import React from 'react';
import { 
  Globe, 
  AlertTriangle, 
  Loader2, 
  CheckCircle2, 
  Info, 
  ExternalLink, 
  Search, 
  RefreshCw, 
  AlertCircle,
  TrendingUp,
  FileText
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { SeoAnalysisResult } from '../../types';

interface SeoToolUiProps {
  state: 'input-streaming' | 'partial-call' | 'call' | 'result';
  args: { url?: string; depth?: 'shallow' | 'deep' };
  result?: SeoAnalysisResult | { success: false; error: string };
  onRetry?: () => void;
}

export default function SeoToolUi({ state, args, result, onRetry }: SeoToolUiProps) {
  const isStreaming = state === 'input-streaming' || state === 'partial-call';
  const isCallWaiting = state === 'call';
  const isResult = state === 'result';

  // Determine if error result
  const hasError = isResult && result && ('error' in result || (result as any).success === false);
  const errorMsg = hasError ? (result as any).error : null;
  const seoData = isResult && !hasError ? (result as SeoAnalysisResult) : null;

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
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-indigo-500 via-purple-500 to-indigo-500 bg-[length:200%_auto] animate-[shimmer_2s_infinite]" />
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 rounded-xl bg-zinc-800 border border-zinc-700">
                <Globe className="w-5 h-5 text-indigo-400 animate-spin" style={{ animationDuration: '3s' }} />
              </div>
              <div>
                <h4 className="font-semibold text-zinc-100 text-sm">Website SEO Analyzer</h4>
                <p className="text-xs text-zinc-400">Model generating crawl parameters...</p>
              </div>
            </div>

            <div className="space-y-3">
              <div className="h-4 bg-zinc-800 rounded animate-pulse w-3/4" />
              <div className="h-4 bg-zinc-800 rounded animate-pulse w-1/2" />
              <div className="flex gap-2 pt-2">
                <div className="h-6 bg-zinc-800 rounded-full animate-pulse w-20" />
                <div className="h-6 bg-zinc-800 rounded-full animate-pulse w-24" />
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
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-indigo-500 to-indigo-700 animate-pulse" />
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-xl bg-zinc-800 border border-zinc-700">
                  <Globe className="w-5 h-5 text-indigo-400" />
                </div>
                <div>
                  <h4 className="font-semibold text-zinc-100 text-sm">Website SEO Analyzer</h4>
                  <p className="text-xs text-indigo-300">Crawl Target Configured</p>
                </div>
              </div>
              <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-800/80 border border-zinc-700 text-xs text-zinc-300">
                <Loader2 className="w-3.5 h-3.5 animate-spin text-indigo-400" />
                <span>Crawling server...</span>
              </div>
            </div>

            <div className="bg-zinc-950/80 border border-zinc-800 rounded-xl p-4 space-y-2 text-xs font-mono text-zinc-300">
              <div className="flex justify-between border-b border-zinc-900 pb-1.5">
                <span className="text-zinc-500">TARGET_URL:</span>
                <span className="text-emerald-400 break-all select-all">{args.url || 'None'}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-500">ANALYSIS_DEPTH:</span>
                <span className="text-purple-400">{args.depth || 'shallow'}</span>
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
            <div className="flex items-start gap-4">
              <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400">
                <AlertCircle className="w-6 h-6" />
              </div>
              <div className="flex-1 space-y-2">
                <h4 className="font-semibold text-red-200 text-sm">SEO Scan Failed</h4>
                <p className="text-xs text-red-300/80 leading-relaxed">
                  {errorMsg || 'An unexpected error occurred while parsing the website.'}
                </p>
                <div className="pt-2 flex items-center gap-3">
                  <button
                    onClick={onRetry}
                    className="flex items-center gap-2 px-4 py-2 rounded-xl bg-red-500/10 hover:bg-red-500/20 border border-red-500/20 text-red-300 text-xs font-medium transition-colors"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    <span>Retry Scanning</span>
                  </button>
                  <span className="text-[10px] text-zinc-500">HTTP Status 503 · Handshake Timeout</span>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* 4. OUTPUT AVAILABLE STATE (REAL COMPONENT OUTPUT) */}
        {seoData && (
          <motion.div
            key="result"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className="rounded-2xl border border-zinc-800 bg-zinc-900/60 backdrop-blur-md p-6 shadow-xl space-y-6"
          >
            {/* Header / Score Section */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-4 border-b border-zinc-800">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20">
                  <Globe className="w-6 h-6 text-emerald-400" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h4 className="font-semibold text-zinc-100 text-base">SEO Audit Report</h4>
                    <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded bg-zinc-800 text-zinc-400 border border-zinc-700">Verified</span>
                  </div>
                  <p className="text-xs text-zinc-400 break-all">{seoData.url}</p>
                </div>
              </div>

              {/* Circular Progress Gauge */}
              <div className="flex items-center gap-3 self-center sm:self-auto">
                <div className="relative w-16 h-16 flex items-center justify-center">
                  <svg className="w-full h-full transform -rotate-90">
                    <circle
                      cx="32"
                      cy="32"
                      r="28"
                      stroke="#18181b"
                      strokeWidth="5"
                      fill="transparent"
                    />
                    <circle
                      cx="32"
                      cy="32"
                      r="28"
                      stroke={seoData.score >= 90 ? '#10b981' : seoData.score >= 70 ? '#f59e0b' : '#ef4444'}
                      strokeWidth="5"
                      fill="transparent"
                      strokeDasharray={2 * Math.PI * 28}
                      strokeDashoffset={2 * Math.PI * 28 * (1 - seoData.score / 100)}
                      className="transition-all duration-1000 ease-out"
                    />
                  </svg>
                  <span className="absolute text-sm font-bold text-zinc-100">{seoData.score}</span>
                </div>
                <div className="text-left">
                  <span className="text-[10px] text-zinc-500 uppercase tracking-wider block">Health Score</span>
                  <span className={`text-xs font-semibold ${
                    seoData.score >= 90 ? 'text-emerald-400' : seoData.score >= 70 ? 'text-amber-400' : 'text-red-400'
                  }`}>
                    {seoData.score >= 90 ? 'Excellent' : seoData.score >= 70 ? 'Needs Attention' : 'Critical'}
                  </span>
                </div>
              </div>
            </div>

            {/* Performance Stats */}
            <div className="grid grid-cols-3 gap-3">
              <div className="p-3 bg-zinc-950/40 border border-zinc-800/80 rounded-xl text-center">
                <span className="text-[10px] text-zinc-500 uppercase block mb-1">Words</span>
                <span className="text-sm font-semibold text-zinc-200">{seoData.stats.wordCount}</span>
              </div>
              <div className="p-3 bg-zinc-950/40 border border-zinc-800/80 rounded-xl text-center">
                <span className="text-[10px] text-zinc-500 uppercase block mb-1">Load Time</span>
                <span className="text-sm font-semibold text-zinc-200">{seoData.stats.loadTimeMs}ms</span>
              </div>
              <div className="p-3 bg-zinc-950/40 border border-zinc-800/80 rounded-xl text-center">
                <span className="text-[10px] text-zinc-500 uppercase block mb-1">Headings</span>
                <span className="text-xs font-semibold text-zinc-200 flex justify-center gap-1">
                  <span className="text-indigo-400">H1:</span>{seoData.stats.headingCount.h1}
                  <span className="text-zinc-500">|</span>
                  <span className="text-purple-400">H2:</span>{seoData.stats.headingCount.h2}
                </span>
              </div>
            </div>

            {/* Google Search Snippet Simulator */}
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-xs text-zinc-400">
                <Search className="w-3.5 h-3.5 text-zinc-500" />
                <span>Google Search Snippet Preview</span>
              </div>
              <div className="p-4 bg-zinc-950/80 border border-zinc-800 rounded-xl space-y-1 text-left">
                <span className="text-[11px] text-zinc-500 flex items-center gap-1 select-none">
                  {seoData.url.replace('https://', '').split('/')[0]}
                  <span className="text-[9px]">▼</span>
                </span>
                <a href={seoData.url} target="_blank" rel="noopener noreferrer" className="text-base text-blue-400 hover:underline font-medium block truncate flex items-center gap-1">
                  {seoData.meta.title || 'No Title Detected'}
                  <ExternalLink className="w-3 h-3 text-zinc-600 inline" />
                </a>
                <p className="text-xs text-zinc-400 leading-normal line-clamp-2">
                  {seoData.meta.description || 'No meta description found. Search engines will default to parsing page body text which degrades SEO ranking.'}
                </p>
              </div>
            </div>

            {/* Social Sharing Preview Card */}
            {seoData.meta.ogImage && (
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-xs text-zinc-400">
                  <FileText className="w-3.5 h-3.5 text-zinc-500" />
                  <span>Facebook Share Card Preview (OpenGraph)</span>
                </div>
                <div className="border border-zinc-800 bg-zinc-950/40 rounded-xl overflow-hidden text-left flex flex-col sm:flex-row">
                  {/* og:image */}
                  <div className="sm:w-1/3 h-28 relative bg-zinc-900 border-b sm:border-b-0 sm:border-r border-zinc-800 flex-shrink-0">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img 
                      src={seoData.meta.ogImage} 
                      alt="OpenGraph visual asset"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-4 flex flex-col justify-center">
                    <span className="text-[9px] uppercase font-mono text-zinc-500 tracking-wider">og:url · {new URL(seoData.url).hostname}</span>
                    <h5 className="text-sm font-semibold text-zinc-200 mt-1 line-clamp-1">{seoData.meta.title}</h5>
                    <p className="text-xs text-zinc-400 mt-1 line-clamp-2 leading-relaxed">{seoData.meta.description}</p>
                  </div>
                </div>
              </div>
            )}

            {/* Keyword Tags */}
            {seoData.meta.keywords && seoData.meta.keywords.length > 0 && (
              <div className="flex flex-wrap gap-1.5">
                {seoData.meta.keywords.map((kw, i) => (
                  <span 
                    key={i} 
                    className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-zinc-800/80 border border-zinc-700 text-zinc-300"
                  >
                    #{kw}
                  </span>
                ))}
              </div>
            )}

            {/* Issues and Recommendations Table */}
            <div className="space-y-2 text-left">
              <div className="flex items-center justify-between text-xs text-zinc-400">
                <span className="font-medium">SEO Audit Recommendations</span>
                <span className="text-[10px] text-zinc-500 font-mono">
                  {seoData.issues.length} items logged
                </span>
              </div>
              <div className="border border-zinc-800 bg-zinc-950/30 rounded-xl overflow-hidden divide-y divide-zinc-900 text-xs">
                {seoData.issues.length === 0 ? (
                  <div className="p-4 text-center text-zinc-500 flex items-center justify-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                    <span>Fantastic job! No SEO recommendations or errors found.</span>
                  </div>
                ) : (
                  seoData.issues.map((issue, idx) => (
                    <div key={idx} className="flex gap-3 p-3 items-start bg-zinc-950/20 hover:bg-zinc-950/50 transition-colors">
                      <div className="flex-shrink-0 mt-0.5">
                        {issue.type === 'error' ? (
                          <AlertCircle className="w-4 h-4 text-red-500" />
                        ) : issue.type === 'warning' ? (
                          <AlertTriangle className="w-4 h-4 text-amber-500" />
                        ) : (
                          <Info className="w-4 h-4 text-sky-400" />
                        )}
                      </div>
                      <div className="flex-1">
                        <span className={`font-mono text-[9px] uppercase font-bold tracking-wider px-1.5 py-0.2 rounded border mr-2 ${
                          issue.type === 'error' ? 'bg-red-500/10 border-red-500/20 text-red-400' :
                          issue.type === 'warning' ? 'bg-amber-500/10 border-amber-500/20 text-amber-400' :
                          'bg-sky-500/10 border-sky-500/20 text-sky-400'
                        }`}>
                          {issue.type}
                        </span>
                        <span className="text-zinc-300">{issue.message}</span>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
