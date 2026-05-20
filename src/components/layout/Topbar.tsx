import { Bell, LogOut, Search } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '@/stores/authStore';
import { useUIStore } from '@/stores/uiStore';
import { logout } from '@/api/authApi';

export function Topbar() {
  const navigate = useNavigate();
  const user = useAuthStore((s) => s.user);
  const clear = useAuthStore((s) => s.clear);
  const pushToast = useUIStore((s) => s.pushToast);

  const handleLogout = async () => {
    await logout();
    clear();
    pushToast('Berhasil keluar', 'success');
    navigate('/login');
  };

  const initials = (user?.name || 'SA')
    .split(' ')
    .map((p) => p[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <header className="h-14 bg-sidebar-bg border-b border-sidebar-border flex items-center px-5 gap-4 shrink-0">
      {/* Search */}
      <div className="relative w-72">
        <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-sidebar-text-muted" />
        <input
          className="w-full bg-white/10 border border-sidebar-border rounded-lg pl-9 pr-3 py-2 text-sm text-white placeholder:text-sidebar-text-muted focus:outline-none focus:border-white/30 transition-colors"
          placeholder="Cari konten, perangkat, playlist..."
        />
      </div>

      {/* Right section */}
      <div className="ml-auto flex items-center gap-3">
        {/* Notification bell */}
        <button className="relative w-9 h-9 rounded-lg hover:bg-white/10 flex items-center justify-center text-sidebar-text-muted hover:text-white transition-colors">
          <Bell size={18} />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-danger rounded-full border-2 border-sidebar-bg" />
        </button>

        {/* Divider */}
        <div className="w-px h-6 bg-sidebar-border" />

        {/* User info */}
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center font-display font-bold text-white text-xs">
            {initials}
          </div>
          <div className="hidden sm:block">
            <p className="text-white text-sm font-medium leading-tight">{user?.name || 'Super Admin'}</p>
            <p className="text-sidebar-text-muted text-xs leading-tight">{user?.role || 'admin'}</p>
          </div>
          <button
            onClick={handleLogout}
            className="w-8 h-8 rounded-lg hover:bg-white/10 flex items-center justify-center text-sidebar-text-muted hover:text-danger transition-colors ml-1"
            title="Keluar"
          >
            <LogOut size={15} />
          </button>
        </div>
      </div>
    </header>
  );
}
