import type { Playlist } from '@/types';

export const dummyPlaylists: Playlist[] = [
  { id: 'p1', name: 'Promo Juni', contentIds: ['c1', 'c2', 'c9'], totalDuration: 85, assignedDevices: ['d1', 'd4'], updatedAt: '2024-01-14T10:00:00Z' },
  { id: 'p2', name: 'Info Produk', contentIds: ['c3', 'c7', 'c10'], totalDuration: 35, assignedDevices: ['d2'], updatedAt: '2024-01-13T11:00:00Z' },
  { id: 'p3', name: 'Informasi RS', contentIds: ['c3', 'c6', 'c11'], totalDuration: 30, assignedDevices: ['d3'], updatedAt: '2024-01-12T09:00:00Z' },
  { id: 'p4', name: 'Welcome Guest', contentIds: ['c4', 'c8'], totalDuration: 70, assignedDevices: ['d7'], updatedAt: '2024-01-11T14:00:00Z' },
  { id: 'p5', name: 'Flight Info', contentIds: ['c7', 'c6'], totalDuration: 27, assignedDevices: ['d5'], updatedAt: '2024-01-10T08:00:00Z' },
  { id: 'p6', name: 'Info Akademik', contentIds: ['c3', 'c6', 'c7'], totalDuration: 35, assignedDevices: ['d10'], updatedAt: '2024-01-09T16:00:00Z' },
];
