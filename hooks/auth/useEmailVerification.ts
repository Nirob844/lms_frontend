import { useState, useCallback, useRef } from 'react'
import toast from 'react-hot-toast'
import {
    useVerifyEmailMutation,
    useResendEmailVerificationMutation
} from '@/rtk/api/authApi'

/**
 * Custom hook for handling email verification
 * Manages modal state, verification, and resend functionality
 */
export const useEmailVerification = () => {
    const [showVerificationModal, setShowVerificationModal] = useState(false);
    const [verificationEmail, setVerificationEmail] = useState('');
    const [storedPassword, setStoredPassword] = useState('');
    const autoLoginRef = useRef<((email: string, password: string) => Promise<void>) | null>(null);

    const [verifyEmail, { isLoading: isVerifying }] = useVerifyEmailMutation();
    const [resendEmailVerification, { isLoading: isResending }] = useResendEmailVerificationMutation();

    const openVerificationModal = (email: string, password?: string, message?: string) => {
        if (message) {
            toast.error(message);
        }
        setVerificationEmail(email);
        if (password) {
            setStoredPassword(password);
        }
        setShowVerificationModal(true);
    };

    /**
     * Close verification modal
     */
    const closeVerificationModal = () => {
        setShowVerificationModal(false);
    };

    /**
     * Set auto-login callback
     */
    const setAutoLoginCallback = useCallback((callback: (email: string, password: string) => Promise<void>) => {
        autoLoginRef.current = callback;
    }, []);

    /**
     * Handle email verification with token
     */
    const handleVerifyEmail = useCallback(async (token: string) => {
        try {
            const response = await verifyEmail({
                email: verificationEmail,
                token: token
            }).unwrap();

            if (response.success) {
                toast.success(response.message || 'Email verified successfully!');
                setShowVerificationModal(false);
                if (autoLoginRef.current && verificationEmail && storedPassword) {
                    await autoLoginRef.current(verificationEmail, storedPassword);
                }
            } else {
                throw new Error(response.message || 'Verification failed. Please try again.');
            }
        } catch (error) {
            throw error;
        }
    }, [verificationEmail, storedPassword, verifyEmail]);

    const handleResendVerification = async () => {
        if (!verificationEmail) {
            toast.error('Email address is required');
            return;
        }

        try {
            const response = await resendEmailVerification({
                email: verificationEmail
            }).unwrap();

            if (response.success) {
                toast.success(response.message || 'Verification code resent successfully!');
            } else {
                throw new Error(response.message || 'Failed to resend verification code');
            }
        } catch (error) {
            throw error;
        }
    };

    return {
        // State
        showVerificationModal,
        verificationEmail,
        isVerifying,
        isResending,

        // Actions
        openVerificationModal,
        closeVerificationModal,
        handleVerifyEmail,
        handleResendVerification,
        setAutoLoginCallback
    };
};

