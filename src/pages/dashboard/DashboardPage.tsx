import { MonitorSmartphone, TrendingUp, FolderOpen, ListMusic, CheckCircle2, AlertTriangle, XCircle, Users } from 'lucide-react';
import {
  Area,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  Line,
  ComposedChart,
} from 'recharts';
import { PageHeader } from '@/components/layout/PageHeader';
import { StatCard } from '@/components/ui/StatCard';
import { Card, CardHeader } from '@/components/ui/Card';
import { SkeletonCard, Skeleton } from '@/components/ui/Skeleton';
import { useActivityLog, useDashboardStats, usePlaybackTrend, useAnalytics } from '@/hooks/useAnalytics';
import { cn } from '@/lib/cn';

const statusIcon = {
  success: <CheckCircle2 size={14} className="text-success" />,
  warning: <AlertTriangle size={14} className="text-warning" />,
  error: <XCircle size={14} className="text-danger" />,
};

const statusBg = {
  success: 'bg-success-muted',
  warning: 'bg-warning-muted',
  error: 'bg-danger-muted',
};

export default function DashboardPage() {
  const { data: stats, isLoading: statsLoading } = useDashboardStats();
  const { data: trend, isLoading: trendLoading } = usePlaybackTrend();
  const { data: activity, isLoading: activityLoading } = useActivityLog();
  const { data: analytics } = useAnalytics('7d');

  return (
    <div>
      <PageHeader title="Dashboard" description="Ringkasan operasional perangkat dan konten Anda." />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {statsLoading || !stats ? (
          <>
            <SkeletonCard />
            <SkeletonCard />
            <SkeletonCard />
            <SkeletonCard />
          </>
        ) : (
          <>
            <StatCard
              label="Total Display"
              value={stats.totalDisplay}
              changePercent={stats.totalDisplayChange}
              icon={MonitorSmartphone}
              iconTone="blue"
            />
            <StatCard
              label="Online"
              value={stats.onlineDisplay}
              hint={`${stats.onlinePercent}% perangkat aktif`}
              icon={TrendingUp}
              iconTone="green"
            />
            <StatCard
              label="Total Konten"
              value={stats.totalContent}
              changePercent={stats.totalContentChange}
              icon={FolderOpen}
              iconTone="orange"
            />
            <StatCard
              label="Total Playlist"
              value={stats.totalPlaylist}
              changePercent={stats.totalPlaylistChange}
              icon={ListMusic}
              iconTone="purple"
            />
          </>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-6">
        <Card className="lg:col-span-2">
          <CardHeader title="Playback Activity" subtitle="Tayang vs Selesai · 7 hari terakhir" />
          {trendLoading || !trend ? (
            <Skeleton className="h-64 w-full" />
          ) : (
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <ComposedChart data={trend}>
                  <defs>
                    <linearGradient id="tayang" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#3B82F6" stopOpacity={0.25} />
                      <stop offset="100%" stopColor="#3B82F6" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid stroke="#E2E8F0" strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="date" stroke="#94A3B8" tickLine={false} axisLine={{ stroke: '#E2E8F0' }} />
                  <YAxis stroke="#94A3B8" tickLine={false} axisLine={false} />
                  <Tooltip
                    contentStyle={{ background: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: 8, fontSize: 12, boxShadow: '0 4px 12px rgba(0,0,0,0.10)' }}
                    labelStyle={{ color: '#1A2B4A', fontWeight: 600 }}
                  />
                  <Area type="monotone" dataKey="tayang" stroke="#3B82F6" fill="url(#tayang)" strokeWidth={2.5} />
                  <Line type="monotone" dataKey="selesai" stroke="#10B981" strokeWidth={2.5} dot={{ r: 3, fill: '#10B981' }} />
                </ComposedChart>
              </ResponsiveContainer>
            </div>
          )}
          <div className="flex items-center gap-4 mt-3 text-xs">
            <span className="inline-flex items-center gap-1.5 text-content-text-primary">
              <span className="w-2.5 h-2.5 rounded-full bg-primary" /> Tayang
            </span>
            <span className="inline-flex items-center gap-1.5 text-content-text-primary">
              <span className="w-2.5 h-2.5 rounded-full bg-success" /> Selesai
            </span>
          </div>
        </Card>

        <Card>
          <CardHeader title="Audience Snapshot" subtitle="Ringkasan 7 hari terakhir" />
          <div className="space-y-3">
            <div className="bg-content-bg rounded-lg p-4 flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-primary-muted text-primary flex items-center justify-center">
                <Users size={18} />
              </div>
              <div>
                <p className="text-xs text-content-text-muted">Total Viewer</p>
                <p className="font-display text-xl font-semibold text-content-text-primary">{analytics?.summary.totalViewers.toLocaleString() ?? '—'}</p>
              </div>
            </div>

            {analytics ? (
              <div className="bg-content-bg rounded-lg p-4 space-y-2">
                <p className="text-xs text-content-text-muted font-medium">Gender Split</p>
                <div className="flex rounded-full overflow-hidden h-2">
                  <div className="bg-primary" style={{ width: `${analytics.gender.male}%` }} />
                  <div className="bg-pink-400" style={{ width: `${analytics.gender.female}%` }} />
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-primary font-semibold">Male {analytics.gender.male}%</span>
                  <span className="text-pink-400 font-semibold">Female {analytics.gender.female}%</span>
                </div>
              </div>
            ) : (
              <Skeleton className="h-20" />
            )}

            <div className="bg-content-bg rounded-lg p-4">
              <p className="text-xs text-content-text-muted">Age Dominant</p>
              <p className="font-display text-lg font-semibold text-content-text-primary mt-1">
                {analytics
                  ? analytics.ageGroups.reduce((a, b) => (a.count > b.count ? a : b)).group
                  : '—'}
              </p>
              <p className="text-[11px] text-content-text-muted mt-0.5">Rentang usia paling banyak</p>
            </div>
          </div>
        </Card>
      </div>

      <Card>
        <CardHeader title="Aktivitas Terbaru" subtitle="Event terbaru dari semua perangkat" />
        {activityLoading || !activity ? (
          <div className="space-y-2">
            <Skeleton className="h-12 w-full" />
            <Skeleton className="h-12 w-full" />
            <Skeleton className="h-12 w-full" />
          </div>
        ) : (
          <ul className="divide-y divide-content-border max-h-[360px] overflow-y-auto">
            {activity.map((a) => (
              <li key={a.id} className="py-3 flex items-start gap-3">
                <div
                  className={cn(
                    'w-8 h-8 rounded-lg flex items-center justify-center shrink-0',
                    statusBg[a.status],
                  )}
                >
                  {statusIcon[a.status]}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-content-text-primary truncate">{a.device}</p>
                  <p className="text-xs text-content-text-muted">{a.message}</p>
                </div>
                <span className="text-xs text-content-text-muted shrink-0">{a.time}</span>
              </li>
            ))}
          </ul>
        )}
      </Card>
    </div>
  );
}
