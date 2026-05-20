import type { LucideIcon } from 'lucide-react';
import { cn } from '@/lib/cn';

type IconTone = 'blue' | 'green' | 'orange' | 'purple' | 'pink' | 'teal';

interface StatCardProps {
  label: string;
  value: string | number;
  changePercent?: number;
  hint?: string;
  icon?: LucideIcon;
  iconTone?: IconTone;
}

const iconTones: Record<IconTone, { bg: string; text: string }> = {
  blue: { bg: 'bg-primary-light', text: 'text-primary' },
  green: { bg: 'bg-green-muted', text: 'text-green' },
  orange: { bg: 'bg-orange-muted', text: 'text-orange' },
  purple: { bg: 'bg-purple-muted', text: 'text-purple' },
  pink: { bg: 'bg-purple-muted', text: 'text-purple' },
  teal: { bg: 'bg-teal-muted', text: 'text-teal' },
};

export function StatCard({ label, value, changePercent, hint, icon: Icon, iconTone = 'blue' }: StatCardProps) {
  const positive = (changePercent ?? 0) >= 0;
  const tone = iconTones[iconTone];
  return (
    <div className="card flex flex-col gap-3">
      <div className="flex items-start justify-between">
        <p className="text-xs font-medium text-content-text-muted uppercase tracking-wide">{label}</p>
        {Icon && (
          <div className={cn('w-10 h-10 rounded-lg flex items-center justify-center shrink-0', tone.bg)}>
            <Icon size={18} className={tone.text} />
          </div>
        )}
      </div>

      <p className="font-display font-bold text-3xl text-content-text-primary truncate">{value}</p>

      <div className="flex items-center gap-1.5">
        {typeof changePercent === 'number' && (
          <span className={cn('text-xs font-semibold', positive ? 'text-success' : 'text-danger')}>
            {positive ? '↑' : '↓'} {positive ? '+' : ''}
            {changePercent}%
          </span>
        )}
        <span className="text-xs text-content-text-muted">{hint ?? 'vs bulan lalu'}</span>
      </div>
    </div>
  );
}
