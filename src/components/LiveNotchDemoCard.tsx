// src/components/LiveNotchDemoCard.tsx
import React, { useState } from "react";

export function LiveNotchDemoCard() {
  const [isOpen, setIsOpen] = useState(false);
  const [approved, setApproved] = useState(false);

  return (
    <div className="w-full max-w-4xl mx-auto my-12 rounded-2xl border border-outline-variant/60 bg-[#0E1012] p-6 sm:p-8 shadow-2xl text-white relative overflow-hidden">
      {/* Background Ambient Glow */}
      <div className="absolute -top-24 -right-24 w-72 h-72 bg-blue-600/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 -left-24 w-72 h-72 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="flex flex-col md:flex-row items-center justify-between gap-6 relative z-10 mb-8">
        <div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary-fixed/20 text-primary-fixed text-[11px] font-mono uppercase tracking-wider mb-2">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            Ambient Hardware Presence
          </span>
          <h3 className="font-serif text-2xl md:text-3xl font-medium text-white">
            The Contessa Top-Bezel Notch Experience
          </h3>
          <p className="text-sm text-gray-400 mt-1 max-w-xl">
            Click the live interactive capsule below to experience how Contessa rests quietly on your monitor bezel at 35MB RAM and springs open instantly upon verification.
          </p>
        </div>
        <div className="text-right font-mono text-xs text-gray-400">
          <div>Status: <span className="text-emerald-400">10 Pods Ready</span></div>
          <div>Memory: <span className="text-cyan-400">34.8 MB</span></div>
        </div>
      </div>

      {/* Simulated Monitor Bezel Stage */}
      <div className="relative w-full h-[360px] rounded-xl border border-white/10 bg-[#07090D] flex flex-col items-center pt-0 overflow-hidden shadow-inner">
        {/* Top Bezel Line */}
        <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-white/30 to-transparent" />

        {/* --- LIVE INTERACTIVE NOTCH CAPSULE --- */}
        <div className="relative z-30 flex flex-col items-center">
          {/* Closed Pill */}
          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            className="group flex h-[40px] w-[360px] cursor-pointer items-center justify-between rounded-b-2xl border-x border-b border-white/15 bg-[#12161E]/95 px-4 shadow-[0_10px_30px_rgba(0,0,0,0.8)] backdrop-blur-2xl transition-all duration-300 hover:w-[420px]"
          >
            <div className="flex items-center space-x-2.5">
              <span className="h-3 w-3 rounded-full bg-emerald-400 shadow-[0_0_10px_#34d399] animate-pulse" />
              <div className="flex flex-col text-left">
                <span className="text-[9px] font-mono font-bold tracking-wider text-gray-400 uppercase leading-none">
                  CONTESSA // SOVEREIGN POD
                </span>
                <span className="text-[11px] font-semibold text-white tracking-tight mt-0.5">
                  {approved ? "PR #402 Merged Successfully ✓" : "Proof Ready • Click to Review"}
                </span>
              </div>
            </div>
            <div className="flex items-center space-x-1.5 font-mono text-[10px] text-gray-300">
              <span className="rounded bg-white/10 px-1.5 py-0.5 text-amber-400 font-bold">⚡ 54</span>
              <span className="text-gray-400">⌘</span>
            </div>
          </button>

          {/* Expanded Action Drawer (Springs down on click) */}
          {isOpen && (
            <div className="mt-2 w-[540px] rounded-2xl border border-white/15 bg-[#12161E]/98 p-4 text-[#FCFAF6] shadow-[0_30px_70px_rgba(0,0,0,0.9)] backdrop-blur-3xl animate-fade-up">
              <div className="flex items-center justify-between border-b border-white/10 pb-2">
                <div className="flex items-center space-x-2">
                  <span className="h-2 w-2 rounded-full bg-emerald-400" />
                  <span className="font-mono text-[11px] font-bold text-emerald-400 uppercase">
                    Apollo Verified Proof Receipt
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  className="text-xs text-gray-400 hover:text-white px-2 py-0.5"
                >
                  ✕
                </button>
              </div>

              <p className="mt-2 text-xs font-medium text-gray-200">
                TASK-042: Sharded SQLite index migration &amp; AST verification
              </p>

              <div className="mt-2.5 flex h-[100px] flex-col items-center justify-center space-y-1 rounded-xl border border-white/10 bg-black/80 text-xs text-gray-400 font-mono">
                <span className="text-cyan-400 text-xs font-semibold">▶ 14s Playwright DOM Receipt</span>
                <span className="text-[10px] text-gray-500">14/14 assertions passed • 0 regressions • ed25519 sealed</span>
              </div>

              <div className="mt-3 flex items-center space-x-2">
                {!approved ? (
                  <>
                    <button
                      type="button"
                      onClick={() => setApproved(true)}
                      className="flex-1 rounded-xl bg-gradient-to-r from-[#E05638] to-[#c9462b] py-2 text-xs font-bold text-white shadow-lg transition hover:brightness-110"
                    >
                      ✅ Approve &amp; Merge PR
                    </button>
                    <button
                      type="button"
                      onClick={() => setIsOpen(false)}
                      className="rounded-xl border border-rose-500/30 bg-rose-500/10 px-4 py-2 text-xs font-bold text-rose-400"
                    >
                      ❌ Reject
                    </button>
                  </>
                ) : (
                  <div className="w-full text-center py-2 rounded-xl bg-emerald-500/20 text-emerald-300 font-mono text-xs font-bold border border-emerald-500/30">
                    ✓ Branch merged into main. Audit ledger updated.
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Simulated IDE Editor Background Preview */}
        <div className="absolute inset-0 z-0 flex items-center justify-center pointer-events-none opacity-20 font-mono text-[11px] text-emerald-400 p-8">
          <pre>{`// Contessa Agent Execution Daemon v1.3.0
import { ShardedSQLite } from './agent/state.mjs';
import { WorktreeIsolator } from './agent/worktree.mjs';

const pod = new WorktreeIsolator({ strictAirgap: true });
await pod.spawnParallelExecution(['task-042', 'task-043']);
console.log('👑 Contessa Council: All verification gates passed.');`}</pre>
        </div>
      </div>
    </div>
  );
}