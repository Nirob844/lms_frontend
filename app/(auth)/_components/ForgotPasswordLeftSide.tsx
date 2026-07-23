'use client'

import React from 'react'
import { useForm } from 'react-hook-form'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { MdEmail } from 'react-icons/md'
import { Loader2 } from 'lucide-react'
import Link from 'next/link'
import { type ForgotPasswordFormData } from '@/hooks/auth/useForgotPasswordLogic'
import OtpVerifyPage from './OtpVerify'
import Logo from '@/components/Icons/Logo'

interface ForgotPasswordLeftSideProps {
    onSubmit: (data: ForgotPasswordFormData) => Promise<{ success: boolean; error?: string }>;
    isLoading: boolean;
    step: 'email' | 'otp';
    email: string;
    onBackToEmail: () => void;
}

export default function ForgotPasswordLeftSide({
    onSubmit,
    isLoading,
    step,
    email,
    onBackToEmail
}: ForgotPasswordLeftSideProps) {
    const { register, handleSubmit, formState: { errors } } = useForm<ForgotPasswordFormData>();

    return (
        <div className="flex-1 flex items-center justify-center py-12 w-full px-5 z-10">
            <div className="w-full lg:max-w-xl bg-white/80 backdrop-blur-xl border border-white/20 rounded-2xl p-8 lg:p-10">
                {/* Header */}
                <div className="flex flex-col items-center mb-8">
                    <div className="flex items-center gap-4">
                        <Logo />
                        <h2 className="text-xl font-bold text-[#1D1F2C] font-sans">
                            The White <br /> Eagles Academy
                        </h2>
                    </div>
                    {step === 'email' ? (
                        <>
                            <p className="text-center text-lg mt-4 font-medium font-sans text-gray-600">
                                Forgot your password?
                            </p>
                            <p className="text-center text-sm text-gray-500 mt-2 max-w-md">
                                Don't worry! Enter your email address and we'll send you a code to reset your password.
                            </p>
                        </>
                    ) : (
                        <>
                            <p className="text-center text-lg mt-4 font-medium font-sans text-gray-600">
                                Check your email
                            </p>
                            <p className="text-center text-sm text-gray-500 mt-2 max-w-md">
                                Enter the 6-digit code sent to your email address to reset your password.
                            </p>
                        </>
                    )}
                </div>

                {/* Form Content */}
                {step === 'email' ? (
                    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                        {/* Email Input */}
                        <div>
                            <div className="relative">
                                <span className="absolute inset-y-0 left-4 flex items-center text-gray-400 text-xl z-10 pointer-events-none">
                                    <MdEmail className="w-5 h-5" />
                                </span>
                                <Input
                                    type="email"
                                    placeholder="Email"
                                    {...register('email', {
                                        required: 'Email is required',
                                        pattern: {
                                            value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                                            message: 'Invalid email address'
                                        }
                                    })}
                                    className="pl-12 pr-4 py-6 text-base border-2 border-gray-200 focus:border-blue-500 rounded-xl transition-all duration-300 bg-white/50 backdrop-blur-sm relative z-0"
                                />
                            </div>
                            <div className="min-h-[20px]">
                                {errors.email && (
                                    <p className="text-xs text-red-500 mt-1">{errors.email.message}</p>
                                )}
                            </div>
                        </div>

                        {/* Submit Button */}
                        <Button
                            disabled={isLoading}
                            type="submit"
                            className="w-full py-6 cursor-pointer transition-all duration-300 blue_bg hover:blue_bg_hover text-white font-semibold rounded-xl mt-2 text-lg disabled:opacity-70 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
                        >
                            {isLoading ? (
                                <div className="flex items-center gap-2">
                                    <Loader2 className="animate-spin w-5 h-5" />
                                    <span>Sending code...</span>
                                </div>
                            ) : (
                                'Send Reset Code'
                            )}
                        </Button>
                    </form>
                ) : (
                    <OtpVerifyPage
                        email={email}
                        onBack={onBackToEmail}
                    />
                )}

                {/* Back to Login Link */}
                <div className="flex justify-center items-center mt-6">
                    <p className="text-sm text-gray-600">
                        Remember your password?
                        <Link
                            href="/login"
                            className="blue_text hover:underline font-medium ml-1 transition-colors"
                        >
                            Sign in
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    )
}

