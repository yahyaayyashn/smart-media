import { useState } from 'react';
import { format } from 'date-fns';
import { CalendarDays, Clock, Plus, Trash2 } from 'lucide-react';
import { PageHeader } from '@/components/layout/PageHeader';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Skeleton } from '@/components/ui/Skeleton';
import { Empty } from '@/components/ui/Empty';
import { ConfirmDialog, Modal } from '@/components/ui/Modal';
import { useCreateSchedule, useDeleteSchedule, useSchedules } from '@/hooks/useSchedules';
import { usePlaylists } from '@/hooks/usePlaylists';
import { useDevices } from '@/hooks/useDevices';
import { useUIStore } from '@/stores/uiStore';
import type { Schedule, ScheduleRepeat, ScheduleStatus } from '@/types';

const statusTone: Record<ScheduleStatus, 'teal' | 'blue' | 'gray'> = {
  active: 'teal',
  upcoming: 'blue',
  ended: 'gray',
};

const statusLabel: Record<ScheduleStatus, string> = {
  active: 'Aktif',
  upcoming: 'Akan Datang',
  ended: 'Berakhir',
};

const repeatLabel: Record<ScheduleRepeat, string> = {
  once: 'Sekali',
  daily: 'Harian',
  weekly: 'Mingguan',
};

