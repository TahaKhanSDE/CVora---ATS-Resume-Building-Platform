"use client";

import type { Resume } from "@truthprint/resume-schema";
import Link from "next/link";
import { useEffect, useState, type FormEvent, type ReactNode } from "react";

import { useMasterVault } from "@/features/vault/hooks/useMasterVault";

type PageShellProps = {
  children: ReactNode;
  description: string;
  eyebrow: string;
  title: string;
  width?: "max-w-6xl" | "max-w-7xl";
  aside?: ReactNode;
};

function PageShell({ aside, children, description, eyebrow, title, width = "max-w-7xl" }: PageShellProps) {
  return (
    <main className={`${width} mx-auto w-full px-4 pb-16 pt-8 sm:px-8`}>
      <header className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b-2 border-carbon pb-6">
        <div className="max-w-4xl">
          <div className="mb-2 flex flex-wrap items-center gap-2">
            <span className="stamp bg-blueprint/10 text-blueprint">{eyebrow}</span>
            <span className="font-mono text-xs uppercase text-carbon/60">TRUTH//PRINT · WORKSPACE</span>
          </div>
          <h1 className="font-display text-3xl font-black uppercase tracking-tight sm:text-5xl">{title}</h1>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-carbon/75">{description}</p>
        </div>
        {aside}
      </header>
      {children}
    </main>
  );
}

function PanelTitle({ children, detail }: { children: ReactNode; detail?: string }) {
  return (
    <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b-2 border-carbon pb-2">
      <h2 className="font-display text-base font-black uppercase tracking-tight">{children}</h2>
      {detail ? <span className="font-mono text-[0.65rem] text-carbon/60">{detail}</span> : null}
    </div>
  );
}

const jobPresets = {
  backend: `Target Role: Backend Engineer
Requirements:
- Node.js, PostgreSQL, and asynchronous services
- Redis queues, retry handling, and Docker`,
  fullstack: `Target Role: Full Stack Engineer (TypeScript)
Requirements:
- React, Next.js, and accessible interfaces
- TypeScript, REST APIs, and PostgreSQL`
};

const knownKeywords = ["Node.js", "PostgreSQL", "Redis", "Docker", "TypeScript", "React", "Next.js", "WebSockets", "BullMQ"];

