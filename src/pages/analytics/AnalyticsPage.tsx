import { useState } from 'react';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { Crown, Eye, TrendingUp, Users } from 'lucide-react';
import { PageHeader } from '@/components/layout/PageHeader';
import { Card, CardHeader } from '@/components/ui/Card';
import { StatCard } from '@/components/ui/StatCard';
import { SkeletonCard, Skeleton } from '@/components/ui/Skeleton';
import { useAnalytics } from '@/hooks/useAnalytics';
import { cn } from '@/lib/cn';
import type { AnalyticsRange } from '@/api/analyticsApi';

const RANGES: { label: string; value: AnalyticsRange }[] = [
  { label: '7 Hari', value: '7d' },
  { label: '30 Hari', value: '30d' },
];

const GENDER_COLORS = ['#3B82F6', '#8B5CF6'];

export default function AnalyticsPage() {
  const [range, setRange] = useState<AnalyticsRange>('7d');
  const { data, isLoading } = useAnalytics(range);

  const genderData = data
    ? [
        { name: 'Male', value: data.gender.male },
        { name: 'Female', value: data.gender.female },
      ]
    : [];

  return (
    <div>
      <PageHeader
        title="Analytics"
        description="Ringkasan penonton dan performa konten."
        action={
          <div className="flex rounded-md border border-content-border overflow-hidden">
            {RANGES.map((r) => (
              <button
                key={r.value}
                onClick={() => setRange(r.value)}
                className={cn(
                  'px-3 py-1.5 text-xs font-medium transition-all',
                  range === r.value
                    ? 'bg-primary-muted text-primary'
                    : 'text-content-text-muted hover:text-content-text-primary',
                )}
              >
                {r.label}
              </button>
            ))}
          </div>
        }
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {isLoading || !data ? (
          <>
            <SkeletonCard />
            <SkeletonCard />
            <SkeletonCard />
            <SkeletonCard />
          </>
        ) : (
          <>
            <StatCard label="Total Viewers" value={data.summary.totalViewers.toLocaleString()} icon={Users} iconTone="teal" />
            <StatCard label="Rata-rata / Hari" value={data.summary.avgPerDay} icon={TrendingUp} iconTone="blue" />
            <StatCard label="Peak Hour" value={data.summary.peakHour} icon={Eye} iconTone="orange" />
            <StatCard label="Top Content" value={data.summary.topContent} icon={Crown} iconTone="purple" />
          </>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-6">
        <Card className="lg:col-span-2">
          <CardHeader title="Viewer Trend" subtitle={`Tren penonton ${range === '7d' ? '7 hari' : '30 hari'} terakhir`} />
          {isLoading || !data ? (
            <Skeleton className="h-64" />
          ) : (
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={data.viewerTrend}>
                  <defs>
                    <linearGradient id="viewers" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#3B82F6" stopOpacity={0.3} />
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
                  <Area type="monotone" dataKey="viewers" stroke="#3B82F6" fill="url(#viewers)" strokeWidth={2.5} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          )}
        </Card>

        <Card>
          <CardHeader title="Gender Distribution" />
          {isLoading || !data ? (
            <Skeleton className="h-64" />
          ) : (
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={genderData}
                    innerRadius={55}
                    outerRadius={85}
                    paddingAngle={3}
                    dataKey="value"
                    nameKey="name"
                  >
                    {genderData.map((_, i) => (
                      <Cell key={i} fill={GENDER_COLORS[i]} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{ background: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: 8, fontSize: 12, boxShadow: '0 4px 12px rgba(0,0,0,0.10)' }}
                    labelStyle={{ color: '#1A2B4A', fontWeight: 600 }}
                  />
                  <Legend wrapperStyle={{ fontSize: 12, color: '#64748B' }} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          )}
        </Card>
      </div>

      <Card>
        <CardHeader title="Age Group Distribution" subtitle="Jumlah viewer per kelompok usia" />
        {isLoading || !data ? (
          <Skeleton className="h-72" />
        ) : (
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data.ageGroups}>
                <CartesianGrid stroke="#E2E8F0" strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="group" stroke="#94A3B8" tickLine={false} axisLine={{ stroke: '#E2E8F0' }} />
                <YAxis stroke="#94A3B8" tickLine={false} axisLine={false} />
                <Tooltip
                  cursor={{ fill: 'rgba(59, 130, 246, 0.06)' }}
                  contentStyle={{ background: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: 8, fontSize: 12, boxShadow: '0 4px 12px rgba(0,0,0,0.10)' }}
                  labelStyle={{ color: '#1A2B4A', fontWeight: 600 }}
                />
                <Bar dataKey="count" fill="#3B82F6" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        )}
      </Card>
    </div>
  );
}
