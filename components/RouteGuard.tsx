'use client';

import { useAppSelector } from '@/rtk/hooks';
import { useCheckAuthQuery } from '@/rtk/api/authApi';
import { useAuthInitialization } from '@/hooks/auth/useAuthInitialization';
import { useRouteProtection } from '@/hooks/auth/useRouteProtection';
import LoadingOverlay from './Resuable/LoadingOverlay';
import AuthErrorDisplay from './Shared/AuthErrorDisplay';
import { getCookie } from '@/lib/tokenUtils';

interface RouteGuardProps {
  children: React.ReactNode;
  allowedRoles?: ('user' | 'admin' | 'student')[];
  requireAuth?: boolean;
}

/**
 * RouteGuard component for protecting routes based on authentication and roles
 * Simplified and organized using custom hooks
 */
export default function RouteGuard({
  children,
  allowedRoles = ['user', 'admin', 'student'],
  requireAuth = true,
}: RouteGuardProps) {
  const { user, isAuthenticated } = useAppSelector((state) => state.auth);
  const hasToken = typeof document !== 'undefined' ? getCookie('token') !== null : false;
  

  const { isAuthInProgress, isInitialized } = useAuthInitialization();
  
  // Get auth check error
  const { error: checkAuthError } = useCheckAuthQuery(undefined, {
    skip: !hasToken,
  });


  useRouteProtection({
    requireAuth,
    allowedRoles,
    isAuthInProgress,
    isInitialized,
  });


  if (isAuthInProgress) {
    return <LoadingOverlay loadingText="Loading..." delay={500} />;
  }

  if (
    checkAuthError &&
    requireAuth &&
    isInitialized &&
    !isAuthInProgress &&
    !isAuthenticated
  ) {
    return <AuthErrorDisplay error={checkAuthError} />;
  }

  // Allow access if:
  // 1. Auth is not required, OR
  // 2. User is authenticated and has required role
  const hasAccess = !requireAuth || (isAuthenticated && user && allowedRoles.includes(user.role));

  if (hasAccess) {
    return <>{children}</>;
  }

  if (!hasToken) {
    return null;
  }

  return <LoadingOverlay loadingText="Loading..." delay={300} />;
}
