import { lazy, StrictMode, Suspense } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.tsx';

const AnalyticsDashboard = lazy(() => import('./components/AnalyticsDashboard.tsx'));
const isAnalyticsRoute =
  typeof window !== 'undefined' && window.location.pathname.replace(/\/+$/, '') === '/analytics';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {isAnalyticsRoute ? (
      <Suspense fallback={<div className="min-h-screen theme-canvas" />}>
        <AnalyticsDashboard />
      </Suspense>
    ) : (
      <App />
    )}
  </StrictMode>
);
