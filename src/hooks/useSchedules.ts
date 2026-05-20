import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import {
  createSchedule,
  deleteSchedule,
  getSchedules,
  updateSchedule,
} from '@/api/scheduleApi';
import type { Schedule } from '@/types';

export const SCHEDULE_KEY = ['schedules'] as const;

export const useSchedules = () =>
  useQuery({ queryKey: SCHEDULE_KEY, queryFn: getSchedules });

export const useCreateSchedule = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: createSchedule,
    onSuccess: () => qc.invalidateQueries({ queryKey: SCHEDULE_KEY }),
  });
};

export const useUpdateSchedule = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, payload }: { id: string; payload: Partial<Schedule> }) =>
      updateSchedule(id, payload),
    onSuccess: () => qc.invalidateQueries({ queryKey: SCHEDULE_KEY }),
  });
};

export const useDeleteSchedule = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: deleteSchedule,
    onSuccess: () => qc.invalidateQueries({ queryKey: SCHEDULE_KEY }),
  });
};
