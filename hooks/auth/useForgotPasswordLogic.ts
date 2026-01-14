import toast from 'react-hot-toast'
import { useForgotPasswordMutation } from '@/rtk/api/authApi'

// Types
export interface ForgotPasswordFormData {
    email: string;
}

/**
 * Custom hook for handling forgot password logic
 * Handles email submission and OTP sending
 */
export const useForgotPasswordLogic = (
    onOtpSent: (email: string) => void
) => {
    const [forgotPassword, { isLoading }] = useForgotPasswordMutation();

    /**
     * Handle forgot password email submission
     */
    const handleForgotPassword = async (data: ForgotPasswordFormData) => {
        try {
            const response = await forgotPassword({ email: data.email }).unwrap();

            // Check if the response indicates success
            if (response.success === false) {
                const errorMessage = response.message || 'Failed to send OTP. Please try again.';
                toast.error(errorMessage);
                return { success: false, error: errorMessage };
            }

            toast.success(response.message || 'OTP sent to your email');
            onOtpSent(data.email);
            return { success: true };
        } catch (error: any) {
            const errorMessage = error?.data?.message || error?.message || 'Failed to send OTP. Please try again.';
            toast.error(errorMessage);
            return { success: false, error: errorMessage };
        }
    };

    return {
        handleForgotPassword,
        isLoading
    };
};

