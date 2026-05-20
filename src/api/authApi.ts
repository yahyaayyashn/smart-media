import { USE_DUMMY, delay } from '@/dummy';
import { dummyToken, dummyUser } from '@/dummy/authData';
import type { AuthResponse } from '@/types';
import { client } from './client';

export const login = async (email: string, _password: string): Promise<AuthResponse> => {
  if (USE_DUMMY) {
    await delay();
    return { token: dummyToken, user: { ...dummyUser, email: email || dummyUser.email } };
  }
  const res = await client.post('/auth/login', { email, password: _password });
  return res.data;
};

export const logout = async (): Promise<void> => {
  if (USE_DUMMY) {
    await delay(100);
    return;
  }
  await client.post('/auth/logout');
};

export const fetchMe = async () => {
  if (USE_DUMMY) {
    await delay();
    return dummyUser;
  }
  const res = await client.get('/auth/me');
  return res.data;
};
