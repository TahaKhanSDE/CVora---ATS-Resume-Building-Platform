import Link from "next/link";

type RouteBoundaryProps = {
  description: string;
  eyebrow: string;
  title: string;
};

export function RouteBoundary({ description, eyebrow, title }: RouteBoundaryProps) {
  return (
    <main className="editorial-shell py-12 sm:py-16">
      <section className="brutal-panel max-w-3xl p-6 sm:p-10">
        <p className="kicker">{eyebrow}</p>
        <h1 className="display-type mt-4 text-5xl sm:text-6xl">{title}</h1>
        <p className="mt-6 max-w-2xl text-lg leading-8 text-carbon/80">{description}</p>
        <p className="mt-8 border-y-2 border-carbon py-4 font-mono text-sm leading-6">
          This route has a live application boundary and will receive its feature workflow next. It intentionally does not simulate persistence, AI results, or exports before the corresponding contract exists.
        </p>
        <Link className="stamped-link mt-8 bg-ochre" href="/">
          Return to the atelier
        </Link>
      </section>
    </main>
  );
}
