import { Outlet } from 'react-router-dom'

/** Admin routes share cookie session auth via /api/admin/* (no Supabase required). */
export function AdminAuthLayout() {
  return <Outlet />
}
