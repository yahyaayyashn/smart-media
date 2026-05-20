import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  FolderOpen,
  ListMusic,
  CalendarDays,
  MonitorSmartphone,
  BarChart3,
  ChevronLeft,
  ChevronRight,
  Monitor,
} from 'lucide-react';
import { useUIStore } from '@/stores/uiStore';
import { cn } from '@/lib/cn';

const navItems = [
  { path: '/', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { path: '/content', label: 'Konten', icon: FolderOpen },
  { path: '/playlist', label: 'Playlist', icon: ListMusic },
  { path: '/schedule', label: 'Jadwal', icon: CalendarDays },
  { path: '/device', label: 'Perangkat', icon: MonitorSmartphone },
  { path: '/analytics', label: 'Analytics', icon: BarChart3 },
];

export function Sidebar() {
  const collapsed = useUIStore((s) => s.sidebarCollapsed);
  const toggle = useUIStore((s) => s.toggleSidebar);

  return (
    <aside
      className={cn(
        'h-full bg-sidebar-bg border-r border-sidebar-border flex flex-col shrink-0 transition-all duration-200',
        collapsed ? 'w-[72px]' : 'w-[200px]',
      )}
    >
      {/* Logo */}
      <div className="h-14 flex items-center justify-center gap-2 border-b border-sidebar-border px-4">
        <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center shrink-0">
          <Monitor size={16} className="text-white" />
        </div>
        {!collapsed && (
          <div>
            <p className="font-display font-bold text-white text-sm leading-none">Smart Media</p>
            <p className="text-sidebar-text-muted text-[10px] uppercase tracking-widest">Platform</p>
          </div>
        )}
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-4 flex flex-col gap-1 overflow-y-auto">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink key={item.path} to={item.path} end={item.end} title={collapsed ? item.label : undefined}>
              {({ isActive }) => (
                <div
                  className={cn(
                    'flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors cursor-pointer',
                    collapsed && 'justify-center px-2',
                    isActive
                      ? 'bg-sidebar-active text-white font-medium'
                      : 'text-sidebar-text-muted hover:bg-sidebar-hover hover:text-white',
                  )}
                >
                  <Icon size={18} className="shrink-0" />
                  {!collapsed && <span>{item.label}</span>}
                </div>
              )}
            </NavLink>
          );
        })}
      </nav>

      {/* Collapse button */}
      <div className="border-t border-sidebar-border p-3">
        <button onClick={toggle} className="btn-ghost w-full justify-center text-xs">
          {collapsed ? (
            <ChevronRight size={14} />
          ) : (
            <>
              <ChevronLeft size={14} />
              <span>Tutup</span>
            </>
          )}
        </button>
      </div>
    </aside>
  );
}
