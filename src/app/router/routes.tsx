import { Outlet, type RouteObject } from 'react-router'
import { SiteLayout } from '../../shared/layouts/SiteLayout'
import { NotFoundPage } from '../../shared/components/NotFoundPage'
import { HomePage } from '../../features/home/pages/HomePage'
import { TeamPage } from '../../features/team/pages/TeamPage'
import { MemberPage } from '../../features/team/pages/MemberPage'
import { ProjectsPage } from '../../features/projects/pages/ProjectsListPage'
import { ProjectPage } from '../../features/projects/pages/ProjectDetailPage'
import { BlogPage } from '../../features/blog/pages/BlogPage'
import { ArticlePage } from '../../features/blog/pages/ArticlePage'
import { RouteErrorPage } from './RouteErrorPage'

export const routes: RouteObject[] = [
  {
    element: <SiteLayout />,
    children: [
      {
        element: <Outlet />,
        errorElement: <RouteErrorPage />,
        children: [
          { index: true, element: <HomePage /> },
          { path: 'team', element: <TeamPage /> },
          { path: 'team/:slug', element: <MemberPage /> },
          { path: 'projects', element: <ProjectsPage /> },
          { path: 'projects/:id', element: <ProjectPage /> },
          { path: 'blog', element: <BlogPage /> },
          { path: 'blog/:slug', element: <ArticlePage /> },
          { path: '*', element: <NotFoundPage /> },
        ],
      },
    ],
  },
]
