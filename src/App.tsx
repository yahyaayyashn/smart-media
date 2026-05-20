import { useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { AppShell } from '@/components/layout/AppShell';
import { ProtectedRoute } from '@/components/auth/ProtectedRoute';
import { ToastViewport } from '@/components/ui/Toast';
import { useAuthStore } from '@/stores/authStore';
import { fetchMe } from '@/api/authApi';

import LoginPage from '@/pages/auth/LoginPage';
import DashboardPage from '@/pages/dashboard/DashboardPage';
import ContentListPage from '@/pages/content/ContentListPage';
import ContentUploadPage from '@/pages/content/ContentUploadPage';
import PlaylistListPage from '@/pages/playlist/PlaylistListPage';
import PlaylistFormPage from '@/pages/playlist/PlaylistFormPage';
import SchedulePage from '@/pages/schedule/SchedulePage';
import DeviceListPage from '@/pages/device/DeviceListPage';
import DeviceDetailPage from '@/pages/device/DeviceDetailPage';
import AnalyticsPage from '@/pages/analytics/AnalyticsPage';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: 1,
      staleTime: 30_000,
    },
  },
});

function AuthBootstrap() {
  const token = useAuthStore((s) => s.token);
  const user = useAuthStore((s) => s.user);
  const setUser = useAuthStore((s) => s.setUser);

  useEffect(() => {
    if (token && !user) {
      fetchMe()
        .then((u) => setUser(u))
        .catch(() => undefined);
    }
  }, [token, user, setUser]);

  return null;
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <AuthBootstrap />
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route element={<ProtectedRoute />}>
            <Route element={<AppShell />}>
              <Route path="/" element={<DashboardPage />} />
              <Route path="/content" element={<ContentListPage />} />
              <Route path="/content/upload" element={<ContentUploadPage />} />
              <Route path="/playlist" element={<PlaylistListPage />} />
              <Route path="/playlist/new" element={<PlaylistFormPage />} />
              <Route path="/playlist/:id/edit" element={<PlaylistFormPage />} />
              <Route path="/schedule" element={<SchedulePage />} />
              <Route path="/device" element={<DeviceListPage />} />
              <Route path="/device/:id" element={<DeviceDetailPage />} />
              <Route path="/analytics" element={<AnalyticsPage />} />
            </Route>
          </Route>
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
        <ToastViewport />
      </BrowserRouter>
    </QueryClientProvider>
  );
}
