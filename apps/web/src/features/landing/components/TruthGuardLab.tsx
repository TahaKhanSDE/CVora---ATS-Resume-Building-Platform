"use client";

import Link from "next/link";
import { useState } from "react";

type LabRole = "backend" | "fullstack";

const examples: Record<LabRole, {
  requirement: string;
  unsafe: string;
  grounded: string;
  source: string;
}> = {
  backend: {
    requirement: "Async task queues, low-latency services, and resilient data pipelines.",
    unsafe: "Led a global Redis cluster handling 500,000 writes per second.",
    grounded: "Describe verified queue and Redis work without adding unrecorded scale claims.",
    source: "Only include details supported by a saved source in your Vault."
  },
  fullstack: {
    requirement: "TypeScript, accessible interfaces, and measurable product improvements.",
    unsafe: "Drove a 40% conversion increase across a million-user platform.",
    grounded: "Bring forward verified TypeScript and interface work from your Master Vault.",
    source: "Metrics stay out until you add evidence for them."
  }
};

export function TruthGuardLab() {
  const [role, setRole] = useState<LabRole>("backend");
  const example = examples[role];

  return (
    <section aria-labelledby="truth-lab-title" className="mt-16 border-t-2 border-carbon pt-10 sm:mt-20 sm:pt-12" id="truth-lab">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="mb-2 flex flex-wrap items-center gap-2">
            <span className="stamp bg-crimson/10 text-crimson">TRUTH GUARD</span>
            <span className="font-mono text-[0.68rem] font-bold uppercase">Illustrative comparison</span>
          </div>
          <h2 className="display-type text-3xl sm:text-4xl" id="truth-lab-title">EVIDENCE BEFORE ELOQUENCE</h2>
        </div>
        <div aria-label="Choose a sample job description" className="flex flex-wrap items-center gap-2 font-mono text-xs" role="group">
          <span className="font-bold text-carbon/70">SAMPLE ROLE:</span>
          {(["backend", "fullstack"] as const).map((roleKey) => (
            <button
              aria-pressed={role === roleKey}
              className={`role-button shadow-brutal-sm ${role === roleKey ? "bg-carbon text-white" : "bg-white hover:bg-kraft"}`}
              key={roleKey}
              onClick={() => setRole(roleKey)}
              type="button"
            >
              {roleKey === "backend" ? "Backend / Rust" : "Full Stack / TS"}
            </button>
          ))}
        </div>
      </div>

      <div className="grid items-stretch gap-5 lg:grid-cols-3">
        <article className="brutal-panel flex flex-col justify-between p-5">
          <div>
            <span className="washi-tape px-3 py-1 font-mono text-[0.6rem] font-bold uppercase">Target job spec</span>
            <p className="mt-5 font-mono text-[0.68rem] font-bold uppercase tracking-wider text-carbon/60">01 / Recruiter requirement</p>
            <p className="display-type mt-2 text-lg">Relevant experience</p>
            <p className="mt-4 border border-carbon/30 bg-kraft p-3 font-mono text-xs leading-6">{example.requirement}</p>
          </div>
          <p className="mt-6 border-t border-carbon/20 pt-3 font-mono text-[0.65rem] text-carbon/60">Source: selected sample job description</p>
        </article>

        <article className="flex flex-col justify-between border-2 border-crimson bg-[#FFF5F5] p-5 shadow-[5px_5px_0_#e11d48]">
          <div>
            <span className="stamp rotate-2 bg-white text-crimson">UNVERIFIED EXAMPLE</span>
            <p className="mt-5 font-mono text-[0.68rem] font-bold uppercase tracking-wider text-crimson">02 / Unsupported output</p>
            <p className="display-type mt-2 text-lg">Sounds impressive</p>
            <p className="mt-4 border border-crimson/40 bg-white p-3 font-mono text-xs leading-6 text-crimson line-through decoration-2">{example.unsafe}</p>
            <p className="mt-3 font-mono text-xs font-bold text-crimson">✕ No supporting evidence? Leave it out.</p>
          </div>
          <p className="mt-6 border-t border-crimson/20 pt-3 font-mono text-[0.65rem] text-crimson">Outcome: flagged for review</p>
        </article>

        <article className="flex flex-col justify-between border-2 border-mint bg-[#F0FDF4] p-5 shadow-[5px_5px_0_#10b981]">
          <div>
            <span className="stamp -rotate-2 bg-white text-mint">SOURCE-LED</span>
            <p className="mt-5 font-mono text-[0.68rem] font-bold uppercase tracking-wider text-mint">03 / Grounded approach</p>
            <p className="display-type mt-2 text-lg">Clear and honest</p>
            <p className="mt-4 border border-mint/40 bg-white p-3 font-mono text-xs leading-6">{example.grounded}</p>
            <p className="mt-3 border border-mint/30 bg-mint/10 p-2 font-mono text-[0.65rem]">
              <span className="block font-bold text-mint">✓ Evidence rule</span>
              {example.source}
            </p>
          </div>
          <Link className="mt-6 border-t border-mint/30 pt-3 font-mono text-xs font-bold text-mint underline underline-offset-2" href="/tailor">Review a tailoring run →</Link>
        </article>
      </div>
    </section>
  );
}