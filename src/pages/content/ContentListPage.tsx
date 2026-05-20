import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { format } from 'date-fns';
import {
  FileText,
  Film,
  Image as ImageIcon,
  LayoutGrid,
  List,
  MoreVertical,
  Pencil,
  Plus,
  Search,
  Trash2,
  Upload,
} from 'lucide-react';
import { PageHeader } from '@/components/layout/PageHeader';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Card } from '@/components/ui/Card';
import { Skeleton } from '@/components/ui/Skeleton';
import { Empty } from '@/components/ui/Empty';
import { ConfirmDialog, Modal } from '@/components/ui/Modal';
import { useContents, useDeleteContent, useUpdateContent } from '@/hooks/useContent';
import { useUIStore } from '@/stores/uiStore';
import { cn } from '@/lib/cn';
import type { Content, ContentType } from '@/types';

const typeIconMap = {
  image: ImageIcon,
  video: Film,
  text: FileText,
} as const;

const typeToneMap: Record<ContentType, 'blue' | 'purple' | 'orange'> = {
  image: 'blue',
  video: 'purple',
  text: 'orange',
};

const FILTERS: { label: string; value: 'all' | ContentType }[] = [
  { label: 'Semua', value: 'all' },
  { label: 'Image', value: 'image' },
  { label: 'Video', value: 'video' },
  { label: 'Text', value: 'text' },
];

