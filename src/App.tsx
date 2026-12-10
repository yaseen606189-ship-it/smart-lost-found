import { lazy, Suspense, useEffect } from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { ToastProvider } from './store/Toast';
import { ConfirmProvider } from './store/Confirm';
import { StoreProvider } from './store/AppStore';
import PublicLayout from './layouts/PublicLayout';
import AppLayout from './layouts/AppLayout';
import { PageLoader } from './components/ui/Skeleton';

const Landing = lazy(() => import('./pages/Landing'));
const Dashboard = lazy(() => import('./pages/Dashboard'));
const Browse = lazy(() => import('./pages/Browse'));
const ItemDetail = lazy(() => import('./pages/ItemDetail'));
const Report = lazy(() => import('./pages/Report'));
const MyReports = lazy(() => import('./pages/MyReports'));
const Matches = lazy(() => import('./pages/Matches'));
const Claims = lazy(() => import('./pages/Claims'));
const Notifications = lazy(() => import('./pages/Notifications'));
const Safety = lazy(() => import('./pages/Safety'));
const NotFound = lazy(() => import('./pages/NotFound'));

function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (!hash) window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
}

export default function App() {
  return (
    <ToastProvider>
      <ConfirmProvider>
        <StoreProvider>
          <ScrollToTop />
          <Suspense fallback={<PageLoader />}>
            <Routes>
              <Route element={<PublicLayout />}>
                <Route index element={<Landing />} />
              </Route>
              <Route path="app" element={<AppLayout />}>
                <Route index element={<Dashboard />} />
                <Route path="browse" element={<Browse />} />
                <Route path="items/:id" element={<ItemDetail />} />
                <Route path="report" element={<Navigate to="/app/report/lost" replace />} />
                <Route path="report/:kind" element={<Report />} />
                <Route path="my-reports" element={<MyReports />} />
                <Route path="matches" element={<Matches />} />
                <Route path="claims" element={<Claims />} />
                <Route path="notifications" element={<Notifications />} />
                <Route path="safety" element={<Safety />} />
                <Route path="*" element={<NotFound inApp />} />
              </Route>
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </StoreProvider>
      </ConfirmProvider>
    </ToastProvider>
  );
}
