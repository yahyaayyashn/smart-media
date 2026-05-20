import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import {
  createPlaylist,
  deletePlaylist,
  getPlaylistById,
  getPlaylists,
  updatePlaylist,
} from '@/api/playlistApi';
import type { Playlist } from '@/types';

export const PLAYLIST_KEY = ['playlists'] as const;

export const usePlaylists = () =>
  useQuery({ queryKey: PLAYLIST_KEY, queryFn: getPlaylists });

export const usePlaylist = (id: string | undefined) =>
  useQuery({
    queryKey: ['playlist', id],
    queryFn: () => getPlaylistById(id!),
    enabled: Boolean(id),
  });

export const useCreatePlaylist = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: createPlaylist,
    onSuccess: () => qc.invalidateQueries({ queryKey: PLAYLIST_KEY }),
  });
};

export const useUpdatePlaylist = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, payload }: { id: string; payload: Partial<Playlist> }) =>
      updatePlaylist(id, payload),
    onSuccess: () => qc.invalidateQueries({ queryKey: PLAYLIST_KEY }),
  });
};

export const useDeletePlaylist = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: deletePlaylist,
    onSuccess: () => qc.invalidateQueries({ queryKey: PLAYLIST_KEY }),
  });
};
