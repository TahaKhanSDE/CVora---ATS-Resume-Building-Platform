"use client";

import { useState, type FormEvent } from "react";

export type NewExperience = {
  bullet: string;
  company: string;
  current?: boolean;
  start: string;
  title: string;
};

type ExperienceFormProps = {
  disabled: boolean;
  onCreate: (value: NewExperience) => void;
};

const initialValue: NewExperience = { bullet: "", company: "", start: "", title: "" };

export function ExperienceForm({ disabled, onCreate }: ExperienceFormProps) {
  const [value, setValue] = useState<NewExperience>(initialValue);
  const [error, setError] = useState<string | undefined>();

  function update(field: keyof NewExperience, fieldValue: string) {
    setValue((current) => ({ ...current, [field]: fieldValue }));
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const candidate = {
      bullet: value.bullet.trim(),
      company: value.company.trim(),
      start: value.start.trim(),
      title: value.title.trim()
    };

    if (!candidate.company || !candidate.title || !candidate.start || !candidate.bullet) {
      setError("Add company, title, start month, and one verified bullet.");
      return;
    }

    const timeline = candidate.start.match(/^(\d{4})(?:-(0[1-9]|1[0-2]))?(?:\s*[—–-]\s*(present))?$/i);
    if (timeline === null) {
      setError("Use a year or YYYY-MM, optionally followed by — Present.");
      return;
    }

    setError(undefined);
    onCreate({
      ...candidate,
      current: timeline[3] !== undefined,
      start: `${timeline[1]}-${timeline[2] ?? "01"}`
    });
    setValue(initialValue);
  }

  return (
    <form className="vault-entry-panel" onSubmit={submit}>
      <span className="washi-tape vault-tape">ADD CAREER MILESTONE</span>
      <div className="vault-entry-grid">
        <label>Company / Org<input placeholder="e.g. Swiggy, Zerodha, Google" disabled={disabled} onChange={(event) => update("company", event.target.value)} value={value.company} /></label>
        <label>Role / Title<input placeholder="e.g. Senior Backend Engineer" disabled={disabled} onChange={(event) => update("title", event.target.value)} value={value.title} /></label>
        <label>Timeline<input placeholder="e.g. 2023 — Present" disabled={disabled} onChange={(event) => update("start", event.target.value)} value={value.start} /></label>
      </div>
      <label className="vault-bullet-label">
        Quantified Achievement Bullet <em>(Include real metrics: % speed, req/sec, scale)</em>
        <textarea placeholder="e.g. Scaled Redis asynchronous task workers using BullMQ, cutting p99 payload latency by 42% under 8M daily event volume." disabled={disabled} maxLength={300} onChange={(event) => update("bullet", event.target.value)} value={value.bullet} />
      </label>
      {error === undefined ? null : <p className="mt-3 font-mono text-xs font-bold text-crimson" role="alert">{error}</p>}
      <div className="vault-form-footer">
        <span>Truthfulness Rule: Grounded references are assigned immutable UUIDs.</span>
        <button className="vault-add-button" disabled={disabled} type="submit">+ Append to Master Vault</button>
      </div>
    </form>
  );
}
