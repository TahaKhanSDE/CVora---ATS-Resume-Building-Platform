export type VaultTab = "experience" | "projects" | "skills" | "private" | "schema";

type VaultTabsProps = {
  activeTab: VaultTab;
  experienceCount: number;
  onChange: (tab: VaultTab) => void;
  projectCount: number;
};

const tabs: Array<{ id: VaultTab; label: string }> = [
  { id: "experience", label: "💼  01 / Work Experience" },
  { id: "projects", label: "🛠️  02 / Projects & Builds" },
  { id: "skills", label: "⚡  03 / Skills & Tools" },
  { id: "private", label: "🇮🇳 04 / India Market Conventions" },
  { id: "schema", label: "{ }  Raw JSON Schema" }
];

export function VaultTabs({ activeTab, experienceCount, onChange, projectCount }: VaultTabsProps) {
  return (
    <div className="vault-tablist" role="tablist" aria-label="Master Vault sections">
      {tabs.map((tab) => (
        <button
          aria-controls={`vault-panel-${tab.id}`}
          aria-selected={activeTab === tab.id}
          className="role-button vault-tab"
          key={tab.id}
          onClick={() => onChange(tab.id)}
          role="tab"
          type="button"
        >
          {tab.label}
          {tab.id === "experience" ? ` (${experienceCount})` : null}
          {tab.id === "projects" ? ` (${projectCount})` : null}
        </button>
      ))}
    </div>
  );
}
