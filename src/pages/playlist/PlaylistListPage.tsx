import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { format } from 'date-fns';
import { Pencil, Plus, Trash2, ListMusic } from 'lucide-react';
import { PageHeader } from '@/components/layout/PageHeader';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Skeleton } from '@/components/ui/Skeleton';
import { Empty } from '@/components/ui/Empty';
import { ConfirmDialog } from '@/components/ui/Modal';
import { useDeletePlaylist, usePlaylists } from '@/hooks/usePlaylists';
import { useUIStore } from '@/stores/uiStore';
import type { Playlist } from '@/types';

const formatDuration = (sec: number) => {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return m > 0 ? `${m}m ${s}s` : `${s}s`;
};

export default function PlaylistListPage() {
  const navigate = useNavigate();
  const { data, isLoading } = usePlaylists();
  const deletePlaylist = useDeletePlaylist();
  const pushToast = useUIStore((s) => s.pushToast);

  const [confirmDelete, setConfirmDelete] = useState<Playlist | null>(null);

  return (
    <div>
      <PageHeader
        title="Playlist"
        description="Susun konten ke dalam playlist untuk diputar pada perangkat."
        action={
          <Button onClick={() => navigate('/playlist/new')}>
            <Plus size={16} /> Buat Playlist
          </Button>
        }
      />

      {isLoading ? (
        <Skeleton className="h-72 w-full" />
      ) : !data || data.length === 0 ? (
        <Empty
          title="Belum ada playlist"
          description="Buat playlist pertama untuk mulai menjadwalkan konten."
          icon={ListMusic}
          action={
            <Button onClick={() => navigate('/playlist/new')}>
              <Plus size={16} /> Buat Playlist
            </Button>
          }
        />
      ) : (
        <Card padded={false}>
          <table className="w-full text-sm">
            <thead className="bg-content-bg text-xs text-content-text-muted uppercase tracking-wide">
              <tr>
                <th className="text-left px-4 py-3">Nama</th>
                <th className="text-left px-4 py-3">Jumlah Konten</th>
                <th className="text-left px-4 py-3">Total Durasi</th>
                <th className="text-left px-4 py-3">Perangkat Terhubung</th>
                <th className="text-left px-4 py-3">Diperbarui</th>
                <th className="px-4 py-3" />
              </tr>
            </thead>
            <tbody>
              {data.map((p) => (
                <tr key={p.id} className="border-t border-content-border hover:bg-content-bg transition-colors">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-primary-muted text-primary flex items-center justify-center">
                        <ListMusic size={14} />
                      </div>
                      <span className="font-medium">{p.name}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-content-text-muted">{p.contentIds.length} konten</td>
                  <td className="px-4 py-3 text-content-text-muted">{formatDuration(p.totalDuration)}</td>
                  <td className="px-4 py-3 text-content-text-muted">{p.assignedDevices.length} perangkat</td>
                  <td className="px-4 py-3 text-content-text-muted">{format(new Date(p.updatedAt), 'dd MMM yyyy')}</td>
                  <td className="px-4 py-3 text-right whitespace-nowrap">
                    <button
                      onClick={() => navigate(`/playlist/${p.id}/edit`)}
                      className="text-content-text-muted hover:text-primary mx-1"
                      title="Edit"
                    >
                      <Pencil size={14} />
                    </button>
                    <button
                      onClick={() => setConfirmDelete(p)}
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

      <ConfirmDialog
        open={!!confirmDelete}
        title="Hapus playlist?"
        description={confirmDelete?.name}
        confirmLabel="Hapus"
        destructive
        onConfirm={() => {
          if (!confirmDelete) return;
          deletePlaylist.mutate(confirmDelete.id, {
            onSuccess: () => pushToast(`Playlist "${confirmDelete.name}" dihapus`, 'success'),
          });
        }}
        onClose={() => setConfirmDelete(null)}
      />
    </div>
  );
}
