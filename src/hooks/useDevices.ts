import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import {
  createDevice,
  deleteDevice,
  getDeviceById,
  getDevices,
  syncDevice,
  updateDevice,
} from '@/api/deviceApi';
import type { Device } from '@/types';

export const DEVICE_KEY = ['devices'] as const;

export const useDevices = () =>
  useQuery({ queryKey: DEVICE_KEY, queryFn: getDevices });

export const useDevice = (id: string | undefined) =>
  useQuery({
    queryKey: ['device', id],
    queryFn: () => getDeviceById(id!),
    enabled: Boolean(id),
  });

export const useCreateDevice = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: createDevice,
    onSuccess: () => qc.invalidateQueries({ queryKey: DEVICE_KEY }),
  });
};

export const useUpdateDevice = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, payload }: { id: string; payload: Partial<Device> }) =>
      updateDevice(id, payload),
    onSuccess: (_, vars) => {
      qc.invalidateQueries({ queryKey: DEVICE_KEY });
      qc.invalidateQueries({ queryKey: ['device', vars.id] });
    },
  });
};

export const useDeleteDevice = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: deleteDevice,
    onSuccess: () => qc.invalidateQueries({ queryKey: DEVICE_KEY }),
  });
};

export const useSyncDevice = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: syncDevice,
    onSuccess: (_, id) => {
      qc.invalidateQueries({ queryKey: DEVICE_KEY });
      qc.invalidateQueries({ queryKey: ['device', id] });
    },
  });
};
