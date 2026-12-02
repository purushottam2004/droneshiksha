import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { useAdminSession } from './useAdminSession'

export function AdminProtectedRoute() {
  const { authenticated, loading } = useAdminSession()
  const location = useLocation()

  if (loading) {
    return <p className="p-8 text-muted">Loading…</p>
  }

  if (!authenticated) {
    return <Navigate to="/admin/login" replace state={{ from: location }} />
  }

  return <Outlet />
}
