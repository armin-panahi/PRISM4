import { createBrowserRouter, type RouteObject } from 'react-router-dom';
import { HomePage } from '@/features/home/pages/HomePage';
import { RootLayout } from '@/shared/layouts/RootLayout';
import {
  EntityDetailScaffold,
  NotFoundPage,
  PlaceholderPage,
  RouteErrorPage,
} from './PlaceholderPage';

export const routes: RouteObject[] = [
  {
    path: '/',
    element: <RootLayout />,
    errorElement: <RouteErrorPage />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'team', element: <PlaceholderPage section="team" /> },
      { path: 'team/:slug', element: <EntityDetailScaffold kind="team" /> },
      { path: 'projects', element: <PlaceholderPage section="projects" /> },
      { path: 'projects/:id', element: <EntityDetailScaffold kind="projects" /> },
      { path: 'blog', element: <PlaceholderPage section="insights" /> },
      { path: 'blog/:slug', element: <EntityDetailScaffold kind="insights" /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
];

export const router = createBrowserRouter(routes, {
  basename: import.meta.env.BASE_URL,
});
