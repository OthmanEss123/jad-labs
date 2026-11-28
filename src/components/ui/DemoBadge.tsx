import { t } from "@/lib/i18n";

export function DemoBadge({ light = false, label }: { light?: boolean; label?: string }) {
  return (
    <span className={`badge${light ? " badge--light" : ""}`} title="Contenu de démonstration, non publié en production">
      {label ?? t.common.demo}
    </span>
  );
}

export function DemoNote({ children }: { children: React.ReactNode }) {
  return (
    <p className="demo-note" role="note">
      <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
        <circle cx="12" cy="12" r="9" />
        <path d="M12 11v5M12 8v.01" strokeLinecap="round" />
      </svg>
      <span>{children}</span>
    </p>
  );
}
