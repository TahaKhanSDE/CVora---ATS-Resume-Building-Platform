"use client";

import Link from "next/link";
import { useState } from "react";

export function LandingWorkbenchPreview() {
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <section aria-label="Product preview" className="grid items-start gap-6 lg:grid-cols-12">
      <article className="brutal-panel relative min-w-0 p-5 shadow-brutal-lg sm:p-7 lg:col-span-7">
        <span aria-hidden="true" className="pushpin -top-2 left-6" />
        <span aria-hidden="true" className="pushpin -top-2 right-6" />
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b-2 border-carbon pb-4">
          <div>
            <p className="font-mono text-[0.65rem] uppercase tracking-wider text-carbon/60">Illustrative run · local preview</p>
            <h2 className="display-type mt-1 text-xl sm:text-2xl">THE RESUME WORKBENCH</h2>
          </div>
          <span className="stamp rotate-1 bg-mint/10 text-mint">EVIDENCE FIRST</span>
        </div>

        <div className="mb-5 grid grid-cols-2 gap-3 border border-carbon bg-kraft p-4 font-mono sm:grid-cols-4">
          <div className="border-carbon/20 pr-2 sm:border-r">
            <p className="text-[0.62rem] uppercase text-carbon/60">Prompt</p>
            <p className="text-lg font-bold">412 tok</p>
            <p className="text-[0.62rem] font-semibold text-mint">Trimmed input</p>
          </div>
          <div className="border-carbon/20 pr-2 sm:border-r">
            <p className="text-[0.62rem] uppercase text-carbon/60">Changes</p>
            <p className="text-lg font-bold">Review</p>
            <p className="text-[0.62rem] font-semibold text-blueprint">Diff before save</p>
          </div>
          <div className="border-carbon/20 pr-2 sm:border-r">
            <p className="text-[0.62rem] uppercase text-carbon/60">Provider</p>
            <p className="text-lg font-bold">Your key</p>
            <p className="text-[0.62rem] text-carbon/70">BYOK</p>
          </div>
          <div>
            <p className="text-[0.62rem] uppercase text-carbon/60">Evidence</p>
            <p className="text-lg font-bold text-mint">Linked</p>
            <p className="text-[0.62rem] text-carbon/70">Source required</p>
          </div>
        </div>

        <div className="overflow-hidden border border-carbon bg-carbon p-4 font-mono text-xs text-gray-200">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-gray-700 pb-2 text-[0.68rem] text-gray-400">
            <span>resume-preview.tex</span>
            <span className="text-ochre">SINGLE-COLUMN · ATS-FIRST</span>
          </div>
          <pre className="overflow-x-auto whitespace-pre-wrap leading-6 text-gray-300">{String.raw`\begin{document}
\section{Experience}
\resumeSubheading{\VAR{verified.role}}
  {\VAR{verified.dates}}
  {\VAR{verified.company}}
\resumeItem{\VAR{source_linked.achievement}}
\end{document}`}</pre>
        </div>
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 font-mono text-[0.68rem] text-carbon/70">
          <span className="flex items-center gap-2">
            <span aria-hidden="true" className="h-2 w-2 rounded-full bg-mint" />
            Review changes before saving a version
          </span>
          <Link className="font-bold underline underline-offset-2 hover:text-crimson" href="/vault">Open your Master Vault →</Link>
        </div>
      </article>

      <div className="flex min-w-0 flex-col gap-6 lg:col-span-5">
        <article className="washi-frame relative border-2 border-carbon bg-kraft p-4 shadow-brutal">
          <span className="washi-tape absolute -top-3 left-8 -rotate-3 border border-carbon/20 px-4 py-0.5 font-hand text-sm font-bold">
            A closer look
          </span>
          <div className="flex aspect-video flex-col justify-between border border-carbon bg-carbon p-4 text-white">
            <div className="flex items-center justify-between font-mono text-[0.65rem] text-gray-400">
              <span className="flex items-center gap-2">
                <span aria-hidden="true" className="h-2 w-2 rounded-full bg-crimson" />
                TAILORING PREVIEW
              </span>
              <span>DEMO</span>
            </div>
            <button
              aria-pressed={isPlaying}
              className="mx-auto flex flex-col items-center gap-2 font-mono text-xs text-gray-300"
              onClick={() => setIsPlaying((playing) => !playing)}
              type="button"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-xl font-black text-carbon shadow-brutal-sm">
                {isPlaying ? "Ⅱ" : "▶"}
              </span>
              {isPlaying ? "Preview active · click to pause" : "Preview the review flow"}
            </button>
            <div>
              <div aria-hidden="true" className="mb-2 h-1.5 overflow-hidden rounded-full bg-gray-700">
                <div className={`h-full bg-ochre transition-all ${isPlaying ? "w-2/3" : "w-1/3"}`} />
              </div>
              <div className="flex justify-between font-mono text-[0.58rem] text-gray-400">
                <span>Compare changes</span>
                <span>Approve or reject</span>
              </div>
            </div>
          </div>
          <div className="mt-3 flex items-center justify-between gap-3 font-mono text-[0.65rem]">
            <span>Candidate-controlled workflow</span>
            <span className="stamp text-blueprint">BYOK</span>
          </div>
        </article>

        <aside className="relative rotate-1 border-2 border-carbon bg-[#FFF9C4] p-5 shadow-brutal">
          <span aria-hidden="true" className="paper-clip absolute -top-3 right-5" />
          <p className="font-hand text-lg font-bold uppercase text-carbon/70">The truth rule</p>
          <p className="mt-1 font-hand text-xl font-bold leading-snug sm:text-2xl">
            A polished sentence is never worth an unsupported claim.
          </p>
          <p className="mt-3 border-t border-carbon/20 pt-2 font-mono text-[0.65rem] text-carbon/70">
            Every tailored detail should trace back to your source material.
          </p>
        </aside>
      </div>
    </section>
  );
}
