export function getRoleBasedRedirect(role: string) {
  const redirects: Record<string, string> = {
    admin: '/admin',
    technician: '/technician',
    user: '/user',
    manager: '/admin/reports'
  };
  return redirects[role] || '/user';
}