export function TailoringWorkspace() {
  const [jobDescription, setJobDescription] = useState("");
  const [previewTab, setPreviewTab] = useState<"pdf" | "tex">("pdf");
  const promptTokens = Math.ceil(jobDescription.length / 4.2);
  const foundKeywords = knownKeywords.filter((keyword) => jobDescription.toLowerCase().includes(keyword.toLowerCase()));

  return (
    <main className="mx-auto w-full max-w-7xl px-2 pb-20 pt-6 sm:px-4">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b-2 border-carbon bg-kraft px-4 py-2 font-mono text-xs">
        <div className="flex flex-wrap items-center gap-3">
          <span className="font-bold uppercase"><span className="text-crimson">●</span> Async worker:</span>
          <span className="border border-carbon bg-newsprint px-2 py-1 font-bold text-ochre">NOT CONNECTED</span>
        </div>
        <span className="text-carbon/60">Tailoring requests require an available provider service.</span>
      </div>

      <div className="grid grid-cols-1 gap-0 lg:grid-cols-12">
        <section className="custom-scroll flex max-h-[calc(100vh-110px)] flex-col overflow-y-auto border-b-4 border-carbon bg-kraft p-4 lg:col-span-4 lg:border-b-0 lg:border-r-4">
          <PanelTitle detail="[Paste target JD]">01 // JOB SPECIFICATION</PanelTitle>
          <fieldset className="mb-4">
            <legend className="mb-2 font-mono text-[0.68rem] font-bold uppercase text-carbon/60">Fast sample presets</legend>
            <div className="flex flex-wrap gap-2">
              <button className="role-button text-[0.68rem]" onClick={() => setJobDescription(jobPresets.backend)} type="button">Backend (Node/Postgres)</button>
              <button className="role-button text-[0.68rem]" onClick={() => setJobDescription(jobPresets.fullstack)} type="button">Full Stack (React/Next)</button>
            </div>
          </fieldset>

          <label className="flex flex-1 flex-col font-mono text-xs font-bold uppercase text-carbon/70" htmlFor="job-description">
            Job description
            <textarea
              className="mt-2 min-h-56 w-full flex-1 resize-y border-2 border-carbon bg-newsprint p-3 font-mono text-xs font-normal normal-case leading-6 focus:outline-none focus:ring-2 focus:ring-blueprint"
              id="job-description"
              onChange={(event) => setJobDescription(event.target.value)}
              placeholder="Paste the role description you want to tailor for."
              value={jobDescription}
            />
          </label>

          <div className="mt-3 flex justify-end font-mono text-[0.65rem] text-carbon/60">
            {jobDescription.length} chars · ~{promptTokens} tokens
          </div>
          <section className="mt-5 border-2 border-carbon bg-newsprint p-3">
            <div className="mb-2 flex items-center justify-between gap-2">
              <h3 className="font-mono text-xs font-bold uppercase">Recognised skills</h3>
              <span className="border border-carbon bg-kraft px-1.5 py-0.5 font-mono text-[0.62rem]">{foundKeywords.length} found</span>
            </div>
            {foundKeywords.length === 0 ? (
              <p className="font-mono text-[0.68rem] leading-5 text-carbon/60">Paste a job description to highlight common skills.</p>
            ) : (
              <div className="flex flex-wrap gap-1.5">
                {foundKeywords.map((keyword) => <span className="border border-carbon bg-ochre/20 px-2 py-1 font-mono text-[0.65rem]" key={keyword}>{keyword}</span>)}
              </div>
            )}
          </section>

          <section className="relative mt-5 border-2 border-carbon bg-newsprint p-3">
            <span className="washi-tape absolute -top-3 right-4 border border-carbon/30 px-2 py-0.5 font-mono text-[0.58rem] font-bold uppercase">Token surgery pre-flight</span>
            <dl className="space-y-1 pt-2 font-mono text-xs">
              <div className="flex justify-between gap-3"><dt className="text-carbon/60">Job description</dt><dd className="font-bold">~{promptTokens} tokens</dd></div>
              <div className="flex justify-between gap-3"><dt className="text-carbon/60">Diff output</dt><dd className="font-bold">Not estimated</dd></div>
              <div className="flex justify-between gap-3"><dt className="text-carbon/60">Evidence</dt><dd className="font-bold text-mint">Vault-backed only</dd></div>
            </dl>
            <Link className="stamped-link mt-4 w-full bg-carbon text-center text-white" href="/keys">CONFIGURE PROVIDER</Link>
          </section>
        </section>

        <section className="custom-scroll flex max-h-[calc(100vh-110px)] flex-col overflow-y-auto border-b-4 border-carbon bg-newsprint p-4 lg:col-span-4 lg:border-b-0 lg:border-r-4">
          <PanelTitle detail="Human approval required">02 // TRUTH-GATED DIFF REVIEW</PanelTitle>
          <div className="mb-4 flex items-center justify-between gap-3 border border-carbon bg-kraft p-2 font-mono text-[0.68rem] text-carbon/70">
            <span>Generated edits will appear here only after a tailoring service returns them.</span>
            <span className="whitespace-nowrap font-bold text-ochre">NO RUN</span>
          </div>
          <div className="grid flex-1 place-items-center border-2 border-dashed border-carbon/40 bg-white p-6 text-center">
            <div className="max-w-sm">
              <span className="stamp text-ochre">WAITING FOR JOB SPEC</span>
              <h3 className="display-type mt-4 text-xl">No changes to review.</h3>
              <p className="mt-3 text-sm leading-6 text-carbon/70">
                Tailored edits must cite facts in your Master Vault. Nothing is fabricated or auto-approved.
              </p>
              <Link className="stamped-link mt-5 bg-white" href="/vault">CHECK MASTER VAULT</Link>
            </div>
          </div>
        </section>

        <section className="custom-scroll flex max-h-[calc(100vh-110px)] flex-col overflow-y-auto bg-kraft p-4 lg:col-span-4">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b-2 border-carbon pb-2">
            <div className="flex gap-2">
              <button aria-pressed={previewTab === "pdf"} className={previewTab === "pdf" ? "role-button bg-carbon text-white" : "role-button"} onClick={() => setPreviewTab("pdf")} type="button">ATS PDF VIEW</button>
              <button aria-pressed={previewTab === "tex"} className={previewTab === "tex" ? "role-button bg-carbon text-white" : "role-button"} onClick={() => setPreviewTab("tex")} type="button">RAW LATEX</button>
            </div>
            <span className="font-mono text-[0.62rem] text-carbon/60">Awaiting approved draft</span>
          </div>
          {previewTab === "pdf" ? (
            <div className="flex min-h-[30rem] flex-1 flex-col items-center justify-center border-2 border-carbon bg-white p-5 text-center shadow-brutal">
              <span className="stamp text-blueprint">ATS PREVIEW</span>
              <h3 className="display-type mt-5 text-xl">No draft selected.</h3>
              <p className="mt-3 max-w-xs text-sm leading-6 text-carbon/70">A resume preview is available after you create and approve a version.</p>
              <Link className="stamped-link mt-5 bg-ochre" href="/vault">OPEN VAULT</Link>
            </div>
          ) : (
            <pre className="min-h-[30rem] flex-1 overflow-auto border-2 border-carbon bg-zinc-900 p-4 font-mono text-xs leading-6 text-zinc-200">{String.raw`\documentclass[letterpaper,10pt]{article}
\begin{document}
% A preview is available after an approved version exists.
\end{document}`}</pre>
          )}
        </section>
      </div>
    </main>
  );
}

