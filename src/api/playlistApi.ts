import { USE_DUMMY, delay } from '@/dummy';
import { dummyPlaylists } from '@/dummy/playlistData';
import { dummyContent } from '@/dummy/contentData';
import type { Playlist } from '@/types';
import { client } from './client';

let store: Playlist[] = [...dummyPlaylists];

const computeDuration = (contentIds: string[]) =>
  contentIds.reduce((acc, id) => acc + (dummyContent.find((c) => c.id === id)?.duration || 0), 0);

export const getPlaylists = async (): Promise<Playlist[]> => {
  if (USE_DUMMY) {
    await delay();
    return [...store];
  }
  const res = await client.get('/playlists');
  return res.data;
};

export const getPlaylistById = async (id: string): Promise<Playlist | undefined> => {
  if (USE_DUMMY) {
    await delay();
    return store.find((p) => p.id === id);
  }
  const res = await client.get(`/playlists/${id}`);
  return res.data;
};

export const createPlaylist = async (
  payload: Omit<Playlist, 'id' | 'totalDuration' | 'updatedAt' | 'assignedDevices'> & {
    assignedDevices?: string[];
  },
): Promise<Playlist> => {
  if (USE_DUMMY) {
    await delay();
    const item: Playlist = {
      id: `p${Date.now()}`,
      name: payload.name,
      contentIds: payload.contentIds,
      totalDuration: computeDuration(payload.contentIds),
      assignedDevices: payload.assignedDevices || [],
      updatedAt: new Date().toISOString(),
    };
    store = [item, ...store];
    return item;
  }
  const res = await client.post('/playlists', payload);
  return res.data;
};

export const updatePlaylist = async (id: string, payload: Partial<Playlist>): Promise<Playlist> => {
  if (USE_DUMMY) {
    await delay();
    store = store.map((p) => {
      if (p.id !== id) return p;
      const next: Playlist = { ...p, ...payload, updatedAt: new Date().toISOString() };
      if (payload.contentIds) next.totalDuration = computeDuration(payload.contentIds);
      return next;
    });
    return store.find((p) => p.id === id)!;
  }
  const res = await client.put(`/playlists/${id}`, payload);
  return res.data;
};

export const deletePlaylist = async (id: string): Promise<void> => {
  if (USE_DUMMY) {
    await delay();
    store = store.filter((p) => p.id !== id);
    return;
  }
  await client.delete(`/playlists/${id}`);
};
