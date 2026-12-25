"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

type PreviewTab = "pdf" | "tex";

type PreviewDrawerProps = {
  isOpen: boolean;
  onClose: () => void;
};

const drawerTransitionDurationMs = 300;

const emptyTexPreview = String.raw`\documentclass[letterpaper,10pt]{article}
\begin{document}
% A resume preview will appear after you save verified profile details
% and approve a tailoring run.
\end{document}`;

export function PreviewDrawer({ isOpen, onClose }: PreviewDrawerProps) {
  const [activeTab, setActiveTab] = useState<PreviewTab>("pdf");
  const [shouldRender, setShouldRender] = useState(false);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (isOpen) {
      setShouldRender(true);
      return;
    }

    if (!shouldRender) return;

    const duration = window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ? 0
      : drawerTransitionDurationMs;
    const timeout = window.setTimeout(() => setShouldRender(false), duration);
    return () => window.clearTimeout(timeout);
  }, [isOpen, shouldRender]);

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") onClose();
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!shouldRender) return null;

  return (
    <div
      className={`studio-drawer-backdrop ${isOpen ? "is-open" : "is-closing"}`}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      role="presentation"
    >
      <aside
        aria-labelledby="studio-drawer-title"
        aria-modal="true"
        className="studio-drawer"
        role="dialog"
      >
        <header className="studio-drawer-header">
          <div className="flex flex-wrap items-center gap-3">
            <h2 className="display-type text-lg" id="studio-drawer-title">STUDIO PREVIEW</h2>
            <div aria-label="Preview format" className="studio-drawer-tabs" role="tablist">
              <button
                aria-controls="studio-preview-pdf"
                aria-selected={activeTab === "pdf"}
                className={activeTab === "pdf" ? "studio-drawer-tab is-active" : "studio-drawer-tab"}
                id="studio-tab-pdf"
                onClick={() => setActiveTab("pdf")}
                role="tab"
                type="button"
              >
                ATS PDF View
              </button>
              <button
                aria-controls="studio-preview-tex"
                aria-selected={activeTab === "tex"}
                className={activeTab === "tex" ? "studio-drawer-tab is-active" : "studio-drawer-tab"}
                id="studio-tab-tex"
                onClick={() => setActiveTab("tex")}
                role="tab"
                type="button"
              >
                LaTeX Source (.tex)
              </button>
            </div>
          </div>
          <button
            aria-label="Close studio preview"
            className="studio-drawer-close"
            onClick={onClose}
            ref={closeButtonRef}
            type="button"
          >
            ✕ CLOSE
          </button>
        </header>

        <div className="studio-drawer-content">
          {activeTab === "pdf" ? (
            <section
              aria-labelledby="studio-tab-pdf"
              className="resume-preview-sheet"
              id="studio-preview-pdf"
              role="tabpanel"
            >
              <div className="resume-preview-empty">
                <span className="stamp text-crimson">NO APPROVED VERSION</span>
                <h3 className="display-type mt-5 text-2xl">Your story, ready when you are.</h3>
                <p className="mt-4 max-w-md text-sm leading-6 text-carbon/75">
                  Add verified experience in your Master Vault, then review and approve a tailored draft to preview it here.
                </p>
                <Link className="stamped-link mt-6 bg-ochre" href="/vault" onClick={onClose}>
                  OPEN MASTER VAULT
                </Link>
              </div>
            </section>
          ) : (
            <section
              aria-labelledby="studio-tab-tex"
              className="studio-tex-panel"
              id="studio-preview-tex"
              role="tabpanel"
            >
              <div className="flex items-center justify-between gap-3 border-b border-gray-700 pb-3 font-mono text-xs text-gray-400">
                <span>resume-preview.tex</span>
                <span className="text-ochre">AWAITING APPROVAL</span>
              </div>
              <pre className="mt-4 overflow-x-auto whitespace-pre-wrap font-mono text-xs leading-6 text-gray-200">{emptyTexPreview}</pre>
            </section>
          )}
        </div>

        <footer className="studio-drawer-footer">
          <p className="font-mono text-[0.68rem] text-carbon/70">
            Export is available for an approved resume version.
          </p>
          <div className="flex flex-wrap items-center gap-2">
            <Link className="stamped-link bg-white" href="/tailor" onClick={onClose}>TAILOR A RESUME</Link>
            <Link className="stamped-link bg-carbon text-white" href="/export" onClick={onClose}>OPEN EXPORT TRAY</Link>
          </div>
        </footer>
      </aside>
    </div>
  );
}
