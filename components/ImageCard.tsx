
import React from 'react';

interface ImageCardProps {
    src: string;
    onOpen: (src: string) => void;
}

const ImageCard: React.FC<ImageCardProps> = ({ src, onOpen }) => {
    
    const handleDownload = (e: React.MouseEvent) => {
        e.stopPropagation(); // Prevent opening lightbox when clicking download
        const link = document.createElement('a');
        link.href = src;
        link.download = `artfact-ai-${new Date().getTime()}.png`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    return (
        <div 
            style={{ breakInside: 'avoid' }}
            className="mb-4 rounded-xl overflow-hidden group relative border border-white/10 cursor-pointer"
            onClick={() => onOpen(src)}
        >
            <img src={src} alt="Generated artwork" className="w-full h-auto block" />
            <div className="absolute inset-0 bg-black/70 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4">
                <button 
                    onClick={handleDownload}
                    className="w-12 h-12 bg-neon-blue/80 hover:bg-neon-blue text-white rounded-full flex items-center justify-center transform scale-75 group-hover:scale-100 transition-transform duration-300"
                    title="Download Image"
                >
                    <i className="fas fa-download fa-lg"></i>
                </button>
            </div>
        </div>
    );
};

export default ImageCard;
