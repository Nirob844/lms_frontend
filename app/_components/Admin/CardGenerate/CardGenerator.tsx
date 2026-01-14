'use client';

import { useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Download } from 'lucide-react';
import TinyMCEeditor from '@/components/Resuable/TinyMCEeditor';
import CardStyleWithCustomBackground from './CardStyleWithCustomBackground';
import CardGeneratorStudentDropdown from './CardGeneratorStudentDropdown';
import CardContent from './CardContent';
import { useCardExport } from '@/hooks/useCardExport';
import { useCardGenerator, useCardStyle } from '@/hooks/admin/useCardGenerator';

export default function CardGenerator() {
    const previewRef = useRef<HTMLDivElement | null>(null);
    const exportRef = useRef<HTMLDivElement | null>(null);

    const cardStyle = useCardStyle();
    const { getExportDataUrl } = useCardExport({
        exportRef,
        previewRef,
        exportImageLoaded: cardStyle.exportImageLoaded,
        width: 1200,
        height: 800,
        pixelRatio: 4,
    });

    const cardGenerator = useCardGenerator(getExportDataUrl, cardStyle.resetStyle);

    return (
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
            {/* Left Column - Customize Card */}
            <div className="bg-white rounded-lg p-6 border border-gray-200">
                <h2 className="text-lg font-semibold text-gray-900 mb-2">Customize Card</h2>
                <p className="text-gray-600 text-sm mb-6">Personalize your card content.</p>

                <div className="space-y-4">
                    <CardGeneratorStudentDropdown
                        onStudentSelect={cardGenerator.handleStudentSelect}
                        placeholder="Select student..."
                        label="Recipient Name"
                    />

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Email Address
                        </label>
                        <Input
                            placeholder="Student Email Address"
                            value={cardGenerator.studentEmail}
                            readOnly
                            className="w-full bg-gray-50"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Sender Name
                        </label>
                        <Input
                            placeholder="Your name or department"
                            value={cardGenerator.senderName}
                            onChange={(e) => cardGenerator.handleSenderNameChange(e.target.value)}
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Card Title
                        </label>
                        <TinyMCEeditor
                            value={cardGenerator.cardTitle}
                            onChange={cardGenerator.handleCardTitleChange}
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Message (Max 40 words)
                        </label>
                        <TinyMCEeditor
                            value={cardGenerator.message}
                            onChange={cardGenerator.handleMessageChange}
                            maxWords={40}
                        />
                    </div>
                </div>

                <div className="flex items-center justify-end gap-3 mt-6">
                    <Button
                        onClick={cardGenerator.handleSendCard}
                        disabled={cardGenerator.isLoading || !cardGenerator.selectedStudent}
                        className="bg-[#0F2598] hover:bg-[#0F2598]/80 text-white px-6 py-2 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        {cardGenerator.isLoading ? 'Sending...' : 'Send Now'}
                    </Button>
                </div>
            </div>

            {/* Right Column - Card Style & Preview */}
            <div className="space-y-6">
                {/* Hidden export canvas */}
                <div
                    aria-hidden
                    className="fixed -left-[10000px] top-0 pointer-events-none select-none"
                >
                    <div
                        ref={exportRef}
                        className="relative overflow-hidden bg-white"
                        style={{ width: 1200, height: 800 }}
                    >
                        <CardContent
                            cardTitle={cardGenerator.cardTitle}
                            message={cardGenerator.message}
                            recipientName={cardGenerator.recipientName}
                            senderName={cardGenerator.senderName}
                            backgroundSrc={cardStyle.backgroundSrc}
                            bgScale={cardStyle.bgScale}
                            textScale={cardStyle.textScale}
                            bgPosX={cardStyle.bgPosX}
                            bgPosY={cardStyle.bgPosY}
                            isExport={true}
                            onImageLoad={() => cardStyle.setExportImageLoaded(true)}
                        />
                    </div>
                </div>

                <CardStyleWithCustomBackground
                    images={cardStyle.images}
                    selectedStyle={cardStyle.selectedStyle}
                    onSelectStyle={cardStyle.handleSelectStyle}
                    customBackground={cardStyle.customBackground}
                    fileInputRef={cardStyle.fileInputRef}
                    onBackgroundUpload={cardStyle.handleBackgroundUpload}
                    bgScale={cardStyle.bgScale}
                    setBgScale={cardStyle.setBgScale}
                    textScale={cardStyle.textScale}
                    setTextScale={cardStyle.setTextScale}
                    bgPosX={cardStyle.bgPosX}
                    setBgPosX={cardStyle.setBgPosX}
                    bgPosY={cardStyle.bgPosY}
                    setBgPosY={cardStyle.setBgPosY}
                />

                {/* Preview */}
                <div className="bg-white rounded-lg p-6 border border-gray-200">
                    <h2 className="text-lg font-semibold text-gray-900 mb-2">Preview</h2>
                    <p className="text-gray-600 text-sm mb-4">Live preview of your card</p>

                    <div
                        ref={previewRef}
                        className="border-2 border-dashed border-gray-300 rounded-lg relative overflow-hidden bg-white"
                    >
                        <CardContent
                            cardTitle={cardGenerator.cardTitle}
                            message={cardGenerator.message}
                            recipientName={cardGenerator.recipientName}
                            senderName={cardGenerator.senderName}
                            backgroundSrc={cardStyle.backgroundSrc}
                            bgScale={cardStyle.bgScale}
                            textScale={cardStyle.textScale}
                            bgPosX={cardStyle.bgPosX}
                            bgPosY={cardStyle.bgPosY}
                        />
                    </div>

                    <div className="flex items-center justify-end gap-3 mt-6">
                        <Button
                            variant="outline"
                            className="px-4 py-2 cursor-pointer"
                            onClick={cardGenerator.handleDownloadCard}
                        >
                            <Download className="h-4 w-4 mr-2" />
                            Download Card
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    );
}
