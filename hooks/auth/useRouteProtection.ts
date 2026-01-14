import { useEffect } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { useAppSelector, useAppDispatch } from '@/rtk/hooks';
import { useLogoutMutation } from '@/rtk/api/authApi';
import { clearAuth } from '@/rtk/slices/authSlice';
import { getCookie } from '@/lib/tokenUtils';

// Get dashboard path based on user role
const getDashboardPath = (role?: string): string => {
  if (role === 'admin') {
    return '/admin/dashboard';
  }
  return '/user/dashboard';
};

interface UseRouteProtectionProps {
  requireAuth: boolean;
  allowedRoles: ('user' | 'admin' | 'student')[];
  isAuthInProgress: boolean;
  isInitialized: boolean;
}

/**
 * Custom hook for handling route protection and redirects
 */
export const useRouteProtection = ({
  requireAuth,
  allowedRoles,
  isAuthInProgress,
  isInitialized,
}: UseRouteProtectionProps) => {
  const router = useRouter();
  const pathname = usePathname();
  const dispatch = useAppDispatch();
  const { isAuthenticated, user } = useAppSelector((state) => state.auth);
  const [logout] = useLogoutMutation();

  const hasToken = typeof document !== 'undefined' ? getCookie('token') !== null : false;

  // Handle redirects when auth is ready
  useEffect(() => {
    if (isAuthInProgress || !isInitialized) return;

    // Redirect to login if auth is required but user is not authenticated
    if (requireAuth && (!isAuthenticated || !hasToken)) {
      router.push('/login');
      return;
    }

    // Redirect authenticated users away from auth pages
    if (isAuthenticated && (pathname === '/login' || pathname === '/sign-up')) {
      const dashboardPath = getDashboardPath(user?.role);
      router.push(dashboardPath);
      return;
    }

    // Check role-based access
    if (isAuthenticated && user && allowedRoles.length > 0) {
      const hasRequiredRole = allowedRoles.includes(user.role);
      
      if (!hasRequiredRole) {
        const dashboardPath = getDashboardPath(user.role);
        router.push(dashboardPath);
        return;
      }
    }
  }, [
    isAuthenticated,
    user,
    isAuthInProgress,
    isInitialized,
    pathname,
    router,
    allowedRoles,
    requireAuth,
    hasToken,
  ]);

  // Handle token mismatch (authenticated but no token)
  useEffect(() => {
    if (requireAuth && isAuthenticated && !hasToken) {
      logout();
      dispatch(clearAuth());
      router.push('/login');
    }
  }, [requireAuth, isAuthenticated, hasToken, dispatch, router, logout]);

  return {
    isAuthenticated,
    user,
    hasToken,
  };
};