function AuditGauge({ label, status, checks }: { label: string; status: string; checks: string[] }) {
  return (
    <article className="relative border-2 border-carbon bg-white p-5 shadow-brutal">
      <div className="mb-4 flex items-start justify-between gap-3 border-b border-carbon/20 pb-3">
        <div>
          <p className="font-mono text-[0.65rem] font-bold uppercase text-carbon/60">{label}</p>
          <h2 className="font-display text-xl font-black uppercase">Readiness report</h2>
        </div>
        <span className="stamp text-ochre">{status}</span>
      </div>
      <div className="flex flex-col items-center gap-5 sm:flex-row">
        <div aria-label={status} className="grid h-32 w-32 shrink-0 place-items-center rounded-full border-[10px] border-kraft text-center">
          <div><strong className="block font-mono text-lg">—</strong><span className="font-mono text-[0.58rem] uppercase">Not run</span></div>
        </div>
        <ul className="w-full space-y-2 font-mono text-[0.68rem]">
          {checks.map((check) => (
            <li className="flex items-start gap-2 border border-carbon/20 bg-newsprint p-2" key={check}>
              <span aria-hidden="true" className="font-bold text-ochre">○</span><span>{check}</span>
            </li>
          ))}
        </ul>
      </div>
      <p className="mt-4 border-t border-carbon/20 pt-3 font-mono text-[0.62rem] text-carbon/60">
        No score is shown until a resume and target job description are selected.
      </p>
    </article>
  );
}

