import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import {
  createContent,
  deleteContent,
  getContentById,
  getContents,
  updateContent,
} from '@/api/contentApi';
import type { Content } from '@/types';

export const CONTENT_KEY = ['contents'] as const;

export const useContents = () =>
  useQuery({ queryKey: CONTENT_KEY, queryFn: getContents });

export const useContent = (id: string | undefined) =>
  useQuery({
    queryKey: ['content', id],
    queryFn: () => getContentById(id!),
    enabled: Boolean(id),
  });

export const useCreateContent = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: createContent,
    onSuccess: () => qc.invalidateQueries({ queryKey: CONTENT_KEY }),
  });
};

export const useUpdateContent = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, payload }: { id: string; payload: Partial<Content> }) =>
      updateContent(id, payload),
    onSuccess: () => qc.invalidateQueries({ queryKey: CONTENT_KEY }),
  });
};

export const useDeleteContent = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: deleteContent,
    onSuccess: () => qc.invalidateQueries({ queryKey: CONTENT_KEY }),
  });
};
