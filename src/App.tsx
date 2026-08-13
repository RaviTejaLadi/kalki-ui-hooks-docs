import React, { Suspense } from 'react';
import { createBrowserRouter, RouterProvider, Outlet } from 'react-router-dom';
import { ScrollToTop } from 'kalki-ui';
import ErrorBoundary from './components/ErrorBoundary';
import Loading from './components/Loading';
import NotFound from './components/NotFound';
import TopBar from './components/Layout/TopBar/TopBar';

const LazyHome = React.lazy(() => import('./pages/Home'));
const LazyHooksLayout = React.lazy(() => import('./components/Layout/HooksLayout/HooksLayout'));
const HooksHomePage = React.lazy(() => import('./pages/HooksHomePage'));
const LazyHookDetail = React.lazy(() => import('./pages/HookDetail'));

const RootLayout: React.FC = () => {
  return (
    <ErrorBoundary>
      <div className="relative flex min-h-screen flex-col overflow-x-hidden bg-background">
        <TopBar />
        <main className="min-w-0 flex-1 overflow-x-hidden pt-14">
          <Suspense fallback={<Loading />}>
            <Outlet />
          </Suspense>
        </main>
        <ScrollToTop variant="outline" />
      </div>
    </ErrorBoundary>
  );
};

const router = createBrowserRouter([
  {
    path: '/',
    element: <RootLayout />,
    errorElement: <NotFound />,
    children: [
      {
        index: true,
        element: <LazyHome />,
      },
      {
        path: 'hooks',
        element: <LazyHooksLayout />,
        children: [
          {
            index: true,
            element: <HooksHomePage />,
          },
          {
            path: ':hookPath',
            element: <LazyHookDetail />,
          },
        ],
      },
      {
        path: '*',
        element: <NotFound />,
      },
    ],
  },
]);

const App: React.FC = () => {
  return <RouterProvider router={router} />;
};

export default App;
