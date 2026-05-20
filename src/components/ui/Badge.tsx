import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';

type Tone = 'neutral' | 'blue' | 'teal' | 'purple' | 'pink' | 'orange' | 'success' | 'warning' | 'danger' | 'gray';

const tones: Record<Tone, string> = {
  neutral: 'bg-content-bg text-content-text-muted',
  blue: 'bg-primary-light text-primary',
  teal: 'bg-teal-muted text-teal',
  purple: 'bg-purple-muted text-purple',
  pink: 'bg-purple-muted text-purple',
  orange: 'bg-orange-muted text-orange',
  success: 'bg-success-muted text-success-text',
  warning: 'bg-warning-muted text-warning-text',
  danger: 'bg-danger-muted text-danger-text',
  gray: 'bg-content-bg text-content-text-muted',
};

export function Badge({
  children,
  tone = 'neutral',
  className,
}: {
  children: ReactNode;
  tone?: Tone;
  className?: string;
}) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-medium',
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}
