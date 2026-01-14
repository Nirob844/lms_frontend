/**
 * Get dashboard path based on user role
 */
export const getDashboardPath = (role?: string): string => {
  if (role === 'admin') {
    return '/admin/dashboard';
  }
  return '/user/dashboard';
};

