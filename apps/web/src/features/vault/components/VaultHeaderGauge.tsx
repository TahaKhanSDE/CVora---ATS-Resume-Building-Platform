type VaultHeaderGaugeProps = {
  experienceCount: number;
};

export function VaultHeaderGauge({ experienceCount }: VaultHeaderGaugeProps) {
  return (
    <header className="vault-header">
      <div className="vault-heading">
        <div className="vault-kicker-row">
          <span className="stamp vault-schema-stamp">[SCHEMA: RESUME.SCHEMA.JSON]</span>
          <span className="vault-memory-label">Client-Side Memory Bank</span>
        </div>
        <h1>MASTER EXPERIENCE VAULT</h1>
        <p>
          Your unconstrained career catalog. Add every technical nuance here. Use toggles to index items into the{" "}
          <strong>⭐ Master RAG Memory</strong> or pin them to the{" "}
          <strong>📄 1-Page Active ATS Draft</strong>.
        </p>
      </div>
      <div className="vault-budget">
        <div className="vault-budget-title">
          <strong>1-Page ATS Budget:</strong>
          <span className="stamp">{experienceCount}/20 Lines ({Math.round((experienceCount / 20) * 100)}%)</span>
        </div>
        <div className="vault-budget-track" aria-label={`${experienceCount} of 20 resume lines used`}>
          <div style={{ width: `${Math.min(100, (experienceCount / 20) * 100)}%` }} />
        </div>
        <div className="vault-budget-meta">
          <span>Safe Density</span>
          <span>Max ATS 1-Page Cap</span>
        </div>
      </div>
    </header>
  );
}
