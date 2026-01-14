'use client'

import React, { useState, useEffect } from 'react'
import { BookOpen, GraduationCap, Award, Users, Video, Target, FileText, MessageSquare, ClipboardCheck } from 'lucide-react'

export default function SignUpRightSide() {
    // Sliding animation state
    const [currentSlide, setCurrentSlide] = useState(0);

    // Learning features data
    const learningFeatures = [
        {
            icon: BookOpen,
            title: 'Interactive Courses',
            description: 'Engage with comprehensive courses designed by expert instructors',
            color: 'from-blue-500 to-indigo-600'
        },
        {
            icon: GraduationCap,
            title: 'Expert Instructors',
            description: 'Learn from industry professionals with years of experience',
            color: 'from-purple-500 to-pink-600'
        },
        {
            icon: ClipboardCheck,
            title: 'Online Quiz System',
            description: 'Take interactive quizzes and assessments to test your knowledge and track your performance',
            color: 'from-indigo-500 to-purple-600'
        },
        {
            icon: FileText,
            title: 'Assignment Submit System',
            description: 'Submit your assignments easily and get timely feedback from instructors',
            color: 'from-teal-500 to-cyan-600'
        },
        {
            icon: MessageSquare,
            title: 'Feedback System',
            description: 'Share your feedback and receive valuable insights to improve your learning experience',
            color: 'from-pink-500 to-rose-600'
        },
        {
            icon: Award,
            title: 'Certificates',
            description: 'Earn recognized certificates upon course completion',
            color: 'from-yellow-400 to-orange-500'
        },
        {
            icon: Video,
            title: 'Video Lessons',
            description: 'Access high-quality video content anytime, anywhere',
            color: 'from-green-500 to-emerald-600'
        },
        {
            icon: Users,
            title: 'Community Learning',
            description: 'Join a vibrant community of learners and grow together',
            color: 'from-cyan-500 to-blue-600'
        },
        {
            icon: Target,
            title: 'Track Progress',
            description: 'Monitor your learning journey with detailed progress tracking',
            color: 'from-red-500 to-rose-600'
        }
    ];

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentSlide((prev) => (prev + 1) % learningFeatures.length);
        }, 4000);

        return () => clearInterval(interval);
    }, [learningFeatures.length]);

    return (
        <div className="hidden lg:flex flex-1 h-screen items-center justify-center w-full py-2 relative z-10 overflow-hidden">
            <div className="relative w-full h-full flex items-center justify-center">
                {/* Main decorative content */}
                <div className="relative z-10 text-center px-12 w-full max-w-2xl">
                    <div className="mb-8">
                        <h1 className="2xl:text-4xl text-4xl font-bold text-gray-800 mb-4 leading-tight">
                            Join Us at
                            <span className="block blue_text mt-2">Learning Management System</span>
                        </h1>
                        <p className="text-xl text-gray-600 leading-relaxed mb-12">
                            Start your learning journey today. Create an account to access all our amazing features.
                        </p>
                    </div>

                    {/* Sliding Features Carousel */}
                    <div className="relative h-64 overflow-hidden rounded-2xl">
                        <div
                            className="flex transition-transform duration-700 ease-in-out"
                            style={{ transform: `translateX(-${currentSlide * 100}%)` }}
                        >
                            {learningFeatures.map((feature, index) => {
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
                        {learningFeatures.map((_, index) => (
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

