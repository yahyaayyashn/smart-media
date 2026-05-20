import { cn } from '@/lib/cn';

type Status = 'online' | 'offline' | 'warning';

const colorMap: Record<Status, string> = {
  online: 'bg-success',
  offline: 'bg-content-text-subtle',
  warning: 'bg-warning',
};

const pulseMap: Record<Status, string> = {
  online: 'animate-pulse-dot',
  offline: '',
  warning: 'animate-pulse-warn',
};

const labelMap: Record<Status, string> = {
  online: 'Online',
  offline: 'Offline',
  warning: 'Warning',
};

const labelColorMap: Record<Status, string> = {
  online: 'text-success',
  offline: 'text-content-text-muted',
  warning: 'text-warning',
};

export function StatusDot({ status, showLabel = false, className }: { status: Status; showLabel?: boolean; className?: string }) {
  return (
    <span className={cn('inline-flex items-center gap-2', className)}>
      <span className={cn('w-2 h-2 rounded-full', colorMap[status], pulseMap[status])} />
      {showLabel && <span className={cn('text-xs font-medium', labelColorMap[status])}>{labelMap[status]}</span>}
    </span>
  );
}
