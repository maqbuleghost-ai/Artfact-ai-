
import React from 'react';
import ImageCard from './ImageCard';
import AdsBanner from './AdsBanner';

interface GalleryProps {
    images: string[];
    isLoading: boolean;
    onOpenImage: (src: string) => void;
    galleryAdsVisible: boolean;
}

const GeneratingPlaceholder: React.FC = () => (
    <div className="aspect-square bg-white/5 rounded-xl border border-white/10 flex items-center justify-center overflow-hidden relative mb-4" style={{ breakInside: 'avoid' }}>
        <style>{`
            @keyframes shimmer-effect {
                0% {
                    transform: translateX(-100%) skewX(-15deg);
                }
                100% {
                    transform: translateX(200%) skewX(-15deg);
                }
            }
            .shimmer-overlay::before {
                content: '';
                position: absolute;
                top: 0;
                left: 0;
                width: 50%;
                height: 100%;
                background: linear-gradient(to right, transparent 0%, rgba(255, 255, 255, 0.1) 50%, transparent 100%);
                animation: shimmer-effect 2.5s infinite linear;
            }

            @keyframes float {
                0% {
                    transform: translateY(0) scale(1);
                    opacity: 0;
                }
                25% {
                    opacity: 0.7;
                }
                50% {
                    transform: translateY(-80px) scale(1.2);
                }
                100% {
                    transform: translateY(-160px) scale(0.5);
                    opacity: 0;
                }
            }

            .particle {
                position: absolute;
                bottom: -10%;
                border-radius: 50%;
                animation: float 4s infinite ease-in-out;
            }
        `}</style>
        
        {/* Shimmer Effect */}
        <div className="shimmer-overlay absolute inset-0"></div>

        {/* Central Icon */}
        <div className="relative z-10 text-center">
            <i className="fas fa-atom fa-2x text-neon-blue/50 animate-pulse-fast"></i>
            <p className="text-xs text-gray-500 mt-2 font-semibold tracking-wider">CREATING...</p>
        </div>

        {/* Floating Particles */}
        <div className="particle bg-neon-purple/50 w-2 h-2" style={{ left: '15%', animationDelay: '0s', animationDuration: '4s' }}></div>
        <div className="particle bg-neon-cyan/50 w-3 h-3" style={{ left: '25%', animationDelay: '1s', animationDuration: '5s' }}></div>
        <div className="particle bg-white/50 w-1 h-1" style={{ left: '40%', animationDelay: '2.5s', animationDuration: '3s' }}></div>
        <div className="particle bg-neon-blue/50 w-2 h-2" style={{ left: '60%', animationDelay: '0.5s', animationDuration: '6s' }}></div>
        <div className="particle bg-neon-purple/50 w-3 h-3" style={{ left: '75%', animationDelay: '3s', animationDuration: '4.5s' }}></div>
        <div className="particle bg-neon-cyan/50 w-1 h-1" style={{ left: '85%', animationDelay: '1.5s', animationDuration: '5.5s' }}></div>
    </div>
);

const AdCard: React.FC = () => (
    <div className="mb-4" style={{ breakInside: 'avoid' }}>
        <AdsBanner adSlot="8888111122" />
    </div>
);


const Gallery: React.FC<GalleryProps> = ({ images, isLoading, galleryAdsVisible, onOpenImage }) => {
    if (!isLoading && images.length === 0) {
        return (
            <div className="col-span-1 sm:col-span-2 aspect-video bg-white/5 rounded-xl border border-white/5 flex items-center justify-center text-gray-600">
                <div className="text-center">
                    <i className="fas fa-image fa-3x mb-2"></i>
                    <p>Your generations will appear here.</p>
                </div>
            </div>
        );
    }

    const itemsToRender: React.ReactNode[] = [];
    images.forEach((src, index) => {
        itemsToRender.push(<ImageCard key={index} src={src} onOpen={onOpenImage} />);
        
        // Insert an ad after the 2nd image (index 1) if enabled and enough images exist
        if (galleryAdsVisible && index === 1 && images.length > 2) {
            itemsToRender.push(<AdCard key="ad-gallery-1" />);
        }
    });

    // Add placeholders if loading
    const placeholdersToRender = isLoading ? 4 - images.length : 0;
    if (placeholdersToRender > 0) {
        for (let i = 0; i < placeholdersToRender; i++) {
            itemsToRender.push(<GeneratingPlaceholder key={`ph-${i}`} />);
        }
    }


    return (
        <div className="w-full" style={{ columnCount: 2, columnGap: '1rem' }}>
            {itemsToRender}
        </div>
    );
};

export default Gallery;