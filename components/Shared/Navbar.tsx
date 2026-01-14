'use client'
import React, { useState } from 'react';
import { HiMenuAlt3 } from "react-icons/hi";
import { IoNotificationsOutline } from "react-icons/io5";
import { usePathname, useSearchParams } from 'next/navigation';

import Language from './Laguage';
import ProfileNav from './ProfileNav';
import { useNotificationCount } from '@/hooks/useNotificationCount';
import { useAppSelector } from '@/rtk/hooks';
import { useGetDashboardDataQuery } from '@/rtk/api/users/dashboardDataApis';
import UserNotification from './UserNotification';
import AdminNotification from './AdminNotification';
import { getDynamicTitle } from './navbarUtils';

interface NavbarProps {
    onMobileMenuToggle: () => void;
    isMobileMenuOpen: boolean;
}

export default function Navbar({ onMobileMenuToggle }: NavbarProps) {
    const [isNotificationOpen, setIsNotificationOpen] = useState(false);
    const [isAdminNotificationOpen, setIsAdminNotificationOpen] = useState(false);
    const currentNotificationCount = useNotificationCount();
    const searchParams = useSearchParams();
    const pathname = usePathname();

    const { user: userData, isAuthenticated } = useAppSelector((state) => state.auth);
    const isStudent = userData?.type === 'student';

    // Fetch dashboard data only for students on user routes
    const shouldFetchDashboardData = isAuthenticated && pathname?.startsWith('/user') && isStudent;
    const { data: dashboardData } = useGetDashboardDataQuery({}, { skip: !shouldFetchDashboardData });

    // Get scripture quote (only for students on dashboard)
    const scriptureList = dashboardData?.data?.teacher_sections?.scripture as
        | { title?: string; description?: string }[]
        | undefined;
    const scripture = Array.isArray(scriptureList) && scriptureList.length > 0 ? scriptureList[0] : null;

    // Get dynamic title
    const dynamicTitle = getDynamicTitle(pathname, searchParams, userData?.name);

    const handleNotificationToggle = () => {
        if (userData?.role === 'admin') {
            setIsAdminNotificationOpen(!isAdminNotificationOpen);
            setIsNotificationOpen(false);
        } else {
            setIsNotificationOpen(!isNotificationOpen);
            setIsAdminNotificationOpen(false);
        }
    };





    return (
        <header className="bg-white z-10 ">
            <div className="flex items-center justify-between py-4 px-6">
                <div className="flex items-center gap-4">
                    <button
                        className="p-2 rounded-lg hover:bg-gray-100 md:hidden"
                        onClick={onMobileMenuToggle}
                    >
                        <HiMenuAlt3 className="w-6 h-6" />
                    </button>

                    <div className='flex flex-col'>
                        {isAuthenticated && userData ? (
                            <>
                                <h1 className="text-[18px] xl:text-[20px] font-semibold text-[#111827] hidden sm:block">
                                    {dynamicTitle}
                                </h1>
                                {pathname === '/user/dashboard' && userData?.role === 'user' && (
                                    <span className="text-[12px] xl:text-[14px] text-[#777980] mt-1 hidden lg:block">
                                        Let's boost your knowledge today and learn a new things
                                    </span>
                                )}
                            </>
                        ) : (
                            <h1 className="text-[24px] font-semibold text-[#111827]">&nbsp;</h1>
                        )}
                    </div>
                </div>

                {pathname === '/user/dashboard' && isAuthenticated && userData?.role !== 'admin' && scripture && (
                    <div className="hidden xl:flex items-center justify-center">
                        <div className="max-w-[460px] w-full bg-[#0f25981A] px-4 sm:px-6 py-3 sm:py-4 rounded-tl-[48px] rounded-br-[48px] rounded-tr-[10px] rounded-bl-[10px]">
                            <p className="text-[#0F172A] italic text-[13px] leading-relaxed text-center font-medium">
                                {scripture?.description}
                            </p>
                            <p className="text-center text-[#E2A93B] text-[12px] sm:text-[14px] font-semibold mt-1">
                                — {scripture?.title}
                            </p>
                        </div>
                    </div>
                )}

                <div className="flex items-center gap-6">
                    <Language onLanguageChange={() => {}} />

                    <div className="relative notification-dropdown">
                        <button
                            className="flex cursor-pointer items-center p-2 bg-[#F3F3F4] rounded-full hover:bg-gray-100 border border-gray-200"
                            onClick={handleNotificationToggle}
                        >
                            <IoNotificationsOutline className="text-xl text-[#070707]" />
                            {currentNotificationCount > 0 && (
                                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                                    {currentNotificationCount}
                                </span>
                            )}
                        </button>
                        <div className='absolute -right-18 sm:-right-0 md:-right-5 top-12'>
                            {userData?.role === 'user' && (
                                <UserNotification
                                    isOpen={isNotificationOpen}
                                    onClose={() => setIsNotificationOpen(false)}
                                    isDropdown={true}
                                />
                            )}
                            {userData?.role === 'admin' && (
                                <AdminNotification
                                    isOpen={isAdminNotificationOpen}
                                    onClose={() => setIsAdminNotificationOpen(false)}
                                    isDropdown={true}
                                />
                            )}
                        </div>
                    </div>

                    <ProfileNav />
                </div>
            </div>
        </header>
    );
}