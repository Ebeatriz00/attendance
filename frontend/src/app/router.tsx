import { createBrowserRouter } from 'react-router'
import { RequireAuth } from '../features/auth/RequireAuth'
import { RequireRole } from '../features/auth/RequireRole'
import { MainLayout } from '../layouts/MainLayout'
import { HistoryPage } from '../pages/HistoryPage'
import { HomePage } from '../pages/HomePage'
import { LoginPage } from '../pages/LoginPage'
import { NotFoundPage } from '../pages/NotFoundPage'
import { ReviewsPage } from '../pages/ReviewsPage'

export const router = createBrowserRouter([
  { path: '/login', element: <LoginPage /> },
  {
    element: <RequireAuth />,
    children: [
      {
        element: <MainLayout />,
        children: [
          { index: true, element: <HomePage /> },
          {
            element: <RequireRole roles={['worker']} />,
            children: [{ path: 'history', element: <HistoryPage /> }],
          },
          {
            element: <RequireRole roles={['supervisor', 'admin']} />,
            children: [{ path: 'reviews', element: <ReviewsPage /> }],
          },
        ],
      },
    ],
  },
  { path: '*', element: <NotFoundPage /> },
])
