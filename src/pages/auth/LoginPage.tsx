import { useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { Mail, Lock, PlayCircle } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { useAuthStore } from '@/stores/authStore';
import { useUIStore } from '@/stores/uiStore';
import { login } from '@/api/authApi';

export default function LoginPage() {
  const navigate = useNavigate();
  const setAuth = useAuthStore((s) => s.setAuth);
  const pushToast = useUIStore((s) => s.pushToast);

  const [email, setEmail] = useState('admin@smartmedia.id');
  const [password, setPassword] = useState('admin');
  const [loading, setLoading] = useState(false);

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      pushToast('Email dan password wajib diisi', 'warning');
      return;
    }
    try {
      setLoading(true);
      const res = await login(email, password);
      setAuth(res.token, res.user);
      pushToast('Selamat datang kembali!', 'success');
      navigate('/', { replace: true });
    } catch {
      pushToast('Gagal masuk, coba lagi', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-bg min-h-screen flex items-center justify-center p-6 font-sans">
      <div className="w-full max-w-md">
        <div className="flex items-center justify-center mb-8">
          <div className="flex items-center gap-3 text-white">
            <div className="w-11 h-11 rounded-xl bg-primary flex items-center justify-center ">
              <PlayCircle size={22} className="text-white" />
            </div>
            <div>
              <p className="font-display text-lg font-bold tracking-wide">SMART MEDIA</p>
              <p className="text-xs text-white/60 uppercase tracking-wider">Display Management Platform</p>
            </div>
          </div>
        </div>

        <div className="card p-7 shadow-2xl">
          <h2 className="font-display text-xl font-semibold mb-1 text-content-text-primary">Masuk ke Akun</h2>
          <p className="text-sm text-content-text-muted mb-6">Kelola perangkat dan konten dari satu tempat.</p>

          <form onSubmit={onSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-content-text-primary mb-1.5">Email</label>
              <div className="relative">
                <Mail size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-content-text-subtle" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="input pl-9"
                  placeholder="admin@smartmedia.id"
                  autoComplete="email"
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-medium text-content-text-primary mb-1.5">Password</label>
              <div className="relative">
                <Lock size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-content-text-subtle" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="input pl-9"
                  placeholder="••••••••"
                  autoComplete="current-password"
                />
              </div>
            </div>

            <Button type="submit" fullWidth loading={loading} size="lg">
              Masuk
            </Button>

            <p className="text-[11px] text-center text-content-text-muted">
              Mode dummy aktif — gunakan kredensial apapun untuk masuk.
            </p>
          </form>
        </div>

        <p className="text-center text-xs text-white/50 mt-6">
          © {new Date().getFullYear()} Smart Media Platform. Semua hak dilindungi.
        </p>
      </div>
    </div>
  );
}
