'use client'

import React, { useState } from 'react'
import { useForm } from 'react-hook-form'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { FcGoogle } from 'react-icons/fc'
import { MdEmail } from 'react-icons/md'
import { FaLock, FaRegEye, FaRegEyeSlash } from 'react-icons/fa'
import { Loader2 } from 'lucide-react'
import Link from 'next/link'
import { type LoginFormData } from '@/hooks/auth/useLoginLogic'

interface LoginLeftSideProps {
    onSubmit: (data: LoginFormData) => void;
    isLoading: boolean;
    handleGoogleLogin: () => void;
    isRedirecting: boolean;
}

export default function LoginLeftSide({
    onSubmit,
    isLoading,
    handleGoogleLogin,
    isRedirecting
}: LoginLeftSideProps) {
    const [showPassword, setShowPassword] = useState(false);
    const { register, handleSubmit, formState: { errors } } = useForm<LoginFormData>();

    return (
        <div className={`flex-1 flex items-center justify-center py-12 w-full px-5 z-10 transition-opacity duration-300 ${isRedirecting ? 'opacity-0 pointer-events-none' : ''}`}>
            <div className="w-full lg:max-w-xl bg-white/80 backdrop-blur-xl border border-white/20 rounded-2xl p-8 lg:p-10">
                {/* Header */}
                <div className="flex flex-col items-center mb-8">
                    <div className="flex items-center gap-4">
                        <h2 className="text-2xl font-bold text-[#1D1F2C] font-sans blue_text uppercase tracking-wide">
                            Logo Here
                        </h2>
                    </div>
                    <p className="text-center text-lg mt-4 font-medium font-sans text-gray-600">
                        Let's sign in to your account
                    </p>
                </div>

                {/* Login Form */}
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                    {/* Google Login Button */}
                    <Button
                        type="button"
                        variant="outline"
                        className="w-full cursor-pointer border-gray-200 bg-white hover:bg-gray-50 py-6 flex items-center justify-center gap-3 text-lg  hover:shadow-md transition-all duration-300 rounded-xl"
                        onClick={handleGoogleLogin}
                    >
                        <FcGoogle className="text-2xl" />
                        <span className="text-base font-medium text-gray-700">Continue with Google</span>
                    </Button>

                    {/* Divider */}
                    <div className="flex items-center my-7">
                        <div className="flex-grow h-px bg-gradient-to-r from-transparent via-gray-300 to-transparent" />
                        <span className="mx-4 text-gray-500 text-sm font-medium">or sign in with email</span>
                        <div className="flex-grow h-px bg-gradient-to-r from-transparent via-gray-300 to-transparent" />
                    </div>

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

                    {/* Password Input */}
                    <div>
                        <div className="relative">
                            <span className="absolute inset-y-0 left-4 flex items-center text-gray-400 text-xl z-10 pointer-events-none">
                                <FaLock className="w-5 h-5" />
                            </span>
                            <Input
                                type={showPassword ? 'text' : 'password'}
                                placeholder="Password"
                                {...register('password', { required: 'Password is required' })}
                                className="pl-12 pr-12 py-6 text-base border-2 border-gray-200 focus:border-blue-500 rounded-xl transition-all duration-300 bg-white/50 backdrop-blur-sm relative z-0"
                            />
                            <button
                                type="button"
                                tabIndex={-1}
                                className="absolute cursor-pointer inset-y-0 right-4 flex items-center text-gray-400 text-xl hover:text-gray-600 focus:outline-none transition-colors z-10"
                                onClick={() => setShowPassword((prev) => !prev)}
                            >
                                {showPassword ? <FaRegEyeSlash className="w-5 h-5" /> : <FaRegEye className="w-5 h-5" />}
                            </button>
                        </div>
                        <div className="min-h-[20px]">
                            {errors.password && (
                                <p className="text-xs text-red-500 mt-1">{errors.password.message}</p>
                            )}
                        </div>
                    </div>

                    {/* Forgot Password Link */}
                    <div className="flex justify-end">
                        <Link 
                            href="/forgot-password" 
                            className="text-sm blue_text hover:underline font-medium transition-colors"
                        >
                            Forgot password?
                        </Link>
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
                                <span>Signing in...</span>
                            </div>
                        ) : (
                            'Sign in'
                        )}
                    </Button>
                </form>

                {/* Sign Up Link */}
                <div className="flex justify-center items-center mt-6">
                    <p className="text-sm text-gray-600">
                        Don't have an account?
                        <Link 
                            href="/sign-up" 
                            className="blue_text hover:underline font-medium ml-1 transition-colors"
                        >
                            Sign Up
                        </Link>
                    </p>
                </div>

                {/* Demo Credentials */}
                <div className="mt-6 p-4 bg-gradient-to-br from-gray-50 to-blue-50/30 rounded-xl border border-gray-100">
                    <p className="text-sm text-gray-700 font-semibold mb-2">Demo Credentials:</p>
                    <div className="text-xs text-gray-600 space-y-1">
                        <p>
                            <strong className="text-gray-800">Student:</strong> student@gmail.com / 123456
                        </p>
                        <p>
                            <strong className="text-gray-800">Admin:</strong> admin@admin.com / 123456
                        </p>
                    </div>
                </div>
            </div>
        </div>
    )
}

