import { USE_DUMMY, delay } from '@/dummy';
import { dummyDevices } from '@/dummy/deviceData';
import type { Device } from '@/types';
import { client } from './client';

let store: Device[] = [...dummyDevices];

export const getDevices = async (): Promise<Device[]> => {
  if (USE_DUMMY) {
    await delay();
    return [...store];
  }
  const res = await client.get('/devices');
  return res.data;
};

export const getDeviceById = async (id: string): Promise<Device | undefined> => {
  if (USE_DUMMY) {
    await delay();
    return store.find((d) => d.id === id);
  }
  const res = await client.get(`/devices/${id}`);
  return res.data;
};

export const createDevice = async (
  payload: Omit<Device, 'id' | 'status' | 'lastSync' | 'currentPlaylist' | 'resolution'> &
    Partial<Pick<Device, 'resolution'>>,
): Promise<Device> => {
  if (USE_DUMMY) {
    await delay();
    const item: Device = {
      id: `d${Date.now()}`,
      status: 'offline',
      resolution: payload.resolution || '1920x1080',
      lastSync: new Date().toISOString(),
      currentPlaylist: null,
      ...payload,
    } as Device;
    store = [item, ...store];
    return item;
  }
  const res = await client.post('/devices', payload);
  return res.data;
};

export const updateDevice = async (id: string, payload: Partial<Device>): Promise<Device> => {
  if (USE_DUMMY) {
    await delay();
    store = store.map((d) => (d.id === id ? { ...d, ...payload } : d));
    return store.find((d) => d.id === id)!;
  }
  const res = await client.put(`/devices/${id}`, payload);
  return res.data;
};

export const deleteDevice = async (id: string): Promise<void> => {
  if (USE_DUMMY) {
    await delay();
    store = store.filter((d) => d.id !== id);
    return;
  }
  await client.delete(`/devices/${id}`);
};

export const syncDevice = async (id: string): Promise<Device> => {
  if (USE_DUMMY) {
    await delay(600);
    store = store.map((d) => (d.id === id ? { ...d, lastSync: new Date().toISOString() } : d));
    return store.find((d) => d.id === id)!;
  }
  const res = await client.post(`/devices/${id}/sync`);
  return res.data;
};
