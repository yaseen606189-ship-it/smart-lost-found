import type { LucideIcon } from 'lucide-react';

export default function StatCard({ icon: Icon, label, value, tone, hint }: { icon: LucideIcon; label: string; value: number; tone: 'blue' | 'cyan' | 'amber' | 'green'; hint?: string }) {
  return (
    <div className="stat">
      <div className={`stat-icon tone-${tone}`}>
        <Icon size={20} aria-hidden="true" />
      </div>
      <div>
        <small>{label}</small>
        <strong>{value}</strong>
        {hint && <em>{hint}</em>}
      </div>
    </div>
  );
}
