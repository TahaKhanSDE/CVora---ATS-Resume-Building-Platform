"use client";

import type { Resume } from "@truthprint/resume-schema";
import { useState, type FormEvent } from "react";

import { ExperienceCard } from "./ExperienceCard";
import { ExperienceForm, type NewExperience } from "./ExperienceForm";
import { VaultHeaderGauge } from "./VaultHeaderGauge";
import { VaultTabs, type VaultTab } from "./VaultTabs";
import { useMasterVault } from "../hooks/useMasterVault";

function createId(): string {
  return crypto.randomUUID();
}

function appendExperience(data: Resume, experience: NewExperience): Resume {
  return {
    ...data,
    experience: [
      {
        id: createId(),
        company: experience.company,
        title: experience.title,
        start: experience.start,
        ...(experience.current ? { current: true } : {}),
        bullets: [{ id: createId(), text: experience.bullet }]
      },
      ...(data.experience ?? [])
    ]
  };
}

export function VaultWorkspace() {
  const vault = useMasterVault();
  const [activeTab, setActiveTab] = useState<VaultTab>("experience");

  async function saveName(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    await vault.persist(vault.data);
  }

  function updateName(value: string) {
    vault.setData((current) => ({ ...current, basics: { ...current.basics, name: value } }));
  }

  async function addExperience(experience: NewExperience) {
    await vault.persist(appendExperience(vault.data, experience));
  }

  async function removeExperience(id: string) {
    await vault.persist({ ...vault.data, experience: (vault.data.experience ?? []).filter((experience) => experience.id !== id) });
  }

  async function savePrivate(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    await vault.persist(vault.data);
  }

  if (vault.isLoading) {
    return <main className="editorial-shell py-12"><p className="font-mono text-sm">Loading the Master Vault…</p></main>;
  }

  const hasName = vault.data.basics.name.trim().length > 0;
  const experiences = vault.data.experience ?? [];

  return (
    <main className="vault-page">
      <VaultHeaderGauge experienceCount={experiences.length} />
      {vault.error === undefined ? null : <p className="border-2 border-crimson bg-white p-4 font-mono text-sm text-crimson" role="alert">{vault.error}</p>}

      <VaultTabs
        activeTab={activeTab}
        experienceCount={experiences.length}
        onChange={setActiveTab}
        projectCount={(vault.data.projects ?? []).length}
      />

      {activeTab === "experience" ? (
        <section aria-labelledby="vault-panel-experience" id="vault-panel-experience" role="tabpanel" className="vault-experience-panel">
          <ExperienceForm disabled={vault.isSaving || !hasName} onCreate={addExperience} />
          <div className="vault-experience-list">
            {experiences.length === 0 ? <p className="brutal-panel p-5 text-carbon/70">{hasName ? "Add a real role and one verified bullet. This vault starts empty by design." : "Add your full name in Raw JSON Schema before saving experience."}</p> : experiences.map((experience) => <ExperienceCard experience={experience} key={experience.id} onRemove={removeExperience} removing={vault.isSaving} />)}
          </div>
        </section>
      ) : null}

      {activeTab === "projects" ? (
        <section className="brutal-panel vault-secondary-panel" id="vault-panel-projects" role="tabpanel">
          <p className="kicker">Project evidence</p>
          <h2>Projects & Builds</h2>
          {(vault.data.projects ?? []).length === 0 ? <p>No projects have been added yet.</p> : <pre>{JSON.stringify(vault.data.projects, null, 2)}</pre>}
        </section>
      ) : null}

      {activeTab === "skills" ? (
        <section className="brutal-panel vault-secondary-panel" id="vault-panel-skills" role="tabpanel">
          <p className="kicker">Skill taxonomy</p>
          <h2>Skills & Tools</h2>
          {(vault.data.skills ?? []).length === 0 ? <p>No skills have been added yet.</p> : <pre>{JSON.stringify(vault.data.skills, null, 2)}</pre>}
        </section>
      ) : null}

      {activeTab === "private" ? (
        <form aria-labelledby="vault-panel-private" className="brutal-panel max-w-2xl p-5" id="vault-panel-private" onSubmit={savePrivate} role="tabpanel">
          <p className="kicker">India hiring conventions</p>
          <h2 className="mt-2 text-xl font-black uppercase">Private by default</h2>
          <p className="mt-3 leading-6 text-carbon/75">These fields stay in the vault and are never rendered unless a future approved resume explicitly opts in.</p>
          <label className="mt-5 block font-mono text-xs font-bold">Notice period (days)<input className="mt-1 block w-full border-2 border-carbon bg-white p-2" max="365" min="0" onChange={(event) => vault.setData((current) => ({ ...current, private: { ...current.private, notice_period_days: event.target.value === "" ? undefined : Number(event.target.value) } }))} type="number" value={vault.data.private?.notice_period_days ?? ""} /></label>
          <button className="stamped-link mt-5 bg-white disabled:cursor-not-allowed disabled:opacity-50" disabled={vault.isSaving || !hasName} type="submit">Save private details</button>
        </form>
      ) : null}

      {activeTab === "schema" ? (
        <section aria-labelledby="vault-panel-schema" className="brutal-panel max-w-4xl p-5" id="vault-panel-schema" role="tabpanel">
          <form className="vault-name-form" onSubmit={saveName}>
            <label>
              Full name
              <input onChange={(event) => updateName(event.target.value)} placeholder="Enter the name used on your resume" value={vault.data.basics.name} />
            </label>
            <button disabled={vault.isSaving || !hasName} type="submit">Save identity</button>
          </form>
          <p className="kicker">Canonical profile payload</p>
          <p className="mt-3 text-sm leading-6 text-carbon/75">This is the exact structured data validated by the API. It does not expose secrets or AI configuration.</p>
          <pre className="mt-5 overflow-x-auto border-2 border-carbon bg-carbon p-4 text-xs leading-6 text-newsprint">{JSON.stringify(vault.data, null, 2)}</pre>
        </section>
      ) : null}
    </main>
  );
}
