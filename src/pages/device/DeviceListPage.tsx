import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { format } from 'date-fns';
import { MonitorSmartphone, Plus } from 'lucide-react';
import { PageHeader } from '@/components/layout/PageHeader';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { StatusDot } from '@/components/ui/StatusDot';
import { Skeleton } from '@/components/ui/Skeleton';
import { Empty } from '@/components/ui/Empty';
import { Modal } from '@/components/ui/Modal';
import { useCreateDevice, useDevices } from '@/hooks/useDevices';
import { useUIStore } from '@/stores/uiStore';
import { cn } from '@/lib/cn';
import type { DeviceStatus, DeviceType } from '@/types';

const FILTERS: { label: string; value: 'all' | DeviceStatus }[] = [
  { label: 'Semua', value: 'all' },
  { label: 'Online', value: 'online' },
  { label: 'Offline', value: 'offline' },
  { label: 'Warning', value: 'warning' },
];

const typeTone: Record<DeviceType, 'teal' | 'blue' | 'purple'> = {
  Display: 'teal',
  'Player Box': 'blue',
  Android: 'purple',
};

export default function DeviceListPage() {
  const navigate = useNavigate();
  const { data, isLoading } = useDevices();
  const [filter, setFilter] = useState<'all' | DeviceStatus>('all');
  const [formOpen, setFormOpen] = useState(false);

  const filtered = useMemo(() => {
    if (!data) return [];
    return filter === 'all' ? data : data.filter((d) => d.status === filter);
  }, [data, filter]);

  return (
    <div>
      <PageHeader
        title="Perangkat"
        description="Daftar semua display dan player yang terdaftar."
        action={
          <Button onClick={() => setFormOpen(true)}>
            <Plus size={16} /> Tambah Device
          </Button>
        }
      />

      <Card className="mb-5">
        <div className="flex flex-wrap gap-1.5">
          {FILTERS.map((f) => (
            <button
              key={f.value}
              onClick={() => setFilter(f.value)}
              className={cn(
                'px-3 py-1.5 rounded-md text-xs font-medium transition-all border',
                filter === f.value
                  ? 'bg-primary-muted text-primary border-primary/30'
                  : 'bg-transparent text-content-text-muted border-content-border hover:text-content-text-primary',
              )}
            >
              {f.label}
            </button>
          ))}
        </div>
      </Card>

      {isLoading ? (
        <Skeleton className="h-96 w-full" />
      ) : filtered.length === 0 ? (
        <Empty
          title="Tidak ada perangkat"
          description="Tambahkan perangkat pertama untuk mulai menampilkan konten."
          icon={MonitorSmartphone}
          action={
            <Button onClick={() => setFormOpen(true)}>
              <Plus size={16} /> Tambah Device
            </Button>
          }
        />
      ) : (
        <Card padded={false}>
          <table className="w-full text-sm">
            <thead className="bg-content-bg text-xs text-content-text-muted uppercase tracking-wide">
              <tr>
                <th className="text-left px-4 py-3">Nama</th>
                <th className="text-left px-4 py-3">Lokasi</th>
                <th className="text-left px-4 py-3">Tipe</th>
                <th className="text-left px-4 py-3">Status</th>
                <th className="text-left px-4 py-3">Last Sync</th>
                <th className="text-left px-4 py-3">Playlist Aktif</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((d) => (
                <tr
                  key={d.id}
                  className="border-t border-content-border hover:bg-content-bg transition-colors cursor-pointer"
                  onClick={() => navigate(`/device/${d.id}`)}
                >
                  <td className="px-4 py-3 font-medium">{d.name}</td>
                  <td className="px-4 py-3 text-content-text-muted">{d.location}</td>
                  <td className="px-4 py-3">
                    <Badge tone={typeTone[d.type]}>{d.type}</Badge>
                  </td>
                  <td className="px-4 py-3">
                    <StatusDot status={d.status} showLabel />
                  </td>
                  <td className="px-4 py-3 text-content-text-muted">{format(new Date(d.lastSync), 'dd MMM, HH:mm')}</td>
                  <td className="px-4 py-3 text-content-text-muted">{d.currentPlaylist || '—'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
      )}

      <DeviceFormModal open={formOpen} onClose={() => setFormOpen(false)} />
    </div>
  );
}

function DeviceFormModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const create = useCreateDevice();
  const pushToast = useUIStore((s) => s.pushToast);
  const [name, setName] = useState('');
  const [location, setLocation] = useState('');
  const [type, setType] = useState<DeviceType>('Display');
  const [ip, setIp] = useState('');

  const submit = () => {
    if (!name || !location || !ip) {
      pushToast('Lengkapi semua field', 'warning');
      return;
    }
    create.mutate(
      { name, location, type, ip },
      {
        onSuccess: () => {
          pushToast('Perangkat berhasil ditambahkan', 'success');
          setName('');
          setLocation('');
          setIp('');
          onClose();
        },
      },
    );
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Tambah Perangkat"
      description="Daftarkan display atau player baru"
      footer={
        <>
          <Button variant="secondary" onClick={onClose}>
            Batal
          </Button>
          <Button onClick={submit} loading={create.isPending}>
            Simpan
          </Button>
        </>
      }
    >
      <div className="space-y-4">
        <div>
          <label className="block text-xs font-medium text-content-text-primary mb-1.5">Nama Perangkat</label>
          <input value={name} onChange={(e) => setName(e.target.value)} className="input" placeholder="Display Lobby Utama" />
        </div>
        <div>
          <label className="block text-xs font-medium text-content-text-primary mb-1.5">Lokasi</label>
          <input value={location} onChange={(e) => setLocation(e.target.value)} className="input" placeholder="Jakarta" />
        </div>
        <div>
          <label className="block text-xs font-medium text-content-text-primary mb-1.5">Tipe Perangkat</label>
          <select value={type} onChange={(e) => setType(e.target.value as DeviceType)} className="input">
            <option value="Display">Display</option>
            <option value="Player Box">Player Box</option>
            <option value="Android">Android</option>
          </select>
        </div>
        <div>
          <label className="block text-xs font-medium text-content-text-primary mb-1.5">IP Address</label>
          <input value={ip} onChange={(e) => setIp(e.target.value)} className="input" placeholder="192.168.1.100" />
        </div>
      </div>
    </Modal>
  );
}
