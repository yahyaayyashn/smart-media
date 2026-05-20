import { USE_DUMMY, delay } from '@/dummy';
import {
  dummyAnalytics7d,
  dummyAnalytics30d,
  dummyDashboardStats,
  dummyPlaybackTrend,
  dummyActivityLog,
} from '@/dummy/analyticsData';
import type { AnalyticsData, DashboardStats, PlaybackPoint, ActivityLogEntry } from '@/types';
import { client } from './client';

export type AnalyticsRange = '7d' | '30d';

export const getAnalytics = async (range: AnalyticsRange): Promise<AnalyticsData> => {
  if (USE_DUMMY) {
    await delay();
    return range === '30d' ? dummyAnalytics30d : dummyAnalytics7d;
  }
  const res = await client.get(`/analytics?range=${range}`);
  return res.data;
};

export const getDashboardStats = async (): Promise<DashboardStats> => {
  if (USE_DUMMY) {
    await delay();
    return dummyDashboardStats;
  }
  const res = await client.get('/dashboard/stats');
  return res.data;
};

export const getPlaybackTrend = async (): Promise<PlaybackPoint[]> => {
  if (USE_DUMMY) {
    await delay();
    return dummyPlaybackTrend;
  }
  const res = await client.get('/dashboard/playback-trend');
  return res.data;
};

export const getActivityLog = async (): Promise<ActivityLogEntry[]> => {
  if (USE_DUMMY) {
    await delay();
    return dummyActivityLog;
  }
  const res = await client.get('/dashboard/activity');
  return res.data;
};
