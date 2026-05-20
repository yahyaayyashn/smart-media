import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { format } from 'date-fns';
import {
  ArrowLeft,
  CalendarDays,
  Clock,
  ListMusic,
  MapPin,
  MonitorSmartphone,
  RefreshCw,
  Trash2,
  Wifi,
} from 'lucide-react';
import { PageHeader } from '@/components/layout/PageHeader';
import { Button } from '@/components/ui/Button';
import { Card, CardHeader } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { StatusDot } from '@/components/ui/StatusDot';
import { Skeleton } from '@/components/ui/Skeleton';
import { ConfirmDialog } from '@/components/ui/Modal';
import { useDeleteDevice, useDevice, useSyncDevice } from '@/hooks/useDevices';
import { useSchedules } from '@/hooks/useSchedules';
import { useUIStore } from '@/stores/uiStore';

const repeatLabel = { once: 'Sekali', daily: 'Harian', weekly: 'Mingguan' } as const;
const statusLabel = { active: 'Aktif', upcoming: 'Akan Datang', ended: 'Berakhir' } as const;
const statusTone = { active: 'teal', upcoming: 'blue', ended: 'gray' } as const;

export default function DeviceDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { data: device, isLoading } = useDevice(id);
  const { data: schedules } = useSchedules();
  const sync = useSyncDevice();
  const del = useDeleteDevice();
  const pushToast = useUIStore((s) => s.pushToast);

  const [confirmDelete, setConfirmDelete] = useState(false);

  const deviceSchedules = (schedules || []).filter((s) => id && s.deviceIds.includes(id));

  if (isLoading || !device) {
    return <Skeleton className="h-96 w-full" />;
  }

  return (
    <div>
      <PageHeader
        title={device.name}
        description={`${device.type} · ${device.location}`}
        action={
          <Button variant="secondary" onClick={() => navigate('/device')}>
            <ArrowLeft size={16} /> Kembali
          </Button>
        }
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <Card className="lg:col-span-2">
          <CardHeader
            title="Informasi Perangkat"
            action={
              <StatusDot status={device.status} showLabel />
            }
          />
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            <InfoItem icon={<MonitorSmartphone size={14} />} label="Tipe" value={device.type} />
            <InfoItem icon={<MapPin size={14} />} label="Lokasi" value={device.location} />
            <InfoItem icon={<Wifi size={14} />} label="IP Address" value={device.ip} />
            <InfoItem icon={<MonitorSmartphone size={14} />} label="Resolusi" value={device.resolution} />
            <InfoItem
              icon={<Clock size={14} />}
              label="Last Sync"
              value={format(new Date(device.lastSync), 'dd MMM yyyy, HH:mm')}
            />
            <InfoItem
              icon={<ListMusic size={14} />}
              label="Playlist Aktif"
              value={device.currentPlaylist || 'Tidak ada'}
            />
          </div>

          <div className="mt-6 flex flex-wrap gap-2">
            <Button
              variant="secondary"
              onClick={() =>
                sync.mutate(device.id, {
                  onSuccess: () => pushToast('Sinkronisasi berhasil', 'success'),
                })
              }
              loading={sync.isPending}
            >
              <RefreshCw size={14} /> Sync Now
            </Button>
            <Button variant="danger" onClick={() => setConfirmDelete(true)}>
              <Trash2 size={14} /> Hapus Perangkat
            </Button>
          </div>
        </Card>

        <Card>
          <CardHeader title="Playlist Aktif" />
          {device.currentPlaylist ? (
            <div className="bg-content-bg rounded-lg p-4 border border-content-border">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 rounded-lg bg-primary-muted text-primary flex items-center justify-center">
                  <ListMusic size={16} />
                </div>
                <div>
                  <p className="font-medium text-sm">{device.currentPlaylist}</p>
                  <p className="text-[11px] text-content-text-muted">Sedang diputar</p>
                </div>
              </div>
              <div className="flex items-center gap-2 mt-3 text-[11px] text-content-text-muted">
                <span className="w-2 h-2 rounded-full bg-primary animate-pulse-dot" />
                Status pemutaran normal
              </div>
            </div>
          ) : (
            <div className="bg-content-bg rounded-lg p-6 text-center text-content-text-muted text-sm border border-dashed border-content-border">
              Tidak ada playlist aktif
            </div>
          )}
        </Card>
      </div>

      <Card className="mt-5">
        <CardHeader title="Jadwal Terhubung" subtitle="Jadwal yang melibatkan perangkat ini" />
        {deviceSchedules.length === 0 ? (
          <p className="text-sm text-content-text-muted py-6 text-center">Belum ada jadwal untuk perangkat ini.</p>
        ) : (
          <ul className="divide-y divide-content-border">
            {deviceSchedules.map((s) => (
              <li key={s.id} className="py-3 flex flex-wrap items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-primary-light text-primary flex items-center justify-center shrink-0">
                  <CalendarDays size={16} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-sm">{s.playlistName}</p>
                  <p className="text-[11px] text-content-text-muted">
                    {format(new Date(s.startDate), 'dd MMM')} – {format(new Date(s.endDate), 'dd MMM yyyy')} ·{' '}
                    {s.startTime} – {s.endTime} · {repeatLabel[s.repeat]}
                  </p>
                </div>
                <Badge tone={statusTone[s.status]}>{statusLabel[s.status]}</Badge>
              </li>
            ))}
          </ul>
        )}
      </Card>

      <ConfirmDialog
        open={confirmDelete}
        title="Hapus perangkat?"
        description={device.name}
        confirmLabel="Hapus"
        destructive
        onConfirm={() =>
          del.mutate(device.id, {
            onSuccess: () => {
              pushToast('Perangkat dihapus', 'success');
              navigate('/device');
            },
          })
        }
        onClose={() => setConfirmDelete(false)}
      />
    </div>
  );
}

function InfoItem({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="bg-content-bg rounded-lg p-3 border border-content-border">
      <div className="flex items-center gap-1.5 text-[11px] text-content-text-muted uppercase tracking-wide">
        {icon}
        {label}
      </div>
      <p className="text-sm font-medium mt-1.5">{value}</p>
    </div>
  );
}
