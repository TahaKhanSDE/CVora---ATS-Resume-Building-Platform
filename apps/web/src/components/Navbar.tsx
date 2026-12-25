"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSoundEffects } from "./SoundEffects";

type NavbarProps = {
  onLaunchStudio: () => void;
};

const primaryLinks = [
  { href: "/", number: "01", label: "Landing Atelier" },
  { href: "/vault", number: "02", label: "Master Vault" },
  { href: "/tailor", number: "03", label: "Tailoring Studio" },
  { href: "/diagnostic", number: "04", label: "ATS Diagnostic" },
  { href: "/keys", number: "05", label: "BYOK Vault" },
  { href: "/versions", number: "06", label: "Version DAG" },
  { href: "/export", number: "07", label: "Export Tray" }
];

export function Navbar({ onLaunchStudio }: NavbarProps) {
  const pathname = usePathname();
  const { audioEnabled, toggleAudio } = useSoundEffects();

  return (
    <header className="sticky top-0 z-40 border-b-2 border-carbon bg-newsprint/90 px-4 py-3 backdrop-blur-md sm:px-8">
      <div className="navbar-shell">
        <div className="navbar-brand-group">
          <div className="navbar-logo-group">
            <Link className="brand-mark no-underline" href="/">
              TRUTH<span className="brand-slashes">//</span>PRINT
            </Link>
            <span className="stamp nav-brand-stamp -rotate-2 bg-crimson/5 text-crimson">ATS-READY</span>
          </div>
          <span className="navbar-version hidden md:inline-block">v0.9-byok</span>
        </div>
        <nav aria-label="Primary navigation" className="nav-scroll">
          {primaryLinks.map((link) => (
            <Link
              aria-current={pathname === link.href ? "page" : undefined}
              className="nav-tab"
              data-fx="click"
              href={link.href}
              key={link.href}
            >
              {link.number}. {link.label}
            </Link>
          ))}
        </nav>
        <div className="navbar-tools">
          <button
            aria-pressed={audioEnabled}
            className="audio-toggle"
            onClick={toggleAudio}
            title="Toggle Mechanical Typewriter & Stamp Clicks"
            type="button"
          >
            <span aria-hidden="true">{audioEnabled ? "🔊" : "🔇"}</span>
            <span className="hidden sm:inline">FX: {audioEnabled ? "ON" : "OFF"}</span>
          </button>
          <Link className="navbar-vault-link" data-fx="paper" href="/vault">Master Vault</Link>
          <button className="launch-ticket" data-fx="stamp" onClick={onLaunchStudio} type="button">LAUNCH STUDIO <span aria-hidden="true">→</span></button>
        </div>
      </div>
    </header>
  );
}
