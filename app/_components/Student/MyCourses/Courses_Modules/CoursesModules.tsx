"use client"
import React, { useState, useCallback, useEffect, useMemo } from "react";
import Modules_Sidebar from "./Modules_Sidebar";
import CustomVideoPlayer from "@/components/Resuable/VideoPlayer/CustomVideoPlayer";
import { useLazyGetSingleLessonQuery, useLazyGetSingleEnrolledSeriesQuery, usePostLessonIdTokenMutation } from "@/rtk/api/users/myCoursesApis";
import { setCookie } from "@/lib/tokenUtils";
import axiosClient from "@/lib/axisoClients";

interface CoursesModulesProps {
  seriesId: string;
  initialLessonId?: string;
}

export default function CoursesModules({ seriesId, initialLessonId }: CoursesModulesProps) {
  const [isTheaterMode, setIsTheaterMode] = useState(false);
  const [selectedItemId, setSelectedItemId] = useState<string | null>(null);
  const [isDrmTokenReady, setIsDrmTokenReady] = useState(false);
  const [currentVideo, setCurrentVideo] = useState({
    video_id: "placeholder",
    video_title: "",
    video_url: "",
    video_duration: "",
    module: "",
    video_type: "lesson" as 'lesson'
  });
  const [videoKey, setVideoKey] = useState(0);
  const drmRefreshTimerRef = React.useRef<number | null>(null);

  const [fetchLesson, { data: lessonResponse }] = useLazyGetSingleLessonQuery();
  const [fetchSeries, { data: seriesResponse }] = useLazyGetSingleEnrolledSeriesQuery();
  const [postLessonIdToken] = usePostLessonIdTokenMutation();

  const handleLessonSelect = useCallback((lessonId: string) => {
    // Prevent double click - if same lesson already selected, ignore
    if (selectedItemId === lessonId) {
      return;
    }

    // Always fetch fresh data, even if clicking the same lesson
    setCurrentVideo({
      video_id: "loading",
      video_title: "Loading...",
      video_url: "",
      video_duration: "",
      module: "",
      video_type: "lesson"
    });
    setVideoKey(prev => prev + 1);
    setIsDrmTokenReady(false);

    setSelectedItemId(lessonId);
    
    // Update URL with selected video ID
    if (typeof window !== 'undefined') {
      const url = new URL(window.location.href);
      url.searchParams.set('watch', lessonId);
      window.history.pushState({}, '', url.toString());
    }
    
    // Fetch metadata for header display
    fetchLesson(lessonId);
  }, [fetchLesson, selectedItemId]);

  // Fetch DRM token whenever the selected lesson ID changes (click or initial load)
  useEffect(() => {
    if (!selectedItemId) {
      setIsDrmTokenReady(false);
      return;
    }

    setIsDrmTokenReady(false);

    let active = true;
    (async () => {
      try {
        const tokenResp: any = await postLessonIdToken({ lesson_id: selectedItemId }).unwrap();
        if (!active) return;
        const token: string | undefined = tokenResp?.data?.token;
        const expiresIn: number | undefined = tokenResp?.data?.expiresIn;
        if (token) {
          // store DRM token in cookie and localStorage for Shaka request headers
          const maxAge = typeof expiresIn === 'number' ? Math.max(1, expiresIn - 5) : 55;
          setCookie('drm_token', token, { maxAgeSeconds: maxAge });
          setIsDrmTokenReady(true);
        } else {
          setIsDrmTokenReady(true);
        }
      } catch (error) {
        console.error('Error fetching DRM token:', error);
        if (active) {
          setIsDrmTokenReady(true); // set ready anyway so player can attempt loading and trigger its error UI
        }
      }
    })();

    return () => {
      active = false;
    };
  }, [selectedItemId, postLessonIdToken]);


  useEffect(() => {
    if (!lessonResponse?.data || !selectedItemId || !isDrmTokenReady) return;
    const lesson = lessonResponse.data as any;
    
    // Get series title from the series data if available
    const seriesTitle = seriesResponse?.data?.title || lesson.series?.title || "";
    const courseTitle = lesson.course?.title || "";
    const moduleText = seriesTitle ? `${seriesTitle} - ${courseTitle}` : courseTitle;

    const newVideoData = {
      video_id: lesson.id,
      video_title: lesson.title,
      // Always use DRM playlist URL for playback
      video_url: encodeURI(`${(axiosClient.defaults.baseURL || '').replace(/\/$/, '')}/api/student/series/lessons/${lesson.id}/drm/playlist`),
      video_duration: lesson.video_length || "",
      module: moduleText,
      video_type: "lesson" as 'lesson',
      last_position: lesson.progress?.last_position || 0,
      is_completed: lesson.progress?.is_completed || false,
    };

    // Only update if URL actually changed
    setCurrentVideo((prev) => {
      if (prev.video_url !== newVideoData.video_url) {
        setVideoKey(Date.now());
        return newVideoData;
      }
      return prev;
    });
  }, [lessonResponse?.data, selectedItemId, seriesResponse?.data, isDrmTokenReady]);

  // Handle initial lesson selection from URL
  useEffect(() => {
    if (initialLessonId && !selectedItemId) {
      // Set loading state
      setCurrentVideo({
        video_id: "loading",
        video_title: "Loading...",
        video_url: "",
        video_duration: "",
        module: "",
        video_type: "lesson"
      });
      setVideoKey(prev => prev + 1);
      setSelectedItemId(initialLessonId);

      // Fetch the lesson data
      fetchLesson(initialLessonId);
    }
  }, [initialLessonId, selectedItemId, fetchLesson]);

  // Fetch series data for navigation
  useEffect(() => {
    if (seriesId) {
      fetchSeries(seriesId);
    }
    return () => {
      if (drmRefreshTimerRef.current) {
        window.clearInterval(drmRefreshTimerRef.current);
        drmRefreshTimerRef.current = null;
      }
    };
  }, [seriesId, fetchSeries]);

  const toggleTheaterMode = useCallback(() => {
    setIsTheaterMode(prev => !prev);
  }, []);

  // Get all lessons for navigation
  const getAllLessons = useCallback(() => {
    if (!seriesResponse?.data?.courses) return [];

    const allLessons: any[] = [];
    seriesResponse.data.courses.forEach((course: any) => {
      // Add lesson files only
      course.lesson_files.forEach((lesson: any) => {
        allLessons.push({
          id: lesson.id,
          title: lesson.title,
          url: lesson.url,
          duration: lesson.video_length,
          is_unlocked: lesson.is_unlocked,
          kind: 'lesson',
          courseId: course.id
        });
      });
    });

    return allLessons;
  }, [seriesResponse?.data]);

  const handlePreviousTrack = useCallback(() => {
    const allLessons = getAllLessons();
    const currentIndex = allLessons.findIndex(lesson => lesson.id === selectedItemId);

    if (currentIndex > 0) {
      const previousLesson = allLessons[currentIndex - 1];
      if (previousLesson.is_unlocked) {
        handleLessonSelect(previousLesson.id);
      }
    }
  }, [selectedItemId, getAllLessons, handleLessonSelect]);

  const handleNextTrack = useCallback(() => {
    const allLessons = getAllLessons();
    const currentIndex = allLessons.findIndex(lesson => lesson.id === selectedItemId);

    if (currentIndex < allLessons.length - 1) {
      const nextLesson = allLessons[currentIndex + 1];
      if (nextLesson.is_unlocked) {
        handleLessonSelect(nextLesson.id);
      }
    }
  }, [selectedItemId, getAllLessons, handleLessonSelect]);

  // Auto-play next video when current video ends - DISABLED
  const handleVideoEnd = useCallback(() => {
    // Don't automatically play next video when current video ends
    // User will need to manually select next video
    // handleNextTrack();
  }, []);

  // Check if previous/next buttons should be disabled
  const isPreviousDisabled = useMemo(() => {
    const allLessons = getAllLessons();
    const currentIndex = allLessons.findIndex(lesson => lesson.id === selectedItemId);
    if (currentIndex <= 0) return true;
    
    // Check if previous video is unlocked
    const previousLesson = allLessons[currentIndex - 1];
    return !previousLesson?.is_unlocked;
  }, [selectedItemId, getAllLessons]);

  const isNextDisabled = useMemo(() => {
    const allLessons = getAllLessons();
    const currentIndex = allLessons.findIndex(lesson => lesson.id === selectedItemId);
    if (currentIndex >= allLessons.length - 1) return true;
    
    // Check if next video is unlocked
    const nextLesson = allLessons[currentIndex + 1];
    return !nextLesson?.is_unlocked;
  }, [selectedItemId, getAllLessons]);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isTheaterMode) {
        setIsTheaterMode(false);
      }
    };

    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [isTheaterMode]);

  return (
    <div className={`flex max-w-[1400px] mx-auto gap-6 transition-all duration-500 ease-in-out ${isTheaterMode ? 'flex-col max-w-full px-0' : 'flex-col xl:flex-row '}`}>
      <div className={`bg-white h-fit rounded-2xl shadow transition-all duration-500 ease-in-out ${isTheaterMode ? 'w-full p-0' : 'flex-1 w-full min-w-0 p-2 lg:p-6'}`}>
        <CustomVideoPlayer
          videoData={currentVideo}
          className={isTheaterMode ? "" : "mb-4"}
          key={`${currentVideo.video_id}-${videoKey}-${selectedItemId}`}
          isTheaterMode={isTheaterMode}
          onTheaterModeToggle={toggleTheaterMode}
          autoPlay={false}
          onVideoEnd={handleVideoEnd}
          onPreviousVideo={handlePreviousTrack}
          onNextVideo={handleNextTrack}
          hasPreviousVideo={!isPreviousDisabled}
          hasNextVideo={!isNextDisabled}
          allowSeeking={true}  // Set to false to disable seeking
        // Optional features - all enabled by default, uncomment to disable
        // showVolumeControl={false}   // Hide volume control
        // showPlaybackSpeed={false}   // Hide playback speed
        // showSkipControls={false}    // Hide skip buttons
        showFullscreen={true}      // Hide fullscreen button
        // showProgressBar={false}    // Hide progress bar

        // showSettings={true}                    
        // showTheaterMode={true}                
        // showPictureInPicture={true}            

        />
      </div>


      <Modules_Sidebar
        isTheaterMode={isTheaterMode}
        seriesId={seriesId}
        onLessonSelect={handleLessonSelect}
        selectedLessonId={selectedItemId}
      />
    </div>
  );
}