export default function SchedulePage() {
  const { data, isLoading } = useSchedules();
  const deleteSchedule = useDeleteSchedule();
  const pushToast = useUIStore((s) => s.pushToast);

  const [formOpen, setFormOpen] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState<Schedule | null>(null);

  return (
    <div>
      <PageHeader
        title="Jadwal"
        description="Atur kapan playlist akan tayang di perangkat tertentu."
        action={
          <Button onClick={() => setFormOpen(true)}>
            <Plus size={16} /> Buat Jadwal
          </Button>
        }
      />

      {isLoading ? (
        <Skeleton className="h-72 w-full" />
      ) : !data || data.length === 0 ? (
        <Empty
          title="Belum ada jadwal"
          description="Buat jadwal pertama untuk mulai memutar konten secara otomatis."
          icon={CalendarDays}
          action={
            <Button onClick={() => setFormOpen(true)}>
              <Plus size={16} /> Buat Jadwal
            </Button>
          }
        />
      ) : (
        <Card padded={false}>
          <table className="w-full text-sm">
            <thead className="bg-content-bg text-xs text-content-text-muted uppercase tracking-wide">
              <tr>
                <th className="text-left px-4 py-3">Playlist</th>
                <th className="text-left px-4 py-3">Perangkat</th>
                <th className="text-left px-4 py-3">Periode</th>
                <th className="text-left px-4 py-3">Jam</th>
                <th className="text-left px-4 py-3">Repeat</th>
                <th className="text-left px-4 py-3">Status</th>
                <th className="px-4 py-3" />
              </tr>
            </thead>
            <tbody>
              {data.map((s) => (
                <tr key={s.id} className="border-t border-content-border hover:bg-content-bg transition-colors">
                  <td className="px-4 py-3 font-medium">{s.playlistName}</td>
                  <td className="px-4 py-3 text-content-text-muted">{s.deviceIds.length} perangkat</td>
                  <td className="px-4 py-3 text-content-text-muted">
                    {format(new Date(s.startDate), 'dd MMM')} – {format(new Date(s.endDate), 'dd MMM yyyy')}
                  </td>
                  <td className="px-4 py-3 text-content-text-muted">
                    <span className="inline-flex items-center gap-1">
                      <Clock size={12} /> {s.startTime} – {s.endTime}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-content-text-muted">{repeatLabel[s.repeat]}</td>
                  <td className="px-4 py-3">
                    <Badge tone={statusTone[s.status]}>{statusLabel[s.status]}</Badge>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <button
                      onClick={() => setConfirmDelete(s)}
                      className="text-content-text-muted hover:text-danger mx-1"
                      title="Hapus"
                    >
                      <Trash2 size={14} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
      )}

      <ScheduleFormModal
        open={formOpen}
        onClose={() => setFormOpen(false)}
        onSuccess={() => {
          pushToast('Jadwal berhasil dibuat', 'success');
          setFormOpen(false);
        }}
      />

      <ConfirmDialog
        open={!!confirmDelete}
        title="Hapus jadwal?"
        description={confirmDelete?.playlistName}
        confirmLabel="Hapus"
        destructive
        onConfirm={() => {
          if (!confirmDelete) return;
          deleteSchedule.mutate(confirmDelete.id, {
            onSuccess: () => pushToast('Jadwal dihapus', 'success'),
          });
        }}
        onClose={() => setConfirmDelete(null)}
      />
    </div>
  );
}

function ScheduleFormModal({
  open,
  onClose,
  onSuccess,
}: {
  open: boolean;
  onClose: () => void;
  onSuccess: () => void;
}) {
  const { data: playlists } = usePlaylists();
  const { data: devices } = useDevices();
  const create = useCreateSchedule();
  const pushToast = useUIStore((s) => s.pushToast);

  const [playlistId, setPlaylistId] = useState('');
  const [deviceIds, setDeviceIds] = useState<string[]>([]);
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [startTime, setStartTime] = useState('08:00');
  const [endTime, setEndTime] = useState('22:00');
  const [repeat, setRepeat] = useState<ScheduleRepeat>('daily');

  const submit = () => {
    if (!playlistId || deviceIds.length === 0 || !startDate || !endDate) {
      pushToast('Lengkapi semua field', 'warning');
      return;
    }
    const playlistName = playlists?.find((p) => p.id === playlistId)?.name || '';
    create.mutate(
      {
        playlistId,
        playlistName,
        deviceIds,
        startDate,
        endDate,
        startTime,
        endTime,
        repeat,
      },
      {
        onSuccess: () => {
          onSuccess();
          // reset
          setPlaylistId('');
          setDeviceIds([]);
          setStartDate('');
          setEndDate('');
        },
      },
    );
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Buat Jadwal Baru"
      description="Tentukan playlist, perangkat, dan rentang waktu"
      size="lg"
      footer={
        <>
          <Button variant="secondary" onClick={onClose}>
            Batal
          </Button>
          <Button onClick={submit} loading={create.isPending}>
            Simpan Jadwal
          </Button>
        </>
      }
    >
      <div className="space-y-4">
        <div>
          <label className="block text-xs font-medium text-content-text-primary mb-1.5">Pilih Playlist</label>
          <select
            value={playlistId}
            onChange={(e) => setPlaylistId(e.target.value)}
            className="input"
          >
            <option value="">— Pilih playlist —</option>
            {playlists?.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-xs font-medium text-content-text-primary mb-1.5">Pilih Perangkat</label>
          <div className="max-h-48 overflow-y-auto bg-content-bg rounded-lg border border-content-border p-2 space-y-1">
            {devices?.map((d) => (
              <label
                key={d.id}
                className="flex items-center gap-2 px-2 py-1.5 rounded hover:bg-content-bg cursor-pointer"
              >
                <input
                  type="checkbox"
                  checked={deviceIds.includes(d.id)}
                  onChange={() =>
                    setDeviceIds((curr) =>
                      curr.includes(d.id) ? curr.filter((x) => x !== d.id) : [...curr, d.id],
                    )
                  }
                  className="w-4 h-4 accent-primary"
                />
                <span className="text-sm flex-1">{d.name}</span>
                <span className="text-[11px] text-content-text-muted">{d.location}</span>
              </label>
            ))}
          </div>
          <p className="text-[11px] text-content-text-muted mt-1">{deviceIds.length} perangkat dipilih</p>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-medium text-content-text-primary mb-1.5">Tanggal Mulai</label>
            <input type="date" value={startDate} onChange={(e) => setStartDate(e.target.value)} className="input" />
          </div>
          <div>
            <label className="block text-xs font-medium text-content-text-primary mb-1.5">Tanggal Selesai</label>
            <input type="date" value={endDate} onChange={(e) => setEndDate(e.target.value)} className="input" />
          </div>
          <div>
            <label className="block text-xs font-medium text-content-text-primary mb-1.5">Jam Mulai</label>
            <input type="time" value={startTime} onChange={(e) => setStartTime(e.target.value)} className="input" />
          </div>
          <div>
            <label className="block text-xs font-medium text-content-text-primary mb-1.5">Jam Selesai</label>
            <input type="time" value={endTime} onChange={(e) => setEndTime(e.target.value)} className="input" />
          </div>
        </div>

        <div>
          <label className="block text-xs font-medium text-content-text-primary mb-1.5">Repeat</label>
          <div className="grid grid-cols-3 gap-2">
            {(['once', 'daily', 'weekly'] as ScheduleRepeat[]).map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => setRepeat(r)}
                className={`py-2 rounded-lg text-xs font-medium border transition-all ${
                  repeat === r
                    ? 'bg-primary-muted text-primary border-primary/30'
                    : 'bg-transparent text-content-text-muted border-content-border hover:text-content-text-primary'
                }`}
              >
                {repeatLabel[r]}
              </button>
            ))}
          </div>
        </div>
      </div>
    </Modal>
  );
}
