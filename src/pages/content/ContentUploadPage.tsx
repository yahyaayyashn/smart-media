import { useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Film, Image as ImageIcon, UploadCloud, X } from 'lucide-react';
import { PageHeader } from '@/components/layout/PageHeader';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { useCreateContent } from '@/hooks/useContent';
import { useUIStore } from '@/stores/uiStore';
import { cn } from '@/lib/cn';
import type { ContentType } from '@/types';

export default function ContentUploadPage() {
  const navigate = useNavigate();
  const create = useCreateContent();
  const pushToast = useUIStore((s) => s.pushToast);
  const fileRef = useRef<HTMLInputElement>(null);

  const [title, setTitle] = useState('');
  const [tags, setTags] = useState('');
  const [duration, setDuration] = useState<number>(10);
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [dragOver, setDragOver] = useState(false);

  const onPickFile = (f: File | null) => {
    setFile(f);
    if (f) {
      const url = URL.createObjectURL(f);
      setPreview(url);
    } else {
      setPreview(null);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    const f = e.dataTransfer.files?.[0];
    if (f) onPickFile(f);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      pushToast('Judul wajib diisi', 'warning');
      return;
    }
    if (!file) {
      pushToast('Pilih file terlebih dahulu', 'warning');
      return;
    }
    const type: ContentType = file.type.startsWith('video/') ? 'video' : 'image';
    const sizeKB = file.size / 1024;
    const sizeStr = sizeKB > 1024 ? `${(sizeKB / 1024).toFixed(1)}MB` : `${sizeKB.toFixed(0)}KB`;

    create.mutate(
      {
        title: title.trim(),
        type,
        url: preview,
        duration,
        size: sizeStr,
        tags: tags
          .split(',')
          .map((t) => t.trim())
          .filter(Boolean),
      },
      {
        onSuccess: () => {
          pushToast('Konten berhasil diunggah', 'success');
          navigate('/content');
        },
        onError: () => pushToast('Gagal mengunggah konten', 'error'),
      },
    );
  };

  return (
    <div>
      <PageHeader
        title="Unggah Konten"
        description="Tambahkan gambar atau video baru ke perpustakaan konten."
        action={
          <Button variant="secondary" onClick={() => navigate('/content')}>
            <ArrowLeft size={16} /> Kembali
          </Button>
        }
      />

      <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <div className="lg:col-span-2">
          <Card>
            <label
              onDragOver={(e) => {
                e.preventDefault();
                setDragOver(true);
              }}
              onDragLeave={() => setDragOver(false)}
              onDrop={handleDrop}
              className={cn(
                'flex flex-col items-center justify-center text-center',
                'h-72 rounded-xl border-2 border-dashed cursor-pointer transition-all',
                dragOver
                  ? 'border-primary bg-primary-muted'
                  : 'border-content-border hover:border-primary/50 hover:bg-content-bg',
              )}
            >
              <input
                ref={fileRef}
                type="file"
                accept="image/*,video/*"
                className="hidden"
                onChange={(e) => onPickFile(e.target.files?.[0] || null)}
              />
              {preview ? (
                <div className="relative w-full h-full p-3">
                  {file?.type.startsWith('video/') ? (
                    <video src={preview} className="w-full h-full object-contain rounded-lg" controls />
                  ) : (
                    <img src={preview} alt={title} className="w-full h-full object-contain rounded-lg" />
                  )}
                  <button
                    type="button"
                    onClick={(e) => {
                      e.preventDefault();
                      onPickFile(null);
                    }}
                    className="absolute top-4 right-4 w-7 h-7 rounded-full bg-content-bg backdrop-blur flex items-center justify-center text-content-text-primary hover:text-danger border border-content-border"
                  >
                    <X size={14} />
                  </button>
                </div>
              ) : (
                <>
                  <div className="w-14 h-14 rounded-full bg-primary-muted text-primary flex items-center justify-center mb-3">
                    <UploadCloud size={22} />
                  </div>
                  <p className="font-medium text-sm">Drag & drop file di sini</p>
                  <p className="text-xs text-content-text-muted mt-1 mb-4">atau pilih dari komputer Anda</p>
                  <Button type="button" size="sm" variant="secondary" onClick={() => fileRef.current?.click()}>
                    Pilih File
                  </Button>
                  <div className="flex items-center gap-4 mt-4 text-[11px] text-content-text-muted">
                    <span className="inline-flex items-center gap-1">
                      <ImageIcon size={12} /> Gambar
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Film size={12} /> Video
                    </span>
                  </div>
                </>
              )}
            </label>
          </Card>
        </div>

        <Card>
          <h3 className="font-display font-semibold mb-4">Detail Konten</h3>
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-content-text-primary mb-1.5">
                Judul <span className="text-danger">*</span>
              </label>
              <input
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="input"
                placeholder="Promo Akhir Pekan"
              />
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
            <div>
              <label className="block text-xs font-medium text-content-text-primary mb-1.5">
                Durasi Tayang (detik)
              </label>
              <input
                type="number"
                min={1}
                value={duration}
                onChange={(e) => setDuration(Number(e.target.value))}
                className="input"
              />
            </div>
            <Button type="submit" fullWidth loading={create.isPending}>
              Simpan Konten
            </Button>
          </div>
        </Card>
      </form>
    </div>
  );
}
