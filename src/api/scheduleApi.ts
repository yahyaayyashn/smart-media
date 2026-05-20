import { USE_DUMMY, delay } from '@/dummy';
import { dummySchedules } from '@/dummy/scheduleData';
import type { Schedule } from '@/types';
import { client } from './client';

let store: Schedule[] = [...dummySchedules];

export const getSchedules = async (): Promise<Schedule[]> => {
  if (USE_DUMMY) {
    await delay();
    return [...store];
  }
  const res = await client.get('/schedules');
  return res.data;
};

export const createSchedule = async (payload: Omit<Schedule, 'id' | 'status'>): Promise<Schedule> => {
  if (USE_DUMMY) {
    await delay();
    const today = new Date().toISOString().slice(0, 10);
    let status: Schedule['status'] = 'active';
    if (payload.startDate > today) status = 'upcoming';
    else if (payload.endDate < today) status = 'ended';
    const item: Schedule = { id: `s${Date.now()}`, status, ...payload };
    store = [item, ...store];
    return item;
  }
  const res = await client.post('/schedules', payload);
  return res.data;
};

export const updateSchedule = async (id: string, payload: Partial<Schedule>): Promise<Schedule> => {
  if (USE_DUMMY) {
    await delay();
    store = store.map((s) => (s.id === id ? { ...s, ...payload } : s));
    return store.find((s) => s.id === id)!;
  }
  const res = await client.put(`/schedules/${id}`, payload);
  return res.data;
};

export const deleteSchedule = async (id: string): Promise<void> => {
  if (USE_DUMMY) {
    await delay();
    store = store.filter((s) => s.id !== id);
    return;
  }
  await client.delete(`/schedules/${id}`);
};
