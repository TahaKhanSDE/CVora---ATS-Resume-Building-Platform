import type { Resume } from "@truthprint/resume-schema";

type ExperienceCardProps = {
  experience: NonNullable<Resume["experience"]>[number];
  onRemove: (id: string) => void;
  removing: boolean;
};

export function ExperienceCard({ experience, onRemove, removing }: ExperienceCardProps) {
  return (
    <article className="brutal-panel p-5">
      <div className="flex flex-wrap items-start justify-between gap-4 border-b-2 border-carbon pb-3">
        <div>
          <h3 className="text-lg font-black uppercase">{experience.title}</h3>
          <p className="mt-1 font-mono text-xs">{experience.company} · since {experience.start}</p>
        </div>
        <button className="border-2 border-crimson bg-white px-3 py-2 font-mono text-xs font-black uppercase text-crimson disabled:opacity-50" disabled={removing} onClick={() => onRemove(experience.id)} type="button">Remove</button>
      </div>
      <ul className="mt-4 space-y-2 text-sm leading-6">
        {(experience.bullets ?? []).map((bullet) => <li key={bullet.id}>• {bullet.text}</li>)}
      </ul>
      <p className="mt-4 font-mono text-[0.65rem] font-bold text-mint">VERIFIED SOURCE · {experience.id}</p>
    </article>
  );
}
