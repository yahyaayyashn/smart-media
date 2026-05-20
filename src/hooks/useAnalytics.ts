import { useQuery } from '@tanstack/react-query';
import {
  getActivityLog,
  getAnalytics,
  getDashboardStats,
  getPlaybackTrend,
  type AnalyticsRange,
} from '@/api/analyticsApi';

export const useAnalytics = (range: AnalyticsRange) =>
  useQuery({ queryKey: ['analytics', range], queryFn: () => getAnalytics(range) });

export const useDashboardStats = () =>
  useQuery({ queryKey: ['dashboard', 'stats'], queryFn: getDashboardStats });

export const usePlaybackTrend = () =>
  useQuery({ queryKey: ['dashboard', 'playback-trend'], queryFn: getPlaybackTrend });

export const useActivityLog = () =>
  useQuery({ queryKey: ['dashboard', 'activity'], queryFn: getActivityLog });
