"use client";

import { useOpenStudioPreview } from "@/components/StudioShell";

export function LandingHero() {
  const openPreview = useOpenStudioPreview();

  return (
    <>
      <div className="mb-8 flex justify-center">
        <div className="hero-tape-wrap">
          <div className="washi-tape -rotate-1 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 border border-carbon/20 px-8 py-2 text-center font-mono text-sm font-bold uppercase tracking-wider shadow-sm">
            <span>⚡ 100% Free Via BYOK Architecture</span>
            <span aria-hidden="true" className="hidden text-carbon/40 sm:inline">•</span>
            <span className="font-hand text-lg normal-case tracking-normal">Client-side Vault &amp; Offline Tectonic Ready</span>
          
          </div>
          
          <svg aria-hidden="true" className="hero-annotation-arrow" viewBox="0 0 25 20">
            <path d="M46 17C35 15 27 3 4 4" fill="none" stroke="currentColor" strokeLinecap="round" strokeWidth="2" />
            <path d="m4 4 8-3M4 4l7 6" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
          </svg>
          <p className="hero-annotation" >Zero token waste, pure math.</p>
        </div>
      </div>

      <section aria-labelledby="home-title" className="relative mb-12">
        <h1 className="display-type max-w-7xl text-4xl leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl" id="home-title" gap-5>
          <span className="hero-raw-line">YOUR RAW EXPERIENCE.</span>
          <br />
          <span className="font-serif font-normal italic normal-case tracking-normal text-crimson">
            never fabricated.
          </span>
          <br />
          <span className="headline-underline relative block">
            <span className="relative z-10">
              <span className="block">PIXEL-PERFECT</span>
              <span className="block">ATS RESUMES.</span>
            </span>
            <svg
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-5 left-0 z-0 h-5 w-full"
              fill="none"
              preserveAspectRatio="none"
              viewBox="0 0 400 20"
            >
              <path d="M3 15C120 -2 280 -2 397 14" stroke="currentColor" strokeLinecap="round" strokeWidth="6" />
            </svg>
          </span>
        </h1>
        <p className="mt-6 max-w-2xl text-base font-medium leading-7 text-carbon/80 sm:text-lg sm:leading-8">
          Stop feeding hallucinating LLMs that invent unearned senior titles. We ground your career in an immutable JSON schema, optimize tokens with laser-sharp diffs, and compile directly to clean, single-column LaTeX &amp; ATS PDF.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-4">
          <button className="stamped-link gap-3 bg-carbon text-white hover:bg-carbon/90" data-fx="stamp" onClick={openPreview} type="button">
            <span>COMPOSE MY RESUME</span>
            <span className="bg-ochre px-2 py-0.5 text-[0.68rem] text-carbon">LATEX + PDF</span>
          </button>
          <a className="stamped-link gap-2 bg-kraft hover:bg-white" href="#truth-lab">
            <span>TEST TRUTH-GUARD LAB</span>
            <span aria-hidden="true">↓</span>
          </a>
        </div>
      </section>
    </>
  );
}
