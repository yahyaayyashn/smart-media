import { USE_DUMMY, delay } from '@/dummy';
import { dummyContent } from '@/dummy/contentData';
import type { Content } from '@/types';
import { client } from './client';

// In-memory mutable store for dummy mode (per-session only)
let store: Content[] = [...dummyContent];

export const getContents = async (): Promise<Content[]> => {
  if (USE_DUMMY) {
    await delay();
    return [...store];
  }
  const res = await client.get('/contents');
  return res.data;
};

export const getContentById = async (id: string): Promise<Content | undefined> => {
  if (USE_DUMMY) {
    await delay();
    return store.find((c) => c.id === id);
  }
  const res = await client.get(`/contents/${id}`);
  return res.data;
};

export const createContent = async (payload: Omit<Content, 'id' | 'createdAt'>): Promise<Content> => {
  if (USE_DUMMY) {
    await delay();
    const item: Content = {
      ...payload,
      id: `c${Date.now()}`,
      createdAt: new Date().toISOString(),
    };
    store = [item, ...store];
    return item;
  }
  const res = await client.post('/contents', payload);
  return res.data;
};

export const updateContent = async (id: string, payload: Partial<Content>): Promise<Content> => {
  if (USE_DUMMY) {
    await delay();
    store = store.map((c) => (c.id === id ? { ...c, ...payload } : c));
    return store.find((c) => c.id === id)!;
  }
  const res = await client.put(`/contents/${id}`, payload);
  return res.data;
};

export const deleteContent = async (id: string): Promise<void> => {
  if (USE_DUMMY) {
    await delay();
    store = store.filter((c) => c.id !== id);
    return;
  }
  await client.delete(`/contents/${id}`);
};
