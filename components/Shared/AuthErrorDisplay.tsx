'use client';

import { useRouter } from 'next/navigation';
import { useAppDispatch } from '@/rtk/hooks';
import { useLogoutMutation } from '@/rtk/api/authApi';
import { clearAuth } from '@/rtk/slices/authSlice';

interface AuthErrorDisplayProps {
    error: unknown;
}

/**
 * Component for displaying authentication errors
 */
export default function AuthErrorDisplay({ error }: AuthErrorDisplayProps) {
    const router = useRouter();
    const dispatch = useAppDispatch();
    const [logout] = useLogoutMutation();

    const errorMessage = error && typeof error === 'object' && 'data' in error
        ? (error.data as any)?.message || 'Authentication failed'
        : 'Authentication failed';

    const handleGoToLogin = () => {
        logout();
        dispatch(clearAuth());
        router.push('/login');
    };

    return (
        <div className="min-h-screen flex items-center justify-center">
            <div className="text-center">
                <h2 className="text-2xl font-bold text-red-600 mb-4">Authentication Error</h2>
                <p className="text-gray-600 mb-4">{errorMessage}</p>
                <button
                    onClick={handleGoToLogin}
                    className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
                >
                    Go to Login
                </button>
            </div>
        </div>
    );
}

