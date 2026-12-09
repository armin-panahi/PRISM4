import { Outlet, type RouteObject } from 'react-router'
import { SiteLayout } from '../../shared/layouts/SiteLayout'
import { NotFoundPage } from '../../shared/components/NotFoundPage'
import { TeamPage } from '../../features/team/pages/TeamPage'
import { RouteErrorPage } from './RouteErrorPage'

export const routes: RouteObject[] = [
  {
    element: <SiteLayout />,
    HydrateFallback: () => null,
    children: [
      {
        element: <Outlet />,
        errorElement: <RouteErrorPage />,
        children: [
          {
            index: true,
            lazy: async () => ({ Component: (await import('../../features/home/pages/HomePage')).HomePage }),
          },
          { path: 'team', element: <TeamPage /> },
          {
            path: 'team/:slug',
            lazy: async () => ({ Component: (await import('../../features/team/pages/MemberPage')).MemberPage }),
          },
          {
            path: 'projects',
            lazy: async () => ({ Component: (await import('../../features/projects/pages/ProjectsListPage')).ProjectsPage }),
          },
          {
            path: 'projects/:id',
            lazy: async () => ({ Component: (await import('../../features/projects/pages/ProjectDetailPage')).ProjectPage }),
          },
          {
            path: 'blog',
            lazy: async () => ({ Component: (await import('../../features/blog/pages/BlogPage')).BlogPage }),
          },
          {
            path: 'blog/:slug',
            lazy: async () => ({ Component: (await import('../../features/blog/pages/ArticlePage')).ArticlePage }),
          },
          { path: '*', element: <NotFoundPage /> },
        ],
      },
    ],
  },
]
