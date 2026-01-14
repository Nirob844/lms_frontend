import { useEffect } from 'react';
import { useAppDispatch, useAppSelector } from '@/rtk/hooks';
import { clearAuth, initializeFromToken } from '@/rtk/slices/authSlice';
import { useCheckAuthQuery } from '@/rtk/api/authApi';
import { getCookie } from '@/lib/tokenUtils';

/**
 * Custom hook for handling authentication initialization
 * Checks for token and initializes auth state accordingly
 */
export const useAuthInitialization = () => {
  const dispatch = useAppDispatch();
  const { isAuthenticated, isInitialized } = useAppSelector((state) => state.auth);
  
  const hasToken = typeof document !== 'undefined' ? getCookie('token') !== null : false;
  const { refetch: checkAuth, isLoading: isCheckingAuth } = useCheckAuthQuery(undefined, {
    skip: !hasToken,
  });

  useEffect(() => {
    const initializeAuth = async () => {
      const token = getCookie('token');

      if (token && !isAuthenticated && !isCheckingAuth) {
        try {
          await checkAuth();
        } catch (error) {
          // If checkAuth fails but we have a token, initialize with token
          dispatch(initializeFromToken(token));
        }
      } else if (!token && !isAuthenticated && !isInitialized) {
        dispatch(clearAuth());
      }
    };

    initializeAuth();
  }, [dispatch, isAuthenticated, isInitialized, isCheckingAuth, hasToken, checkAuth]);

  return {
    isCheckingAuth,
    isAuthInProgress: isCheckingAuth || (!isInitialized && hasToken),
    isInitialized,
  };
};

