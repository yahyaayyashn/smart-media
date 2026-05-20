import type { LucideIcon } from 'lucide-react';
import type { ReactNode } from 'react';
import { Inbox } from 'lucide-react';

export function Empty({
  title = 'Belum ada data',
  description,
  icon: Icon = Inbox,
  action,
}: {
  title?: string;
  description?: string;
  icon?: LucideIcon;
  action?: ReactNode;
}) {
  return (
    <div className="flex flex-col items-center justify-center text-center py-16 px-6">
      <div className="w-14 h-14 rounded-full bg-content-bg flex items-center justify-center text-content-text-muted mb-4">
        <Icon size={22} />
      </div>
      <h4 className="font-display font-semibold text-base mb-1 text-content-text-primary">{title}</h4>
      {description && <p className="text-sm text-content-text-muted max-w-sm">{description}</p>}
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}
