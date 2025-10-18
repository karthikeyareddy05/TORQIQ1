export function canAccessDashboard(role?: string | null) {
  return role === 'admin' || role === 'user' || role === 'tech';
}
