import { CheckCircle2, XCircle, AlertTriangle, Info, X } from 'lucide-react';
import { useUIStore, type ToastVariant } from '@/stores/uiStore';
import { cn } from '@/lib/cn';

const iconMap: Record<ToastVariant, React.ReactNode> = {
  success: <CheckCircle2 size={18} className="text-success" />,
  error: <XCircle size={18} className="text-danger" />,
  warning: <AlertTriangle size={18} className="text-warning" />,
  info: <Info size={18} className="text-primary" />,
};

const accentMap: Record<ToastVariant, string> = {
  success: 'border-l-success',
  error: 'border-l-danger',
  warning: 'border-l-warning',
  info: 'border-l-primary',
};

export function ToastViewport() {
  const toasts = useUIStore((s) => s.toasts);
  const dismiss = useUIStore((s) => s.dismissToast);

  return (
    <div className="fixed top-4 right-4 z-[60] flex flex-col gap-2 w-[320px] pointer-events-none">
      {toasts.map((t) => (
        <div
          key={t.id}
          className={cn(
            'bg-content-card rounded-lg border border-content-border border-l-4 px-4 py-3 flex items-start gap-3 shadow-lg',
            'animate-slide-in-right pointer-events-auto',
            accentMap[t.variant],
          )}
        >
          <span className="mt-0.5">{iconMap[t.variant]}</span>
          <p className="flex-1 text-sm text-content-text-primary leading-relaxed">{t.message}</p>
          <button
            onClick={() => dismiss(t.id)}
            className="text-content-text-muted hover:text-content-text-primary transition-colors"
            aria-label="Tutup notifikasi"
          >
            <X size={14} />
          </button>
        </div>
      ))}
    </div>
  );
}
