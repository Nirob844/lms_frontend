import { useState, useRef, useEffect, useCallback } from 'react';
import { useAppSelector, useAppDispatch } from '@/rtk/hooks';
import { useGenerateGiftCardMutation } from '@/rtk/api/admin/giftCardGenerateApis';
import {
    setSelectedStudent,
    setSenderName,
    setCardTitle,
    setMessage,
    setGiftCardLoading,
    setGiftCardError,
    setGiftCardSuccess,
    resetForm,
} from '@/rtk/slices/admin/giftCardGenerateSlice';
import toast from 'react-hot-toast';

export interface Student {
    id: string;
    name: string;
    email: string;
}

const DEFAULT_STYLE = 2;
const DEFAULT_BG_SCALE = 1;
const DEFAULT_TEXT_SCALE = 1;
const DEFAULT_BG_POS = 50;

/**
 * Custom hook for card generator logic
 */
export const useCardGenerator = (
    getExportDataUrl: () => Promise<string>,
    resetStyle?: () => void
) => {
    const dispatch = useAppDispatch();
    const [generateGiftCard, { isLoading }] = useGenerateGiftCardMutation();

    const {
        selectedStudent,
        studentEmail,
        recipientName,
        senderName,
        cardTitle,
        message,
    } = useAppSelector((state) => state.giftCardGenerate);

    const handleStudentSelect = useCallback((student: Student) => {
        dispatch(setSelectedStudent(student));
    }, [dispatch]);

    const handleSenderNameChange = useCallback((value: string) => {
        dispatch(setSenderName(value));
    }, [dispatch]);

    const handleCardTitleChange = useCallback((html: string) => {
        dispatch(setCardTitle(html));
    }, [dispatch]);

    const handleMessageChange = useCallback((html: string) => {
        dispatch(setMessage(html));
    }, [dispatch]);

    const sanitizeFileName = (name: string, defaultName: string): string => {
        return name?.replace(/[^a-z0-9]+/gi, '-').replace(/(^-|-$)/g, '').toLowerCase() || defaultName;
    };

    const handleSendCard = useCallback(async () => {
        try {
            dispatch(setGiftCardLoading(true));
            dispatch(setGiftCardError(null));

            if (!selectedStudent?.id) {
                throw new Error('No student selected');
            }

            const dataUrl = await getExportDataUrl();
            const blob = await (await fetch(dataUrl)).blob();
            const fileNameBase = sanitizeFileName(selectedStudent.name, 'card');
            const file = new File([blob], `${fileNameBase}.png`, { type: 'image/png' });

            const formData = new FormData();
            formData.append('student_id', selectedStudent.id);
            formData.append('image', file);

            const res = await generateGiftCard(formData).unwrap();
            dispatch(setGiftCardSuccess(true));

            const msg = (res && (res.message || res.msg)) || 'Gift card generated and sent successfully!';
            toast.success(msg);

            dispatch(resetForm());
            if (resetStyle) {
                resetStyle();
            }
        } catch (error: any) {
            const apiMsg = error?.data?.message || error?.error || error?.message || 'Failed to send card. Please try again.';
            dispatch(setGiftCardError(apiMsg));
            toast.error(apiMsg);
        } finally {
            dispatch(setGiftCardLoading(false));
        }
    }, [selectedStudent, getExportDataUrl, generateGiftCard, dispatch, resetStyle]);

    const handleDownloadCard = useCallback(async () => {
        try {
            const dataUrl = await getExportDataUrl();
            const link = document.createElement('a');
            const fileBase = sanitizeFileName(selectedStudent?.name || '', 'card-preview');
            link.href = dataUrl;
            link.download = `${fileBase}.png`;
            document.body.appendChild(link);
            link.click();
            link.remove();
        } catch (error) {
            console.error('Error downloading card:', error);
            toast.error('Failed to download card');
        }
    }, [getExportDataUrl, selectedStudent]);

    return {
        selectedStudent,
        studentEmail,
        recipientName,
        senderName,
        cardTitle,
        message,
        isLoading,
        handleStudentSelect,
        handleSenderNameChange,
        handleCardTitleChange,
        handleMessageChange,
        handleSendCard,
        handleDownloadCard,
    };
};

/**
 * Custom hook for card style management
 */
export const useCardStyle = () => {
    const [selectedStyle, setSelectedStyle] = useState(DEFAULT_STYLE);
    const [customBackground, setCustomBackground] = useState<string | null>(null);
    const [exportImageLoaded, setExportImageLoaded] = useState(false);
    const [bgScale, setBgScale] = useState(DEFAULT_BG_SCALE);
    const [textScale, setTextScale] = useState(DEFAULT_TEXT_SCALE);
    const [bgPosX, setBgPosX] = useState(DEFAULT_BG_POS);
    const [bgPosY, setBgPosY] = useState(DEFAULT_BG_POS);
    const fileInputRef = useRef<HTMLInputElement | null>(null);

    const IMAGES = {
        1: '/images/gift_image/image1.png',
        2: '/images/gift_image/image2.png',
        3: '/images/gift_image/image3.png',
    };

    const backgroundSrc = customBackground || IMAGES[selectedStyle as keyof typeof IMAGES] || IMAGES[2];

    const handleBackgroundUpload = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => {
            setCustomBackground(typeof reader.result === 'string' ? reader.result : null);
        };
        reader.readAsDataURL(file);
    }, []);

    const handleSelectStyle = useCallback((styleId: number) => {
        if (customBackground) {
            setCustomBackground(null);
            if (fileInputRef.current) {
                fileInputRef.current.value = '';
            }
        }
        setSelectedStyle(styleId);
    }, [customBackground]);

    const resetStyle = useCallback(() => {
        setSelectedStyle(DEFAULT_STYLE);
        setCustomBackground(null);
        if (fileInputRef.current) fileInputRef.current.value = '';
        setBgScale(DEFAULT_BG_SCALE);
        setTextScale(DEFAULT_TEXT_SCALE);
        setBgPosX(DEFAULT_BG_POS);
        setBgPosY(DEFAULT_BG_POS);
        setExportImageLoaded(false);
    }, []);

    useEffect(() => {
        setExportImageLoaded(false);
    }, [backgroundSrc]);

    return {
        selectedStyle,
        customBackground,
        exportImageLoaded,
        bgScale,
        textScale,
        bgPosX,
        bgPosY,
        fileInputRef,
        backgroundSrc,
        handleBackgroundUpload,
        handleSelectStyle,
        resetStyle,
        setBgScale,
        setTextScale,
        setBgPosX,
        setBgPosY,
        setExportImageLoaded,
        images: [
            { id: 1, image: IMAGES[1] },
            { id: 2, image: IMAGES[2] },
            { id: 3, image: IMAGES[3] },
        ],
    };
};

