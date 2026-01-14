'use client'
import React, { useMemo, useCallback } from 'react'
import CourseAnnouncement from './CourseAnnouncement';
import WatchWelcomeVideo from './WatchWelcomeVideo';
import StudentFeedback from './StudentFeedback/StudentFeedback';
import TeacherVideo from './TeacherVideo/TeacherVideo';
import CurrentCourseCard from './MyCoursesSection/CurrentCourseCard';
import CompleteCourse from './MyCoursesSection/CompeleteCourse';
import { useGetDashboardDataQuery } from '@/rtk/api/users/dashboardDataApis';
import AcademyMaterials from './MyCoursesSection/AcademyMaterials';

import { Button } from '@/components/ui/button';
import { useRouter } from 'next/navigation';
import StudentDashboardShimmer from './MyCoursesSection/StudentDashboardShimmer';
import { useAppSelector } from '@/rtk/hooks';
import CalanderPage from '@/components/Resuable/CalanderPage';

const transformScheduleEvents = (events?: ScheduleEvent[]): ScheduleItem[] => {
    if (!Array.isArray(events)) return [];

    return events.map((event, index) => {
        const startDate = new Date(event.start_at);
        const endDate = new Date(event.end_at);

        const date = startDate.toISOString().split('T')[0];

        const formatTime = (dateObj: Date) =>
            dateObj.toLocaleTimeString('en-US', {
                hour: '2-digit',
                minute: '2-digit',
                hour12: true
            });

        const subject =
            (event.type === 'ASSIGNMENT' && event.assignment?.title) ||
            (event.type === 'QUIZ' && event.quiz?.title) ||
            event.course?.title ||
            event.type;

        return {
            id: index + 1,
            task: event.title,
            subject,
            date,
            time: `${formatTime(startDate)} - ${formatTime(endDate)}`,
            link: event.description || undefined,
            link_label: event.type
        };
    });
};

const StudentEmptyState = ({ onBrowseCourses }: { onBrowseCourses: () => void }) => (
    <div className='mt-10 flex flex-col items-center justify-center gap-4 border rounded-md p-6 bg-blue-50'>
        <h2 className='text-xl font-semibold text-[#1D1F2C] text-center'>
            You're not enrolled in any course yet
        </h2>
        <p className='text-sm text-gray-600 text-center'>
            Purchase or enroll in a course to get started.
        </p>
        <Button
            onClick={onBrowseCourses}
            className='bg-[#0F2598] text-white hover:bg-[#0d1f7a] cursor-pointer'
        >
            Browse Courses
        </Button>
    </div>
);

interface ScheduleItem {
    id: number;
    task: string;
    subject: string;
    date: string;
    time: string;
    link?: string;
    link_label?: string;
}

interface ScheduleEvent {
    id: string;
    title: string;
    description?: string;
    start_at: string;
    end_at: string;
    type: string;
    assignment?: {
        id: string;
        title: string;
    };
    quiz?: {
        id: string;
        title: string;
    };
    course?: {
        id: string;
        title: string;
    };
    series?: {
        id: string;
        title: string;
    };
}


export default function StudentDashboard() {
    const router = useRouter();
    const { user: userData } = useAppSelector((state) => state.auth);
    const isStudent = userData?.type === 'student';

    const { data: dashboardData, isLoading, error } = useGetDashboardDataQuery({}, {
        skip: !isStudent,
    });

    const teacherSections = dashboardData?.data?.teacher_sections ?? {};
    const currentSeries = dashboardData?.data?.enrolled_series?.[0];
    const scheduleEvents = dashboardData?.data?.schedule_events;
    const encouragementList = teacherSections?.encouragement || [];
    const announcements = teacherSections?.announcement || [];

    const scheduleData = useMemo(
        () => transformScheduleEvents(scheduleEvents),
        [scheduleEvents]
    );

    const handleViewAllCourses = useCallback(() => {
        router.push('/user/my-courses');
    }, [router]);

    const handleBrowseCourses = useCallback(() => {
        router.push('/user/discover');
    }, [router]);

    if (!isStudent) {
        return (
            <>
                <WatchWelcomeVideo />
                <StudentEmptyState onBrowseCourses={handleBrowseCourses} />
            </>
        );
    }

    if (isLoading) {
        return (
            <>
                <WatchWelcomeVideo />
                <StudentDashboardShimmer />
            </>
        );
    }

    if (error) {
        return (
            <>
                <WatchWelcomeVideo />
                <div className="mt-10 rounded-md border border-red-200 bg-red-50 p-6 text-center text-red-700">
                    Unable to load dashboard data. Please try again later.
                </div>
            </>
        );
    }

    return (
        <>
            <WatchWelcomeVideo />
            <CourseAnnouncement announcements={announcements} />

            <div className='flex flex-col lg:flex-row gap-10 mt-10'>
                <div className='w-full lg:w-7/12 flex flex-col gap-5'>
                    <div className='flex flex-col gap-4 '>
                        <div className='flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4'>
                            <h1 className='text-2xl font-semibold text-[#1D1F2C]'>My Courses</h1>
                            <Button
                                onClick={handleViewAllCourses}
                                variant="outline"
                                size="sm"
                                className="flex items-center gap-2 bg-blue-50 border-blue-200 text-[#0F2598] hover:bg-[#ECEFF3] cursor-pointer text-xs sm:text-sm px-3 py-2 w-full sm:w-auto justify-center"
                            >
                                <span>View All Courses</span>
                            </Button>
                        </div>
                        <CurrentCourseCard series={currentSeries} />
                    </div>

                    <div>
                        <CompleteCourse enrolledSeries={currentSeries} />
                        {/* <AcademyMaterials /> */}
                    </div>
                </div>

                <div className='w-full lg:w-5/12 mt-2'>
                    <CalanderPage scheduleData={scheduleData} isLoading={isLoading} />
                    <StudentFeedback />
                    <TeacherVideo encouragement={encouragementList} />
                </div>
            </div>
        </>
    );
}