export function DiagnosticWorkspace() {
  return (
    <PageShell
      description="Separate document structure from role relevance. Results appear only when an approved resume and job description are available."
      eyebrow="04 // AUDIT"
      title="ATS READINESS & MATCH AUDIT"
    >
      <div className="mb-10 grid grid-cols-1 gap-6 md:grid-cols-2">
        <AuditGauge
          checks={["Single-column reading order", "Text layer and section headings", "Page density and parseability"]}
          label="Metric 01 // Structural layer"
          status="AWAITING RESUME"
        />
        <AuditGauge
          checks={["Required skill coverage", "Evidence-backed experience", "Unverified gaps kept visible"]}
          label="Metric 02 // Relevance layer"
          status="AWAITING JOB SPEC"
        />
      </div>

      <section className="mb-12 border-2 border-carbon bg-white shadow-brutal">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b-2 border-carbon bg-kraft p-5">
          <div>
            <p className="font-mono text-xs font-bold uppercase text-carbon/60">Detailed diagnostic</p>
            <h2 className="font-display text-xl font-black uppercase">AUDIT LEDGER & KEYWORD REVIEW</h2>
          </div>
          <Link className="stamped-link bg-carbon text-white" href="/tailor">OPEN TAILORING STUDIO</Link>
        </div>
        <div className="overflow-x-auto font-mono text-xs">
          <table className="w-full min-w-[640px] border-collapse text-left">
            <thead className="bg-newsprint text-[0.65rem] uppercase text-carbon/70">
              <tr className="border-b-2 border-carbon">
                <th className="px-4 py-3">Evaluation criterion</th>
                <th className="px-4 py-3">Target requirement</th>
                <th className="px-4 py-3">Candidate evidence</th>
                <th className="px-4 py-3">Status</th>
              </tr>
            </thead>
            <tbody><tr><td className="px-4 py-10 text-center text-carbon/60" colSpan={4}>No audit rows yet. Add a resume and job description to begin.</td></tr></tbody>
          </table>
        </div>
      </section>

      <div className="grid gap-6 md:grid-cols-2">
        <article className="relative border-2 border-carbon bg-kraft p-6 shadow-brutal">
          <span className="washi-tape absolute -top-3 left-6 px-3 py-1 font-mono text-[0.62rem] font-bold uppercase">Vault opportunities</span>
          <h2 className="mt-3 font-display text-xl font-black uppercase">Surface what you have already proved.</h2>
          <p className="mt-3 text-sm leading-6 text-carbon/75">Saved experience can be reviewed for relevance without inventing skills or metrics.</p>
          <Link className="stamped-link mt-5 bg-white" href="/vault">OPEN MASTER VAULT</Link>
        </article>
        <article className="border-2 border-crimson bg-[#fff8f8] p-6 shadow-[5px_5px_0_#e11d48]">
          <span className="stamp bg-white text-crimson">TRUTH RULE</span>
          <h2 className="mt-3 font-display text-xl font-black uppercase">Gaps stay gaps.</h2>
          <p className="mt-3 text-sm leading-6 text-carbon/75">If a job asks for experience that is not supported by your source material, the diagnostic should say so rather than fill it in.</p>
        </article>
      </div>
    </PageShell>
  );
}

const providers = ["Google AI", "Groq", "OpenAI", "Anthropic", "Local Ollama"] as const;
type Provider = (typeof providers)[number];

