import { useRoutes } from 'react-router-dom'
import { authenticationRoutes } from './auths/auth'

export default function AppRoutes() {
  return useRoutes([authenticationRoutes, { path: '*', element: <main>404</main> }])
}
