import { useRouter } from 'next/navigation'
import toast from 'react-hot-toast'
import { useRegisterMutation } from '@/rtk/api/authApi'

// Types
export interface RegisterFormData {
    name: string;
    email: string;
    password: string;
    confirmPassword: string;
}

/**
 * Custom hook for handling registration logic
 * Handles form submission, error handling, and Google login
 */
export const useRegisterLogic = (
    onVerificationRequired: (email: string) => void
) => {
    const router = useRouter();
    const [registerUser, { isLoading }] = useRegisterMutation();

    /**
     * Handle registration form submission
     */
    const handleRegister = async (data: RegisterFormData, resetForm?: () => void) => {
        try {
            const response = await registerUser(data).unwrap();

            // Check if the response indicates an error
            if (!response.success) {
                const errorMessage = response.message || 'Registration failed. Please try again.';
                toast.error(errorMessage);
                return;
            }

            // Check if response has the expected success structure
            if (response && response.success) {
                toast.success(response.message || 'Registration successful! Please check your email for verification.');
                // Clear form fields on success
                if (resetForm) {
                    resetForm();
                }
                // Open verification modal
                onVerificationRequired(data.email);
            } else {
                toast.error('Registration failed. Please try again.');
            }
        } catch (err: any) {
            let errorMessage = 'Registration failed. Please try again.';

            // Handle different error response structures
            if (err.data?.message) {
                errorMessage = err.data.message;
            } else if (err.data?.message?.message) {
                if (Array.isArray(err.data.message.message)) {
                    errorMessage = err.data.message.message.join(', ');
                } else {
                    errorMessage = err.data.message.message;
                }
            } else if (err.message) {
                errorMessage = err.message;
            }

            toast.error(errorMessage);
        }
    };

    /**
     * Handle Google OAuth registration
     */
    const handleGoogleLogin = () => {
        const baseURL = process.env.NEXT_PUBLIC_API_ENDPOINT || '';
        const googleAuthUrl = `${baseURL}/api/auth/google`;
        window.location.href = googleAuthUrl;
    };

    /**
     * Handle redirect to login after verification
     */
    const handleRedirectToLogin = () => {
        router.push('/login');
    };

    return {
        handleRegister,
        handleGoogleLogin,
        handleRedirectToLogin,
        isLoading
    };
};

