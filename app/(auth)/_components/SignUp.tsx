'use client'

import React from 'react'
import toast from 'react-hot-toast'
import { useRouter } from 'next/navigation'

// Hooks
import { useRegisterLogic } from '@/hooks/auth/useRegisterLogic'
import { useEmailVerification } from '@/hooks/auth/useEmailVerification'

// Components
import EmailVerificationModal from './EmailVerificationModal'
import SignUpLeftSide from './SignUpLeftSide'
import SignUpRightSide from './SignUpRightSide'

export default function SignUp() {
    const router = useRouter();
    const emailVerification = useEmailVerification();
    const registerLogic = useRegisterLogic(
        (email) => emailVerification.openVerificationModal(email, undefined, undefined)
    );

    // Handle verification success - redirect to login
    const handleVerifyEmail = async (token: string) => {
        try {
            await emailVerification.handleVerifyEmail(token);
            toast.success('Email verified successfully!');
            emailVerification.closeVerificationModal();
            setTimeout(() => {
                router.push('/login');
            }, 1000);
        } catch (error) {
           
        }
    };

    return (
        <div className="min-h-screen relative overflow-hidden">
            {/* Background Gradient */}
            <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(15,37,152,0.1),transparent_50%)]" />
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(241,194,125,0.15),transparent_50%)]" />
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(99,102,241,0.08),transparent_50%)]" />
            </div>

            {/* Decorative Shapes */}
            <div className="absolute top-0 left-0 w-96 h-96 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob" />
            <div className="absolute top-0 right-0 w-96 h-96 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000" />
            <div className="absolute -bottom-8 left-20 w-96 h-96 bg-yellow-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000" />

            {/* Main Content */}
            <div className="flex flex-col lg:flex-row items-center justify-center max-w-7xl mx-auto">
                <SignUpLeftSide
                    onSubmit={registerLogic.handleRegister}
                    isLoading={registerLogic.isLoading}
                    handleGoogleLogin={registerLogic.handleGoogleLogin}
                />
                <SignUpRightSide />
            </div>

            {/* Email Verification Modal */}
            <EmailVerificationModal
                open={emailVerification.showVerificationModal}
                email={emailVerification.verificationEmail}
                onClose={emailVerification.closeVerificationModal}
                onVerify={handleVerifyEmail}
                onResend={emailVerification.handleResendVerification}
                isVerifying={emailVerification.isVerifying}
                isResending={emailVerification.isResending}
                autoResendOnOpen={true}
            />
        </div>
    )
}
