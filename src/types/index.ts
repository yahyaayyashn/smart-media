export type Role = 'admin' | 'operator' | 'viewer';

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
}

export interface AuthResponse {
  token: string;
  user: User;
}

export type DeviceStatus = 'online' | 'offline' | 'warning';
export type DeviceType = 'Display' | 'Player Box' | 'Android';

export interface Device {
  id: string;
  name: string;
  location: string;
  type: DeviceType;
  status: DeviceStatus;
  ip: string;
  resolution: string;
  lastSync: string;
  currentPlaylist: string | null;
}

export type ContentType = 'image' | 'video' | 'text';

export interface Content {
  id: string;
  title: string;
  type: ContentType;
  url: string | null;
  textContent?: string;
  duration: number;
  size: string;
  tags: string[];
  createdAt: string;
}

export interface Playlist {
  id: string;
  name: string;
  contentIds: string[];
  totalDuration: number;
  assignedDevices: string[];
  updatedAt: string;
}

export type ScheduleStatus = 'active' | 'upcoming' | 'ended';
export type ScheduleRepeat = 'once' | 'daily' | 'weekly';

export interface Schedule {
  id: string;
  playlistId: string;
  playlistName: string;
  deviceIds: string[];
  startDate: string;
  endDate: string;
  startTime: string;
  endTime: string;
  repeat: ScheduleRepeat;
  status: ScheduleStatus;
}

export interface DashboardStats {
  totalDisplay: number;
  totalDisplayChange: number;
  onlineDisplay: number;
  onlinePercent: number;
  totalContent: number;
  totalContentChange: number;
  totalPlaylist: number;
  totalPlaylistChange: number;
}

export interface PlaybackPoint {
  date: string;
  tayang: number;
  selesai: number;
}

export interface ActivityLogEntry {
  id: string;
  device: string;
  message: string;
  time: string;
  status: 'success' | 'warning' | 'error';
}

export interface AnalyticsData {
  summary: {
    totalViewers: number;
    avgPerDay: number;
    peakHour: string;
    topContent: string;
  };
  gender: { male: number; female: number };
  ageGroups: { group: string; count: number }[];
  viewerTrend: { date: string; viewers: number }[];
}