export function KeysWorkspace() {
  const [provider, setProvider] = useState<Provider>("Google AI");
  const [apiKey, setApiKey] = useState("");
  const [saved, setSaved] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    try {
      const savedKey = window.sessionStorage.getItem(`truthprint:provider-key:${provider}`);
      setApiKey(savedKey ?? "");
      setSaved(savedKey !== null);
      setMessage("");
    } catch {
      setApiKey("");
      setSaved(false);
      setMessage("Session storage is unavailable in this browser.");
    }
  }, [provider]);

  function saveKey(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!apiKey.trim()) {
      setMessage("Enter a key before saving it for this tab.");
      return;
    }

    try {
      window.sessionStorage.setItem(`truthprint:provider-key:${provider}`, apiKey.trim());
      setSaved(true);
      setMessage("Saved for this browser tab. It is not sent to the server.");
    } catch {
      setSaved(false);
      setMessage("Could not save this key in session storage. It remains only in this page.");
    }
  }

  function clearKey() {
    try {
      window.sessionStorage.removeItem(`truthprint:provider-key:${provider}`);
      setApiKey("");
      setSaved(false);
      setMessage("Removed from this browser tab.");
    } catch {
      setMessage("Could not clear session storage. Close this tab to discard the in-memory key.");
    }
  }

  return (
    <PageShell
      aside={
        <div className="grid grid-cols-3 gap-2 font-mono text-center text-[0.62rem]">
          <div className="border-2 border-carbon bg-kraft p-2"><span className="block uppercase text-carbon/60">Provider</span><strong>{provider}</strong></div>
          <div className="border-2 border-carbon bg-kraft p-2"><span className="block uppercase text-carbon/60">Key</span><strong className={saved ? "text-mint" : "text-ochre"}>{saved ? "SAVED" : "NOT SET"}</strong></div>
          <div className="border-2 border-carbon bg-kraft p-2"><span className="block uppercase text-carbon/60">Usage</span><strong>NONE</strong></div>
        </div>
      }
      description="Choose a provider and keep its credential in this browser tab. Keys are not sent to or stored by the application server."
      eyebrow="05 // BYOK"
      title="BYOK SECRET VAULT & TOKEN SURGERY"
      width="max-w-6xl"
    >
      <div className="my-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
        <section className="relative border-4 border-carbon bg-kraft p-5 shadow-brutal lg:col-span-7">
          <span className="washi-tape absolute -top-3 left-6 border border-carbon/30 px-3 py-1 font-mono text-[0.62rem] font-bold uppercase">Browser-session vault</span>
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b-2 border-carbon pb-3 pt-2">
            <h2 className="font-display text-lg font-black uppercase">Active provider selection</h2>
            <span className="font-mono text-[0.62rem] text-carbon/60">Stored in sessionStorage only</span>
          </div>
          <div className="mb-5 grid grid-cols-2 gap-2 sm:grid-cols-3">
            {providers.map((item) => (
              <button
                aria-pressed={provider === item}
                className={`border-2 border-carbon p-3 text-left font-mono text-xs font-bold shadow-brutal-sm ${provider === item ? "bg-carbon text-newsprint" : "bg-newsprint hover:bg-white"}`}
                key={item}
                onClick={() => setProvider(item)}
                type="button"
              >
                {item}
                <span className={`mt-1 block text-[0.62rem] font-normal ${provider === item ? "text-gray-300" : "text-carbon/60"}`}>{item === "Local Ollama" ? "Local endpoint" : "Bring your own key"}</span>
              </button>
            ))}
          </div>

          <form className="border-2 border-carbon bg-newsprint p-4" onSubmit={saveKey}>
            <label className="font-mono text-xs font-bold uppercase" htmlFor="provider-key">{provider} API key</label>
            <input
              autoComplete="off"
              className="mt-2 w-full border-2 border-carbon bg-white px-3 py-2 font-mono text-xs focus:outline-none focus:ring-2 focus:ring-blueprint"
              id="provider-key"
              onChange={(event) => setApiKey(event.target.value)}
              placeholder="Enter your provider key"
              type="password"
              value={apiKey}
            />
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-carbon/20 pt-3">
              <p className="max-w-sm font-mono text-[0.62rem] leading-5 text-carbon/65">The key stays in this tab. The app does not test or transmit it from this screen.</p>
              <div className="flex gap-2">
                {saved ? <button className="role-button" onClick={clearKey} type="button">CLEAR</button> : null}
                <button className="stamped-link bg-carbon text-white" type="submit">SAVE FOR THIS TAB</button>
              </div>
            </div>
            {message ? <p className="mt-3 border border-carbon/20 bg-white p-2 font-mono text-[0.68rem]" role="status">{message}</p> : null}
          </form>

          <div className="mt-4 border-2 border-dashed border-carbon bg-white p-3 font-mono text-[0.68rem] leading-5 text-carbon/70">
            <strong className="text-carbon">Storage note:</strong> Session storage is scoped to this tab and is not encrypted by the app. Clear it before closing a shared device.
          </div>
        </section>

        <div className="space-y-6 lg:col-span-5">
          <section className="border-4 border-carbon bg-kraft p-5 shadow-brutal">
            <PanelTitle detail="Client-side preparation">TOKEN SURGERY SKILLS</PanelTitle>
            <p className="mb-3 text-xs leading-5 text-carbon/65">Preparation steps for a future provider request.</p>
            <ul className="space-y-2 font-mono text-xs">
              {[
                ["Diff-only JSON patches", "Return only approved changes rather than an entire resume."],
                ["Schema pruning", "Remove empty fields before constructing a request."],
                ["Prompt minification", "Keep provider input focused on the selected evidence."]
              ].map(([title, detail]) => (
                <li className="border border-carbon bg-newsprint p-3" key={title}>
                  <strong className="block">{title}</strong><span className="mt-1 block text-[0.65rem] leading-5 text-carbon/60">{detail}</span>
                </li>
              ))}
            </ul>
          </section>
          <section className="border-4 border-carbon bg-newsprint p-4 shadow-brutal">
            <PanelTitle detail="In-memory audit">SESSION USAGE LEDGER</PanelTitle>
            <div className="grid grid-cols-3 gap-2 bg-kraft p-2 font-mono text-[0.62rem] font-bold uppercase">
              <span>Operation</span><span>Tokens</span><span>Cost</span>
            </div>
            <p className="border border-t-0 border-carbon bg-white p-5 text-center font-mono text-xs text-carbon/60">No provider operations in this session.</p>
          </section>
        </div>
      </div>
    </PageShell>
  );
}

