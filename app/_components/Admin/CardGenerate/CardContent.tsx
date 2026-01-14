import Image from 'next/image';
import LogoCard from '@/components/Icons/LogoCard';

interface CardContentProps {
    cardTitle: string;
    message: string;
    recipientName: string;
    senderName: string;
    backgroundSrc: string;
    bgScale: number;
    textScale: number;
    bgPosX: number;
    bgPosY: number;
    isExport?: boolean;
    onImageLoad?: () => void;
}

/**
 * Reusable card content component for both preview and export
 */
export default function CardContent({
    cardTitle,
    message,
    recipientName,
    senderName,
    backgroundSrc,
    bgScale,
    textScale,
    bgPosX,
    bgPosY,
    isExport = false,
    onImageLoad,
}: CardContentProps) {
    const backgroundStyle = {
        transform: `scale(${bgScale})`,
        transformOrigin: `${bgPosX}% ${bgPosY}%`,
    };

    const textStyle = {
        transform: `scale(${textScale})`,
        transformOrigin: 'center center',
    };

    if (isExport) {
        return (
            <>
                <div className="absolute inset-0" style={backgroundStyle}>
                    <div className="absolute inset-0">
                        <Image
                            src={backgroundSrc}
                            alt="Card background"
                            fill
                            style={{ objectFit: 'cover' }}
                            onLoad={onImageLoad}
                        />
                    </div>
                </div>
                <div className="absolute inset-0 flex items-center justify-center">
                    <div
                        className="text-center max-w-[800px] mx-auto px-10"
                        style={{ ...textStyle, maxWidth: 800, overflow: 'hidden' }}
                    >
                        <div
                            className="mt-20 mb-4 text-black drop-shadow-sm [&_h1]:text-4xl [&_h2]:text-3xl [&_h3]:text-2xl [&_h4]:text-xl [&_h5]:text-lg [&_h6]:text-base [&_*]:font-bold"
                            dangerouslySetInnerHTML={{ __html: cardTitle }}
                        />
                        <p className="text-black mb-4 drop-shadow-sm text-2xl">
                            Dear {recipientName || 'Recipient Name'},
                        </p>
                        <div style={{ maxWidth: 500, margin: '0 auto', overflow: 'hidden' }}>
                            <div
                                className="text-black leading-relaxed mb-7 drop-shadow-sm text-xl font-sans"
                                style={{ wordBreak: 'break-word', overflowWrap: 'anywhere' }}
                                dangerouslySetInnerHTML={{ __html: message }}
                            />
                        </div>
                        <p className="text-black mb-1 drop-shadow-sm text-xl">
                            From: {senderName || 'Your Name'}
                        </p>
                        <div className="flex mt-7 text-start items-center justify-center gap-2 text-[#0f2598] drop-shadow-sm">

                            <span className="text-base leading-6">
                            Learning Management System
                            </span>
                        </div>
                    </div>
                </div>
            </>
        );
    }

    return (
        <>
            <div className="relative w-full aspect-[3/2]" style={{ width: '100%', height: 'auto' }}>
                <div className="absolute inset-0" style={backgroundStyle}>
                    <Image
                        src={backgroundSrc}
                        alt="Card background"
                        fill
                        style={{ objectFit: 'cover' }}
                    />
                </div>
            </div>
            <div className="absolute inset-0 flex items-center justify-center" style={backgroundStyle}>
                <div
                    className="text-center mx-auto px-6 max-w-[800px]"
                    style={{ ...textStyle, maxWidth: 500, overflow: 'hidden' }}
                >
                    <div
                        className="mt-14 lg:mt-0 lg:mb-4 text-black drop-shadow-sm [&_h1]:text-lg sm:[&_h1]:text-xl md:[&_h1]:text-2xl lg:[&_h1]:text-3xl [&_h2]:text-base sm:[&_h2]:text-lg md:[&_h2]:text-xl lg:[&_h2]:text-2xl [&_h3]:text-sm sm:[&_h3]:text-base md:[&_h3]:text-lg lg:[&_h3]:text-xl [&_h4]:text-xs sm:[&_h4]:text-sm md:[&_h4]:text-base lg:[&_h4]:text-lg [&_h5]:text-xs sm:[&_h5]:text-sm md:[&_h5]:text-base [&_h6]:text-xs sm:[&_h6]:text-sm [&_*]:font-bold"
                        dangerouslySetInnerHTML={{ __html: cardTitle }}
                    />
                    <p className="text-black mb-4 drop-shadow-sm text-sm sm:text-base md:text-lg lg:text-xl">
                        Dear {recipientName || 'Anamul'},
                    </p>
                    <div style={{ maxWidth: 800, margin: '0 auto', overflow: 'hidden' }}>
                        <div
                            className="text-black leading-relaxed lg:mb-6 mb-2 drop-shadow-sm text-xs sm:text-sm md:text-base lg:text-lg"
                            style={{ wordBreak: 'break-word', overflowWrap: 'anywhere' }}
                            dangerouslySetInnerHTML={{ __html: message }}
                        />
                    </div>
                    <p className="text-black lg:mb-2 mb-0 drop-shadow-sm text-xs sm:text-sm md:text-base">
                        From: {senderName || 'LMS'}
                    </p>
                    <div className="flex mt-2 lg:mt-8 text-start items-center justify-center gap-1 text-[#0f2598] drop-shadow-sm">
                        <p className="text-xs leading-5 sm:text-sm lg:text-base uppercase">
                            logo here
                        </p>
                    </div>
                </div>
            </div>
        </>
    );
}

