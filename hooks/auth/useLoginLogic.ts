import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import toast from 'react-hot-toast'
import { useAppSelector } from '@/rtk/hooks'
import { useLoginMutation } from '@/rtk/api/authApi'

// Types
export interface LoginFormData {
    email: string;
    password: string;
}

export interface LoginError {
    data?: {
        data?: {
            requires_verification?: boolean;
            message?: string;
        };
        requires_verification?: boolean;
        message?: string | { message?: string; error?: string };
    };
    message?: string;
}

// Utility functions
const requiresEmailVerification = (error: LoginError): boolean => {
    return !!(
        error?.data?.data?.requires_verification ||
        error?.data?.requires_verification ||
        (error?.data?.data &&
            typeof error.data.data === 'object' &&
            error.data.data.requires_verification)
    );
};

const extractErrorMessage = (error: LoginError, defaultMessage: string = 'Login failed. Please try again.'): string => {
    const dataMessage = error?.data?.message;

    // Check if message is an object with nested message
    if (dataMessage && typeof dataMessage === 'object' && 'message' in dataMessage) {
        return dataMessage.message || defaultMessage;
    }

    // Check if message is an object with error
    if (dataMessage && typeof dataMessage === 'object' && 'error' in dataMessage) {
        return dataMessage.error || defaultMessage;
    }

    // Check if message is a string
    if (typeof dataMessage === 'string') {
        return dataMessage;
    }

    // Check top-level message
    if (error?.message) {
        return error.message;
    }

    return defaultMessage;
};

const extractVerificationErrorMessage = (error: LoginError): string => {
    const dataMessage = error?.data?.message;
    if (typeof dataMessage === 'string') {
        return dataMessage;
    }

    // If message is an object, try to get nested message
    if (dataMessage && typeof dataMessage === 'object' && 'message' in dataMessage) {
        return dataMessage.message || 'Your email is not verified.';
    }

    // Try nested data message
    if (error?.data?.data?.message) {
        return error.data.data.message;
    }

    return 'Your email is not verified.';
};

/**
 * Custom hook for handling login logic
 * Handles form submission, error handling, authentication redirect, and Google login
 */
export const useLoginLogic = (
    onVerificationRequired: (email: string, password: string, message?: string) => void
) => {
    const router = useRouter();
    const { isAuthenticated, user } = useAppSelector((state) => state.auth);
    const [loginUser, { isLoading }] = useLoginMutation();

    // Handle authentication redirect - immediate redirect, no delay
    useEffect(() => {
        if (isAuthenticated && user) {
            const dashboardPath = user.role === 'admin'
                ? '/admin/dashboard'
                : '/user/dashboard';
            router.push(dashboardPath);
        }
    }, [isAuthenticated, user, router]);

    /**
     * Handle login form submission
     */
    const handleLogin = async (data: LoginFormData) => {
        try {
            const result = await loginUser(data).unwrap();

            // Handle unsuccessful login response
            if (result && result.success === false) {
                const responseData = result as any;
                if (responseData.data?.requires_verification || responseData.requires_verification) {
                    onVerificationRequired(data.email, data.password, result.message);
                    return;
                }
                toast.error(result.message || 'Login failed. Please try again.');
                return;
            }

            toast.success(result.message || 'Login successful!');
        } catch (error: any) {
            handleLoginError(error as LoginError, data);
        }
    };

    /**
     * Handle login errors and check for verification requirement
     */
    const handleLoginError = (error: LoginError, data: LoginFormData) => {
        if (requiresEmailVerification(error)) {
            const errorMessage = extractVerificationErrorMessage(error);
            onVerificationRequired(data.email, data.password, errorMessage);
            return;
        }

        const errorMessage = extractErrorMessage(error);
        toast.error(errorMessage);
    };

    /**
     * Handle Google OAuth login
     */
    const handleGoogleLogin = () => {
        const baseURL = process.env.NEXT_PUBLIC_API_ENDPOINT || '';
        const googleAuthUrl = `${baseURL}/api/auth/google`;
        window.location.href = googleAuthUrl;
    };

    /**
     * Auto-login after email verification
     */
    const handleAutoLogin = async (email: string, password: string) => {
        try {
            const loginData = { email, password };
            await loginUser(loginData).unwrap();
            toast.success('Login successful!');
        } catch (loginError: any) {
            const errorMessage = extractErrorMessage(loginError as LoginError);
            toast.error(errorMessage);
        }
    };

    return {
        handleLogin,
        handleGoogleLogin,
        handleAutoLogin,
        isLoading,
        isRedirecting: false, 
        showLoading: isLoading 
    };
};

