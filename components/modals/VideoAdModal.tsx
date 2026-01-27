
import React, { useState, useEffect, useMemo } from 'react';

interface VideoAdModalProps {
    isOpen: boolean;
    onClose: () => void;
    videoUrl: string;
    onAdComplete: () => void;
}

const COUNTDOWN_SECONDS = 10;

const VideoAdModal: React.FC<VideoAdModalProps> = ({ isOpen, onClose, videoUrl, onAdComplete }) => {
    const [countdown, setCountdown] = useState(COUNTDOWN_SECONDS);

    useEffect(() => {
        if (isOpen) {
            setCountdown(COUNTDOWN_SECONDS);
            const timer = setInterval(() => {
                setCountdown(prev => (prev > 0 ? prev - 1 : 0));
            }, 1000);
            return () => clearInterval(timer);
        }
    }, [isOpen]);

    const handleProceed = () => {
        onAdComplete();
        onClose();
    };
    
    const embedUrl = useMemo(() => {
        if (!videoUrl) return null;
        try {
            const url = new URL(videoUrl);
            if (url.hostname.includes('youtube.com') || url.hostname.includes('youtu.be')) {
                const videoId = url.searchParams.get('v') || url.pathname.split('/').pop();
                return `https://www.youtube.com/embed/${videoId}?autoplay=1&mute=1&controls=0`;
            }
        } catch (e) {
            // Not a valid URL, treat as direct link if it looks like one
        }
        // Assume direct link for anything else
        return videoUrl;
    }, [videoUrl]);


    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4 backdrop-blur-sm animate-fade-in">
            <div className="glass-panel w-full max-w-2xl rounded-xl shadow-2xl border border-gray-700 flex flex-col">
                <div className="p-4 border-b border-gray-700 flex justify-between items-center bg-white/5">
                    <h3 className="text-lg font-bold text-white">
                        <i className="fas fa-ticket-alt text-neon-blue mr-2"></i>
                        Sponsored Content
                    </h3>
                </div>
                <div className="p-6 flex-grow flex items-center justify-center">
                    {embedUrl ? (
                         embedUrl.includes('youtube.com/embed') ? (
                             <iframe
                                 className="w-full aspect-video rounded"
                                 src={embedUrl}
                                 title="Advertisement"
                                 frameBorder="0"
                                 allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                 allowFullScreen
                             ></iframe>
                         ) : (
                             <video className="w-full aspect-video rounded" autoPlay muted loop playsInline>
                                 <source src={embedUrl} type="video/mp4" />
                                 Your browser does not support the video tag.
                             </video>
                         )
                    ) : (
                        <div className="text-center text-gray-400">
                            <p>Video ad could not be loaded.</p>
                        </div>
                    )}
                </div>
                 <div className="p-4 bg-black/20 border-t border-gray-700">
                    <button 
                        onClick={handleProceed}
                        disabled={countdown > 0}
                        className="w-full bg-gradient-to-r from-neon-cyan to-neon-blue text-white font-bold py-3 rounded-lg shadow-neon-blue transition-all disabled:opacity-50 disabled:cursor-wait disabled:grayscale"
                    >
                        {countdown > 0 ? `Generating in ${countdown}s...` : 'Skip Ad & Generate Images'}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default VideoAdModal;
