import type { Schedule } from '@/types';

export const dummySchedules: Schedule[] = [
  { id: 's1', playlistId: 'p1', playlistName: 'Promo Juni', deviceIds: ['d1', 'd4'], startDate: '2024-01-15', endDate: '2024-01-31', startTime: '08:00', endTime: '22:00', repeat: 'daily', status: 'active' },
  { id: 's2', playlistId: 'p2', playlistName: 'Info Produk', deviceIds: ['d2'], startDate: '2024-01-15', endDate: '2024-02-15', startTime: '09:00', endTime: '21:00', repeat: 'daily', status: 'active' },
  { id: 's3', playlistId: 'p4', playlistName: 'Welcome Guest', deviceIds: ['d7'], startDate: '2024-01-01', endDate: '2024-12-31', startTime: '00:00', endTime: '23:59', repeat: 'daily', status: 'active' },
  { id: 's4', playlistId: 'p3', playlistName: 'Informasi RS', deviceIds: ['d3'], startDate: '2024-01-15', endDate: '2024-03-31', startTime: '07:00', endTime: '20:00', repeat: 'daily', status: 'active' },
  { id: 's5', playlistId: 'p5', playlistName: 'Flight Info', deviceIds: ['d5'], startDate: '2024-01-15', endDate: '2024-12-31', startTime: '05:00', endTime: '23:00', repeat: 'daily', status: 'active' },
  { id: 's6', playlistId: 'p1', playlistName: 'Promo Juni', deviceIds: ['d8'], startDate: '2024-01-20', endDate: '2024-01-20', startTime: '10:00', endTime: '18:00', repeat: 'once', status: 'upcoming' },
  { id: 's7', playlistId: 'p6', playlistName: 'Info Akademik', deviceIds: ['d10'], startDate: '2024-01-15', endDate: '2024-06-30', startTime: '07:00', endTime: '19:00', repeat: 'daily', status: 'active' },
  { id: 's8', playlistId: 'p2', playlistName: 'Info Produk', deviceIds: ['d9'], startDate: '2024-01-10', endDate: '2024-01-14', startTime: '09:00', endTime: '21:00', repeat: 'daily', status: 'ended' },
];
