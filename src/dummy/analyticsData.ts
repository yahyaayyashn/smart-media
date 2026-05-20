import type { AnalyticsData, DashboardStats, PlaybackPoint, ActivityLogEntry } from '@/types';

export const dummyAnalytics7d: AnalyticsData = {
  summary: {
    totalViewers: 1250,
    avgPerDay: 178,
    peakHour: '14:00',
    topContent: 'Video Produk Terbaru',
  },
  gender: { male: 62, female: 38 },
  ageGroups: [
    { group: '18-24', count: 420 },
    { group: '25-34', count: 380 },
    { group: '35-44', count: 280 },
    { group: '45+', count: 170 },
  ],
  viewerTrend: [
    { date: '09 Jan', viewers: 145 },
    { date: '10 Jan', viewers: 162 },
    { date: '11 Jan', viewers: 138 },
    { date: '12 Jan', viewers: 190 },
    { date: '13 Jan', viewers: 175 },
    { date: '14 Jan', viewers: 210 },
    { date: '15 Jan', viewers: 230 },
  ],
};

export const dummyAnalytics30d: AnalyticsData = {
  summary: {
    totalViewers: 5320,
    avgPerDay: 177,
    peakHour: '15:00',
    topContent: 'Promo Liburan Bali',
  },
  gender: { male: 58, female: 42 },
  ageGroups: [
    { group: '18-24', count: 1620 },
    { group: '25-34', count: 1480 },
    { group: '35-44', count: 1320 },
    { group: '45+', count: 900 },
  ],
  viewerTrend: Array.from({ length: 30 }, (_, i) => {
    const day = i + 1;
    const base = 150 + Math.round(Math.sin(i / 3) * 40 + i * 1.2);
    return { date: `${String(day).padStart(2, '0')} Jan`, viewers: base };
  }),
};

export const dummyDashboardStats: DashboardStats = {
  totalDisplay: 120,
  totalDisplayChange: 12,
  onlineDisplay: 98,
  onlinePercent: 81.7,
  totalContent: 320,
  totalContentChange: 18,
  totalPlaylist: 45,
  totalPlaylistChange: 7,
};

export const dummyPlaybackTrend: PlaybackPoint[] = [
  { date: '09 Jan', tayang: 120, selesai: 95 },
  { date: '10 Jan', tayang: 138, selesai: 110 },
  { date: '11 Jan', tayang: 125, selesai: 102 },
  { date: '12 Jan', tayang: 160, selesai: 132 },
  { date: '13 Jan', tayang: 152, selesai: 130 },
  { date: '14 Jan', tayang: 178, selesai: 150 },
  { date: '15 Jan', tayang: 195, selesai: 168 },
];

export const dummyActivityLog: ActivityLogEntry[] = [
  { id: 'a1', device: 'Display Lobby Jakarta', message: "Memulai playlist 'Promo Juni'", time: '10:30', status: 'success' },
  { id: 'a2', device: 'Display Store Surabaya', message: 'Konten berhasil diperbarui', time: '10:25', status: 'success' },
  { id: 'a3', device: 'Display RS Bandung', message: 'Perangkat kembali online', time: '10:20', status: 'warning' },
  { id: 'a4', device: 'Display Mall Bali', message: 'Menjalankan jadwal baru', time: '10:15', status: 'success' },
  { id: 'a5', device: 'Display Office SCBD', message: 'Perangkat offline terdeteksi', time: '09:45', status: 'error' },
  { id: 'a6', device: 'Display Airport Bali', message: 'Sinkronisasi konten selesai', time: '09:30', status: 'success' },
];