export function VersionsWorkspace() {
  return (
    <PageShell
      aside={
        <div className="grid grid-cols-3 gap-2 font-mono text-center text-[0.62rem]">
          <div className="border-2 border-carbon bg-kraft p-2"><span className="block uppercase text-carbon/60">Snapshots</span><strong>0 saved</strong></div>
          <div className="border-2 border-carbon bg-kraft p-2"><span className="block uppercase text-carbon/60">Branches</span><strong>0 derived</strong></div>
          <div className="border-2 border-carbon bg-kraft p-2"><span className="block uppercase text-carbon/60">State</span><strong>Awaiting</strong></div>
        </div>
      }
      description="Resume versions should be immutable snapshots. No snapshots have been created in this workspace yet."
      eyebrow="06 // VERSION HISTORY"
      title="RESUME VERSION TREE & SNAPSHOTS"
      width="max-w-6xl"
    >
      <div className="my-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
        <section className="space-y-4 lg:col-span-5">
          <div className="border-4 border-carbon bg-kraft p-4 shadow-brutal">
            <PanelTitle detail="[No snapshots yet]">TIMELINE & BRANCH DAG</PanelTitle>
            <div className="relative grid min-h-72 place-items-center border-l-2 border-dashed border-carbon/30 pl-5">
              <div className="max-w-xs text-center">
                <span className="stamp text-ochre">EMPTY HISTORY</span>
                <h2 className="display-type mt-4 text-lg">Your version trail starts here.</h2>
                <p className="mt-3 text-sm leading-6 text-carbon/70">Save and approve a resume version to make the first snapshot.</p>
                <Link className="stamped-link mt-5 bg-ochre" href="/vault">OPEN MASTER VAULT</Link>
              </div>
            </div>
          </div>
        </section>
        <section className="lg:col-span-7">
          <div className="border-4 border-carbon bg-kraft p-5 shadow-brutal">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b-2 border-carbon pb-3">
              <div>
                <p className="font-mono text-xs uppercase text-carbon/60">Snapshot inspector</p>
                <h2 className="font-display text-xl font-black uppercase">NO VERSION SELECTED</h2>
              </div>
              <span className="stamp text-ochre">READ ONLY</span>
            </div>
            <div className="grid min-h-56 place-items-center border-2 border-dashed border-carbon/40 bg-newsprint p-6 text-center">
              <p className="max-w-md text-sm leading-6 text-carbon/70">When snapshots are available, this panel will show version metadata and the diff against its parent. Nothing is overwritten by a restore.</p>
            </div>
          </div>
        </section>
      </div>
    </PageShell>
  );
}

