'use client'

import React, { useState, useEffect } from 'react'
import { Shield, Lock, KeyRound, Mail, CheckCircle, AlertCircle } from 'lucide-react'

export default function ForgotPasswordRightSide() {
    // Sliding animation state
    const [currentSlide, setCurrentSlide] = useState(0);

    // Forgot password features data
    const forgotPasswordFeatures = [
        {
            icon: Mail,
            title: 'Secure Email Verification',
            description: 'We send a secure 6-digit code to your registered email address for verification',
            color: 'from-blue-500 to-indigo-600'
        },
        {
            icon: Shield,
            title: 'Account Security',
            description: 'Your account security is our priority. Reset your password safely and securely',
            color: 'from-purple-500 to-pink-600'
        },
        {
            icon: KeyRound,
            title: 'Quick Password Reset',
            description: 'Reset your password in just a few simple steps and get back to learning',
            color: 'from-indigo-500 to-purple-600'
        },
        {
            icon: Lock,
            title: 'Strong Password Protection',
            description: 'Set a strong new password to keep your account safe and secure',
            color: 'from-teal-500 to-cyan-600'
        },
        {
            icon: CheckCircle,
            title: 'Easy Recovery Process',
            description: 'Follow our simple recovery process to regain access to your account',
            color: 'from-green-500 to-emerald-600'
        },
        {
            icon: AlertCircle,
            title: '24/7 Support',
            description: 'Need help? Our support team is always ready to assist you with password recovery',
            color: 'from-yellow-400 to-orange-500'
        }
    ];

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentSlide((prev) => (prev + 1) % forgotPasswordFeatures.length);
        }, 4000);

        return () => clearInterval(interval);
    }, [forgotPasswordFeatures.length]);

    return (
        <div className="hidden lg:flex flex-1 h-screen items-center justify-center w-full py-2 relative z-10 overflow-hidden">
            <div className="relative w-full h-full flex items-center justify-center">
                {/* Main decorative content */}
                <div className="relative z-10 text-center px-12 w-full max-w-2xl">
                    <div className="mb-8">
                        <h1 className="2xl:text-4xl text-4xl font-bold text-gray-800 mb-4 leading-tight">
                            Forgot Your Password?
                            <span className="block blue_text mt-2">We've Got You Covered</span>
                        </h1>
                        <p className="text-xl text-gray-600 leading-relaxed mb-12">
                            Don't worry! Follow these simple steps to reset your password and get back to your learning journey.
                        </p>
                    </div>

                    {/* Sliding Features Carousel */}
                    <div className="relative h-64 overflow-hidden rounded-2xl">
                        <div
                            className="flex transition-transform duration-700 ease-in-out"
                            style={{ transform: `translateX(-${currentSlide * 100}%)` }}
                        >
                            {forgotPasswordFeatures.map((feature, index) => {
                                const IconComponent = feature.icon;
                                return (
                                    <div
                                        key={index}
                                        className="min-w-full flex flex-col items-center justify-center px-8"
                                    >
                                        <div className={`w-24 h-24 rounded-2xl bg-gradient-to-br ${feature.color} shadow-2xl flex items-center justify-center mb-6 transform transition-all duration-500 hover:scale-110`}>
                                            <IconComponent className="w-12 h-12 text-white" />
                                        </div>
                                        <h3 className="text-2xl font-bold text-gray-800 mb-3">
                                            {feature.title}
                                        </h3>
                                        <p className="text-lg text-gray-600 max-w-md leading-relaxed">
                                            {feature.description}
                                        </p>
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                    {/* Slide Indicators */}
                    <div className="flex justify-center gap-2 mt-8">
                        {forgotPasswordFeatures.map((_, index) => (
                            <button
                                key={index}
                                onClick={() => setCurrentSlide(index)}
                                className={`h-2 rounded-full transition-all duration-300 ${index === currentSlide
                                    ? 'w-8 bg-blue-600'
                                    : 'w-2 bg-gray-300 hover:bg-gray-400'
                                    }`}
                                aria-label={`Go to slide ${index + 1}`}
                            />
                        ))}
                    </div>
                </div>

                {/* Floating orbs */}
                <div className="absolute top-20 right-20 w-32 h-32 bg-blue-400 rounded-full opacity-20 blur-2xl animate-pulse"></div>
                <div className="absolute bottom-20 left-20 w-40 h-40 bg-purple-400 rounded-full opacity-20 blur-2xl animate-pulse animation-delay-2000"></div>
                <div className="absolute top-1/2 right-10 w-24 h-24 bg-yellow-400 rounded-full opacity-20 blur-2xl animate-pulse animation-delay-4000"></div>
            </div>
        </div>
    )
}

