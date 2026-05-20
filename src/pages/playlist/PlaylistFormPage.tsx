import { useEffect, useMemo, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, FileText, Film, GripVertical, Image as ImageIcon, Plus, Search, X } from 'lucide-react';
import { PageHeader } from '@/components/layout/PageHeader';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Skeleton } from '@/components/ui/Skeleton';
import { useContents } from '@/hooks/useContent';
import { useCreatePlaylist, usePlaylist, useUpdatePlaylist } from '@/hooks/usePlaylists';
import { useUIStore } from '@/stores/uiStore';
import type { Content, ContentType } from '@/types';

const typeIcon = (type: ContentType) => {
  if (type === 'video') return <Film size={12} />;
  if (type === 'text') return <FileText size={12} />;
  return <ImageIcon size={12} />;
};

const typeTone: Record<ContentType, 'blue' | 'purple' | 'orange'> = {
  image: 'blue',
  video: 'purple',
  text: 'orange',
};

const formatDuration = (sec: number) => {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return m > 0 ? `${m}m ${s}s` : `${s}s`;
};

export default function PlaylistFormPage() {
  const navigate = useNavigate();
  const { id } = useParams<{ id?: string }>();
  const isEdit = Boolean(id);

  const { data: playlist, isLoading: loadingPlaylist } = usePlaylist(id);
  const { data: contents, isLoading: loadingContents } = useContents();
  const create = useCreatePlaylist();
  const update = useUpdatePlaylist();
  const pushToast = useUIStore((s) => s.pushToast);

  const [name, setName] = useState('');
  const [selected, setSelected] = useState<string[]>([]);
  const [search, setSearch] = useState('');

  useEffect(() => {
    if (playlist) {
      setName(playlist.name);
      setSelected(playlist.contentIds);
    }
  }, [playlist]);

  const totalDuration = useMemo(() => {
    if (!contents) return 0;
    return selected.reduce((acc, cid) => acc + (contents.find((c) => c.id === cid)?.duration || 0), 0);
  }, [selected, contents]);

  const filteredContents = useMemo(() => {
    if (!contents) return [];
    return contents.filter((c) => c.title.toLowerCase().includes(search.toLowerCase()));
  }, [contents, search]);

  const toggle = (cid: string) => {
    setSelected((curr) => (curr.includes(cid) ? curr.filter((x) => x !== cid) : [...curr, cid]));
  };

  const move = (idx: number, dir: -1 | 1) => {
    setSelected((curr) => {
      const next = [...curr];
      const target = idx + dir;
      if (target < 0 || target >= next.length) return curr;
      [next[idx], next[target]] = [next[target], next[idx]];
      return next;
    });
  };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      pushToast('Nama playlist wajib diisi', 'warning');
      return;
    }
    if (selected.length === 0) {
      pushToast('Pilih minimal satu konten', 'warning');
      return;
    }
    if (isEdit && id) {
      update.mutate(
        { id, payload: { name: name.trim(), contentIds: selected } },
        {
          onSuccess: () => {
            pushToast('Playlist diperbarui', 'success');
            navigate('/playlist');
          },
        },
      );
    } else {
      create.mutate(
        { name: name.trim(), contentIds: selected },
        {
          onSuccess: () => {
            pushToast('Playlist berhasil dibuat', 'success');
            navigate('/playlist');
          },
        },
      );
    }
  };

  if (isEdit && loadingPlaylist) {
    return <Skeleton className="h-96 w-full" />;
  }

  return (
    <div>
      <PageHeader
        title={isEdit ? 'Edit Playlist' : 'Buat Playlist'}
        description="Tambahkan konten dan atur urutannya."
        action={
          <Button variant="secondary" onClick={() => navigate('/playlist')}>
            <ArrowLeft size={16} /> Kembali
          </Button>
        }
      />

      <form onSubmit={onSubmit} className="space-y-5">
        <Card>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="md:col-span-2">
              <label className="block text-xs font-medium text-content-text-primary mb-1.5">
                Nama Playlist <span className="text-danger">*</span>
              </label>
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="input"
                placeholder="Promo Akhir Pekan"
              />
            </div>
            <div className="bg-content-bg rounded-lg p-4 flex flex-col justify-center">
              <p className="text-xs text-content-text-muted">Total Durasi</p>
              <p className="font-display text-xl font-semibold text-primary">
                {formatDuration(totalDuration)}
              </p>
              <p className="text-[11px] text-content-text-muted mt-0.5">{selected.length} konten terpilih</p>
            </div>
          </div>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          <Card>
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-display font-semibold">Pilih Konten</h3>
            </div>
            <div className="relative mb-3">
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-content-text-muted" />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="input pl-9 h-9 text-sm"
                placeholder="Cari konten..."
              />
            </div>
            {loadingContents ? (
              <Skeleton className="h-72 w-full" />
            ) : (
              <ul className="max-h-[480px] overflow-y-auto divide-y divide-content-border">
                {filteredContents.map((c) => (
                  <ContentRow key={c.id} content={c} checked={selected.includes(c.id)} onToggle={() => toggle(c.id)} />
                ))}
              </ul>
            )}
          </Card>

          <Card>
            <h3 className="font-display font-semibold mb-3">Urutan Pemutaran</h3>
            {selected.length === 0 ? (
              <div className="flex flex-col items-center justify-center text-center py-16 text-content-text-muted">
                <Plus size={20} className="mb-2" />
                <p className="text-sm">Belum ada konten dipilih</p>
                <p className="text-xs mt-1">Pilih konten dari panel kiri</p>
              </div>
            ) : (
              <ul className="space-y-2">
                {selected.map((cid, idx) => {
                  const c = contents?.find((x) => x.id === cid);
                  if (!c) return null;
                  return (
                    <li
                      key={cid}
                      className="flex items-center gap-3 bg-content-bg rounded-lg p-2.5 border border-content-border"
                    >
                      <button
                        type="button"
                        className="text-content-text-muted cursor-grab"
                        onClick={() => move(idx, -1)}
                        title="Pindah ke atas"
                      >
                        <GripVertical size={14} />
                      </button>
                      <span className="text-xs font-semibold text-content-text-muted w-5">{idx + 1}</span>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm truncate">{c.title}</p>
                        <p className="text-[11px] text-content-text-muted">{c.duration}s</p>
                      </div>
                      <Badge tone={typeTone[c.type]}>{typeIcon(c.type)}</Badge>
                      <button
                        type="button"
                        onClick={() => toggle(cid)}
                        className="text-content-text-muted hover:text-danger"
                        title="Hapus dari playlist"
                      >
                        <X size={14} />
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}
          </Card>
        </div>

        <div className="flex justify-end gap-2">
          <Button type="button" variant="secondary" onClick={() => navigate('/playlist')}>
            Batal
          </Button>
          <Button type="submit" loading={create.isPending || update.isPending}>
            {isEdit ? 'Simpan Perubahan' : 'Buat Playlist'}
          </Button>
        </div>
      </form>
    </div>
  );
}

function ContentRow({ content, checked, onToggle }: { content: Content; checked: boolean; onToggle: () => void }) {
  return (
    <li>
      <label className="flex items-center gap-3 py-2.5 cursor-pointer hover:bg-content-bg px-1 -mx-1 rounded">
        <input
          type="checkbox"
          checked={checked}
          onChange={onToggle}
          className="w-4 h-4 accent-primary"
        />
        <div className="flex-1 min-w-0">
          <p className="text-sm truncate">{content.title}</p>
          <p className="text-[11px] text-content-text-muted">
            {content.duration}s · {content.size}
          </p>
        </div>
        <Badge tone={typeTone[content.type]}>{typeIcon(content.type)}</Badge>
      </label>
    </li>
  );
}