function escapeLatex(value: string): string {
  const replacements: Record<string, string> = {
    "\\": String.raw`\textbackslash{}`,
    "&": String.raw`\&`,
    "%": String.raw`\%`,
    "$": String.raw`\$`,
    "#": String.raw`\#`,
    "_": String.raw`\_`,
    "{": String.raw`\{`,
    "}": String.raw`\}`,
    "~": String.raw`\textasciitilde{}`,
    "^": String.raw`\textasciicircum{}`
  };
  return value.replace(/[\\&%$#_{}~^]/g, (character) => replacements[character] ?? character);
}

function createTex(resume: Resume): string {
  const contact = [resume.basics.location?.city, resume.basics.location?.state, resume.basics.location?.country, resume.basics.email, resume.basics.phone]
    .filter((value): value is string => Boolean(value))
    .map(escapeLatex)
    .join(" $|$ ");
  const experience = (resume.experience ?? []).map((role) => [
    String.raw`\textbf{${escapeLatex(role.title)}} -- ${escapeLatex(role.company)} \hfill ${escapeLatex(role.start)} -- ${escapeLatex(role.current ? "Present" : role.end ?? "")}`,
    String.raw`\begin{itemize}`,
    ...(role.bullets ?? []).map((bullet) => String.raw`\item ${escapeLatex(bullet.text)}`),
    String.raw`\end{itemize}`
  ].join("\n")).join("\n\n");
  const projects = (resume.projects ?? []).map((project) => [
    String.raw`\textbf{${escapeLatex(project.name)}}`,
    ...(project.bullets ?? []).map((bullet) => String.raw`\item ${escapeLatex(bullet.text)}`)
  ].join("\n")).join("\n\n");

  return [
    String.raw`\documentclass[letterpaper,10pt]{article}`,
    String.raw`\usepackage[margin=0.65in]{geometry}`,
    String.raw`\begin{document}`,
    String.raw`\begin{center}`,
    String.raw`\textbf{\Large ${escapeLatex(resume.basics.name)}}\\`,
    contact,
    String.raw`\end{center}`,
    resume.basics.summary ? `${String.raw`\section*{Summary}`}\n${escapeLatex(resume.basics.summary)}` : "",
    experience ? `${String.raw`\section*{Experience}`}\n${experience}` : "",
    projects ? `${String.raw`\section*{Projects}`}\n${projects}` : "",
    String.raw`\end{document}`
  ].filter(Boolean).join("\n\n");
}

function downloadText(name: string, text: string, type: string) {
  const url = URL.createObjectURL(new Blob([text], { type }));
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = name;
  anchor.click();
  URL.revokeObjectURL(url);
}

function ResumePaper({ resume }: { resume: Resume }) {
  const roles = resume.experience ?? [];
  const projects = resume.projects ?? [];

  return (
    <article className="min-h-[30rem] border-2 border-carbon bg-white p-5 shadow-brutal">
      <header className="mb-5 border-b border-carbon pb-3 text-center">
        <h2 className="font-sans text-lg font-bold uppercase tracking-wide">{resume.basics.name}</h2>
        {resume.basics.headline ? <p className="mt-1 text-xs">{resume.basics.headline}</p> : null}
        <p className="mt-1 font-mono text-[0.62rem] text-carbon/70">
          {[resume.basics.email, resume.basics.phone, resume.basics.location?.city, resume.basics.location?.state].filter(Boolean).join(" · ")}
        </p>
      </header>
      {roles.length ? (
        <section className="mb-4">
          <h3 className="mb-2 border-b border-carbon pb-1 font-sans text-xs font-bold uppercase">Experience</h3>
          {roles.map((role) => (
            <div className="mb-3 text-xs" key={role.id}>
              <div className="flex flex-wrap justify-between gap-2 font-sans font-bold"><span>{role.title} — {role.company}</span><span>{role.start} – {role.current ? "Present" : role.end ?? ""}</span></div>
              <ul className="mt-1 list-disc space-y-1 pl-4">{(role.bullets ?? []).map((bullet) => <li key={bullet.id}>{bullet.text}</li>)}</ul>
            </div>
          ))}
        </section>
      ) : null}
      {projects.length ? (
        <section>
          <h3 className="mb-2 border-b border-carbon pb-1 font-sans text-xs font-bold uppercase">Selected projects</h3>
          {projects.map((project) => <p className="mb-2 text-xs" key={project.id}><strong>{project.name}</strong>{project.description ? ` — ${project.description}` : ""}</p>)}
        </section>
      ) : null}
      {roles.length === 0 && projects.length === 0 ? <p className="mt-10 text-center text-sm text-carbon/60">Add verified experience or a project in the Master Vault to build this preview.</p> : null}
    </article>
  );
}

export function ExportWorkspace() {
  const vault = useMasterVault();
  const [message, setMessage] = useState("");
  const available = !vault.isLoading && vault.data.basics.name.trim().length > 0;
  const tex = available ? createTex(vault.data) : "";

  async function copyTex() {
    try {
      await navigator.clipboard.writeText(tex);
      setMessage("LaTeX source copied.");
    } catch {
      setMessage("Clipboard access was denied by this browser.");
    }
  }

  return (
    <PageShell
      aside={
        <div className="grid grid-cols-2 gap-2 font-mono text-center text-[0.62rem]">
          <div className="border-2 border-carbon bg-kraft p-2"><span className="block uppercase text-carbon/60">Source</span><strong>{available ? "VAULT" : "NONE"}</strong></div>
          <div className="border-2 border-carbon bg-kraft p-2"><span className="block uppercase text-carbon/60">PDF compiler</span><strong>NOT SET</strong></div>
        </div>
      }
      description="Export source from the current Master Vault data. PDF compilation remains unavailable until a compiler is connected."
      eyebrow="07 // EXPORT"
      title="EXPORT & COMPILATION TRAY"
      width="max-w-6xl"
    >
      {vault.error ? <p className="mb-5 border-2 border-crimson bg-white p-3 font-mono text-xs text-crimson" role="alert">{vault.error}</p> : null}
      <div className="my-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-5">
          <section className="relative border-4 border-carbon bg-kraft p-5 shadow-brutal">
            <span className="washi-tape absolute -top-3 right-6 border border-carbon/30 px-3 py-1 font-mono text-[0.6rem] font-bold uppercase">Requires approved source data</span>
            <h2 className="mt-2 font-display text-lg font-black uppercase">OPTION 01: COMPILED ATS PDF</h2>
            <p className="mt-3 text-xs leading-5 text-carbon/70">A PDF compiler is not connected in this build. You can still review the current profile preview and export its LaTeX source.</p>
            <button className="stamped-link mt-5 w-full cursor-not-allowed justify-center bg-carbon text-white opacity-50" disabled type="button">PDF COMPILER NOT CONFIGURED</button>
          </section>

          <section className="border-4 border-carbon bg-newsprint p-5 shadow-brutal">
            <h2 className="font-display text-lg font-black uppercase">OPTION 02: RAW LATEX SOURCE</h2>
            <p className="mt-3 text-xs leading-5 text-carbon/70">Generate a text file from public fields in your Master Vault. Private hiring details are not included.</p>
            <div className="mt-4 flex flex-wrap gap-2">
              <button className="stamped-link bg-carbon text-white disabled:cursor-not-allowed disabled:opacity-50" disabled={!available} onClick={() => downloadText("resume.tex", tex, "application/x-tex")} type="button">DOWNLOAD .TEX</button>
              <button className="stamped-link bg-kraft disabled:cursor-not-allowed disabled:opacity-50" disabled={!available} onClick={() => void copyTex()} type="button">COPY CODE</button>
            </div>
            <p aria-live="polite" className="mt-3 min-h-5 font-mono text-[0.65rem] text-mint">{message}</p>
          </section>

          <section className="border-2 border-carbon bg-kraft p-4 font-mono text-xs">
            <h2 className="mb-2 flex justify-between border-b border-carbon pb-2 font-bold uppercase"><span>Export pre-flight</span><span className="text-ochre">NOT RUN</span></h2>
            <ul className="space-y-2 text-[0.68rem] text-carbon/70">
              <li>— Single-column flow</li>
              <li>— Searchable text layer</li>
              <li>— Page density</li>
              <li>— Private fields omitted</li>
            </ul>
          </section>
        </div>

        <section className="lg:col-span-7">
          <div className="flex h-full flex-col border-4 border-carbon bg-kraft p-4 shadow-brutal">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-3 border-b-2 border-carbon pb-3">
              <h2 className="font-display text-base font-black uppercase">ATS RESUME PREVIEW</h2>
              <span className="font-mono text-[0.62rem] text-carbon/60">{vault.isLoading ? "LOADING VAULT" : available ? "CURRENT VAULT DATA" : "NO PROFILE"}</span>
            </div>
            {available ? <ResumePaper resume={vault.data} /> : (
              <div className="grid min-h-[30rem] flex-1 place-items-center border-2 border-dashed border-carbon/40 bg-newsprint p-6 text-center">
                <div>
                  <span className="stamp text-ochre">{vault.isLoading ? "LOADING" : "NO PROFILE"}</span>
                  <h3 className="display-type mt-4 text-xl">{vault.isLoading ? "Loading your source data." : "Start with your verified history."}</h3>
                  <p className="mt-3 max-w-sm text-sm leading-6 text-carbon/70">Save your details in the Master Vault before preparing an export.</p>
                  <Link className="stamped-link mt-5 bg-ochre" href="/vault">OPEN MASTER VAULT</Link>
                </div>
              </div>
            )}
            <pre className="custom-scroll mt-4 max-h-80 overflow-auto border-2 border-carbon bg-zinc-900 p-4 font-mono text-[0.68rem] leading-5 text-zinc-200">{available ? tex : String.raw`% Resume source will appear when the Master Vault has a name.`}</pre>
          </div>
        </section>
      </div>
    </PageShell>
  );
}
