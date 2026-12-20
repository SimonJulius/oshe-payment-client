import type { RouteObject } from 'react-router-dom'
import Login from '../../../modules/auth/pages/Login'
import AuthRouteLayout from './auth-route-layout'
import { ROUTES } from '../paths'

export const authenticationRoutes = {
  element: <AuthRouteLayout />,
  children: [
    { index: true, element: <Login /> },
    { path: ROUTES.AUTH.LOGIN, element: <Login /> },
  ],
} satisfies RouteObject
