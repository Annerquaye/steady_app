import React from 'react';
import { Check, Lock } from 'lucide-react';

export default function FeatureList({ title, items, locked = false }) {
  const Icon = locked ? Lock : Check;
  const iconClass = locked
    ? 'w-4 h-4 mt-0.5 flex-shrink-0 text-muted-foreground'
    : 'w-4 h-4 mt-0.5 flex-shrink-0 text-primary';

  return (
    <div className="rounded-2xl border border-border bg-card p-4">
      <p className="text-xs font-bold uppercase tracking-wide text-muted-foreground mb-3">{title}</p>
      <ul className="space-y-2.5">
        {items.map(({ label, hint }) => (
          <li key={label} className="flex items-start gap-2.5 text-sm">
            <Icon className={iconClass} />
            <span>
              <span className="font-medium">{label}</span>
              {hint && <span className="block text-xs text-muted-foreground">{hint}</span>}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
