"use client";

import { useOpenStudioPreview } from "@/components/StudioShell";

const features = [
  {
    number: "01",
    title: "Your keys stay yours",
    description: "Use your own provider credentials. Keep control of how and when they are used.",
    label: "BYOK CONTROL",
    color: "text-blueprint"
  },
  {
    number: "02",
    title: "Evidence over invention",
    description: "Keep source details with your career history and review changes before they become a resume.",
    label: "TRUTH GUARD",
    color: "text-mint"
  },
  {
    number: "03",
    title: "Review every change",
    description: "Compare a tailored draft with its source and decide what belongs in your next version.",
    label: "DIFF REVIEW",
    color: "text-crimson"
  },
  {
    number: "04",
    title: "Export with intent",
    description: "Prepare a focused, single-column resume and inspect it before sharing.",
    label: "ATS-FIRST",
    color: "text-carbon"
  }
];

export function LandingFeatures() {
  const openPreview = useOpenStudioPreview();

  return (
    <>
      <section aria-labelledby="features-title" className="mt-16 border-t-2 border-carbon pt-10 sm:mt-20 sm:pt-12">
        <div className="mb-8">
          <p className="font-mono text-xs font-bold uppercase tracking-wider text-carbon/60">A considered toolkit</p>
          <h2 className="display-type mt-2 text-3xl sm:text-4xl" id="features-title">BUILT AROUND YOUR EVIDENCE</h2>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => (
            <article className="brutal-panel flex flex-col justify-between p-5 transition-transform hover:-translate-y-1" key={feature.number}>
              <div>
                <span className="font-serif text-4xl italic text-carbon/30">{feature.number}</span>
                <h3 className="display-type mt-2 text-lg uppercase">{feature.title}</h3>
                <p className="mt-3 text-sm leading-6 text-carbon/75">{feature.description}</p>
              </div>
              <p className={`mt-6 border-t border-carbon/20 pt-4 font-mono text-[0.65rem] font-bold ${feature.color}`}>{feature.label}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="perforated-ticket mt-16 border-2 border-carbon px-6 py-8 text-white shadow-brutal-lg sm:mt-20 sm:px-10 sm:py-10">
        <div className="mx-auto flex max-w-5xl flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div>
            <span className="stamp mb-3 border-ochre bg-ochre/10 text-ochre">YOUR STORY, YOUR CALL</span>
            <h2 className="display-type text-2xl sm:text-4xl">READY TO BUILD A MORE HONEST RESUME?</h2>
            <p className="mt-3 font-mono text-xs text-gray-300">Start with your evidence. Keep control at every step.</p>
          </div>
          <button className="stamped-link w-full justify-center border-carbon bg-ochre text-carbon md:w-auto" data-fx="stamp" onClick={openPreview} type="button">
            ENTER TAILORING STUDIO <span aria-hidden="true">→</span>
          </button>
        </div>
      </section>
    </>
  );
}