export default function ContentListPage() {
  const navigate = useNavigate();
  const { data, isLoading } = useContents();
  const deleteContent = useDeleteContent();
  const updateContent = useUpdateContent();
  const pushToast = useUIStore((s) => s.pushToast);

  const [view, setView] = useState<'grid' | 'list'>('grid');
  const [filter, setFilter] = useState<'all' | ContentType>('all');
  const [search, setSearch] = useState('');
  const [menuOpen, setMenuOpen] = useState<string | null>(null);
  const [editing, setEditing] = useState<Content | null>(null);
  const [confirmDelete, setConfirmDelete] = useState<Content | null>(null);

  const filtered = useMemo(() => {
    if (!data) return [];
    return data.filter((c) => {
      const matchType = filter === 'all' || c.type === filter;
      const matchSearch = c.title.toLowerCase().includes(search.toLowerCase());
      return matchType && matchSearch;
    });
  }, [data, filter, search]);

  const handleDelete = (c: Content) => {
    deleteContent.mutate(c.id, {
      onSuccess: () => pushToast(`Konten "${c.title}" dihapus`, 'success'),
    });
  };

  return (
    <div>
      <PageHeader
        title="Konten"
        description="Kelola materi gambar, video, dan teks untuk semua perangkat."
        action={
          <Button onClick={() => navigate('/content/upload')}>
            <Plus size={16} /> Unggah Konten
          </Button>
        }
      />

      <Card className="mb-5">
        <div className="flex flex-wrap items-center gap-3">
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

          <div className="relative flex-1 min-w-[200px] max-w-md">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-content-text-muted" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="input pl-9 h-9 text-sm"
              placeholder="Cari konten..."
            />
          </div>

          <div className="ml-auto flex rounded-md border border-content-border overflow-hidden">
            <button
              onClick={() => setView('grid')}
              className={cn('px-2.5 py-1.5 text-xs', view === 'grid' ? 'bg-primary-light text-primary' : 'text-content-text-muted hover:text-content-text-primary')}
              aria-label="Grid view"
            >
              <LayoutGrid size={14} />
            </button>
            <button
              onClick={() => setView('list')}
              className={cn('px-2.5 py-1.5 text-xs', view === 'list' ? 'bg-primary-light text-primary' : 'text-content-text-muted hover:text-content-text-primary')}
              aria-label="List view"
            >
              <List size={14} />
            </button>
          </div>
        </div>
      </Card>

      {isLoading ? (
        <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4">
          {Array.from({ length: 8 }).map((_, i) => (
            <Skeleton key={i} className="h-56" />
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <Empty
          title="Tidak ada konten"
          description="Mulai dengan mengunggah materi pertama Anda."
          action={
            <Button onClick={() => navigate('/content/upload')}>
              <Upload size={16} /> Unggah Konten
            </Button>
          }
        />
      ) : view === 'grid' ? (
        <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4">
          {filtered.map((c) => {
            const Icon = typeIconMap[c.type];
            return (
              <Card key={c.id} padded={false} className="overflow-hidden group">
                <div className="aspect-video bg-content-bg relative overflow-hidden">
                  {c.type === 'text' ? (
                    <div className="absolute inset-0 flex items-center justify-center p-4 bg-gradient-to-br from-warning/10 to-warning/5">
                      <p className="text-xs text-warning text-center line-clamp-4">{c.textContent}</p>
                    </div>
                  ) : (
                    <img
                      src={`https://picsum.photos/seed/${c.id}/320/180`}
                      alt={c.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  )}
                  <div className="absolute top-2 left-2">
                    <Badge tone={typeToneMap[c.type]}>
                      <Icon size={10} /> {c.type.toUpperCase()}
                    </Badge>
                  </div>
                </div>
                <div className="p-4">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0 flex-1">
                      <p className="font-medium text-sm truncate">{c.title}</p>
                      <p className="text-[11px] text-content-text-muted mt-0.5">
                        {c.duration}s · {c.size}
                      </p>
                    </div>
                    <div className="relative">
                      <button
                        onClick={() => setMenuOpen(menuOpen === c.id ? null : c.id)}
                        className="text-content-text-muted hover:text-content-text-primary transition-colors"
                        aria-label="Menu"
                      >
                        <MoreVertical size={16} />
                      </button>
                      {menuOpen === c.id && (
                        <div
                          className="absolute right-0 top-6 z-10 bg-content-card border border-content-border shadow-xl rounded-lg w-36 py-1"
                          onMouseLeave={() => setMenuOpen(null)}
                        >
                          <button
                            onClick={() => {
                              setEditing(c);
                              setMenuOpen(null);
                            }}
                            className="w-full px-3 py-2 text-xs text-left flex items-center gap-2 hover:bg-content-bg"
                          >
                            <Pencil size={12} /> Edit
                          </button>
                          <button
                            onClick={() => {
                              setConfirmDelete(c);
                              setMenuOpen(null);
                            }}
                            className="w-full px-3 py-2 text-xs text-left text-danger flex items-center gap-2 hover:bg-content-bg"
                          >
                            <Trash2 size={12} /> Hapus
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                  <p className="text-[11px] text-content-text-muted mt-3">
                    {format(new Date(c.createdAt), 'dd MMM yyyy')}
                  </p>
                </div>
              </Card>
            );
          })}
        </div>
      ) : (
        <Card padded={false}>
          <table className="w-full text-sm">
            <thead className="bg-content-bg text-xs text-content-text-muted uppercase tracking-wide">
              <tr>
                <th className="text-left px-4 py-3">Judul</th>
                <th className="text-left px-4 py-3">Tipe</th>
                <th className="text-left px-4 py-3">Durasi</th>
                <th className="text-left px-4 py-3">Ukuran</th>
                <th className="text-left px-4 py-3">Dibuat</th>
                <th className="px-4 py-3" />
              </tr>
            </thead>
            <tbody>
              {filtered.map((c) => {
                const Icon = typeIconMap[c.type];
                return (
                  <tr key={c.id} className="border-t border-content-border hover:bg-content-bg transition-colors">
                    <td className="px-4 py-3 font-medium">{c.title}</td>
                    <td className="px-4 py-3">
                      <Badge tone={typeToneMap[c.type]}>
                        <Icon size={10} /> {c.type}
                      </Badge>
                    </td>
                    <td className="px-4 py-3 text-content-text-muted">{c.duration}s</td>
                    <td className="px-4 py-3 text-content-text-muted">{c.size}</td>
                    <td className="px-4 py-3 text-content-text-muted">{format(new Date(c.createdAt), 'dd MMM yyyy')}</td>
                    <td className="px-4 py-3 text-right">
                      <button
                        onClick={() => setEditing(c)}
                        className="text-content-text-muted hover:text-primary mx-1"
                        title="Edit"
                      >
                        <Pencil size={14} />
                      </button>
                      <button
                        onClick={() => setConfirmDelete(c)}
                        className="text-content-text-muted hover:text-danger mx-1"
                        title="Hapus"
                      >
                        <Trash2 size={14} />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </Card>
      )}

      <EditContentModal
        content={editing}
        onClose={() => setEditing(null)}
        onSave={(payload) => {
          if (!editing) return;
          updateContent.mutate(
            { id: editing.id, payload },
            {
              onSuccess: () => {
                pushToast('Konten diperbarui', 'success');
                setEditing(null);
              },
            },
          );
        }}
      />

      <ConfirmDialog
        open={!!confirmDelete}
        title="Hapus konten?"
        description={confirmDelete?.title}
        confirmLabel="Hapus"
        destructive
        onConfirm={() => confirmDelete && handleDelete(confirmDelete)}
        onClose={() => setConfirmDelete(null)}
      />
    </div>
  );
}

function EditContentModal({
  content,
  onClose,
  onSave,
}: {
  content: Content | null;
  onClose: () => void;
  onSave: (payload: Partial<Content>) => void;
}) {
  const [title, setTitle] = useState(content?.title || '');
  const [tags, setTags] = useState((content?.tags || []).join(', '));

  // Reset on open
  useMemo(() => {
    if (content) {
      setTitle(content.title);
      setTags(content.tags.join(', '));
    }
  }, [content]);

  return (
    <Modal
      open={!!content}
      onClose={onClose}
      title="Edit Konten"
      description="Perbarui judul dan tag konten"
      footer={
        <>
          <Button variant="secondary" onClick={onClose}>
            Batal
          </Button>
          <Button
            onClick={() =>
              onSave({
                title,
                tags: tags
                  .split(',')
                  .map((t) => t.trim())
                  .filter(Boolean),
              })
            }
          >
            Simpan
          </Button>
        </>
      }
    >
      <div className="space-y-4">
        <div>
          <label className="block text-xs font-medium text-content-text-primary mb-1.5">Judul</label>
          <input value={title} onChange={(e) => setTitle(e.target.value)} className="input" />
        </div>
        <div>
          <label className="block text-xs font-medium text-content-text-primary mb-1.5">Tag</label>
          <input
            value={tags}
            onChange={(e) => setTags(e.target.value)}
            className="input"
            placeholder="promo, branding"
          />
          <p className="text-[11px] text-content-text-muted mt-1">Pisahkan dengan koma</p>
        </div>
      </div>
    </Modal>
  );
}
