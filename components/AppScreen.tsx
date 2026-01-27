
import React, { useState } from 'react';
import Navbar from './Navbar';
import ControlsPanel from './ControlsPanel';
import Gallery from './Gallery';
import SettingsModal from './modals/SettingsModal';
import AdsBanner from './AdsBanner';
import type { User, AspectRatio } from '../types';
import InfoPanel from './InfoPanel';

interface LightboxModalProps {
    src: string;
    onClose: () => void;
}

const LightboxModal: React.FC<LightboxModalProps> = ({ src, onClose }) => {
    const handleDownload = () => {
        const link = document.createElement('a');
        link.href = src;
        link.download = `artfact-ai-${new Date().getTime()}.png`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    return (
        <div 
            className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4 backdrop-blur-sm animate-fade-in"
            onClick={onClose}
        >
            <style>{`
                @keyframes fade-in {
                    from { opacity: 0; }
                    to { opacity: 1; }
                }
                @keyframes scale-in {
                    from { transform: scale(0.9); opacity: 0; }
                    to { transform: scale(1); opacity: 1; }
                }
                .animate-fade-in { animation: fade-in 0.2s ease-out forwards; }
                .animate-scale-in { animation: scale-in 0.2s ease-out forwards; }
            `}</style>
            
            <div className="relative animate-scale-in" onClick={(e) => e.stopPropagation()}>
                <img 
                    src={src} 
                    alt="Enlarged artwork" 
                    className="max-w-[90vw] max-h-[80vh] object-contain rounded-lg shadow-2xl border-2 border-white/10"
                />
                <div className="absolute -bottom-16 left-1/2 -translate-x-1/2 flex items-center justify-center gap-4 w-full">
                     <button 
                        onClick={handleDownload}
                        className="bg-gradient-to-r from-neon-blue to-neon-purple text-white font-bold py-2 px-6 rounded-lg shadow-neon-blue hover:shadow-neon-purple transition-all transform hover:scale-[1.05]"
                    >
                        <i className="fas fa-download mr-2"></i> Download
                    </button>
                </div>
            </div>

            <button onClick={onClose} className="absolute top-4 right-4 text-white/70 hover:text-white text-3xl transition">
                <i className="fas fa-times"></i>
            </button>
        </div>
    );
};


interface AppScreenProps {
    users: User[];
    isGenerating: boolean;
    images: string[];
    onGenerate: (prompt: string, style: string, ratio: AspectRatio) => void;
    onLogout: () => void;
    showToast: (message: string, type?: 'info' | 'success' | 'error') => void;
    currentUser: User;
    setUsers: React.Dispatch<React.SetStateAction<User[]>>;
    setCurrentUser: React.Dispatch<React.SetStateAction<User | null>>;
    adsVisible: boolean;
    galleryAdsVisible: boolean;
    onOpenAdminPanel: () => void;
}

const AppScreen: React.FC<AppScreenProps> = ({ users, isGenerating, images, onGenerate, onLogout, showToast, currentUser, setUsers, setCurrentUser, adsVisible, galleryAdsVisible, onOpenAdminPanel }) => {
    const [settingsModal, setSettingsModal] = useState<{isOpen: boolean; initialTab: 'profile' | 'password' | 'community'}>({
        isOpen: false,
        initialTab: 'profile'
    });
    const [lightboxImage, setLightboxImage] = useState<string | null>(null);


    const openSettingsModal = (initialTab: 'profile' | 'password' | 'community' = 'profile') => {
        setSettingsModal({ isOpen: true, initialTab });
    };

    const closeSettingsModal = () => {
        setSettingsModal({ isOpen: false, initialTab: 'profile' });
    };

    return (
        <div className="min-h-screen flex flex-col">
            <Navbar 
                onLogout={onLogout} 
                onOpenPasswordSettings={() => openSettingsModal('password')} 
                onOpenProfileSettings={() => openSettingsModal('profile')}
                currentUser={currentUser}
                onOpenAdminPanel={onOpenAdminPanel}
            />

            <main className="flex-grow max-w-7xl mx-auto w-full px-4 py-6 flex flex-col lg:flex-row gap-6">
                <div className="w-full lg:w-1/3 flex flex-col gap-6">
                    <ControlsPanel onGenerate={onGenerate} isGenerating={isGenerating} />
                    <InfoPanel adsVisible={adsVisible} />
                     {currentUser.isAdmin && (
                        <button onClick={() => openSettingsModal('community')} className="lg:hidden w-full bg-gray-800 p-3 rounded-lg text-sm text-gray-300">
                            <i className="fas fa-users mr-2"></i> View All Registered Users
                        </button>
                    )}
                </div>
                
                <div className="w-full lg:w-2/3 flex flex-col gap-4">
                    <div className="flex justify-between items-center">
                        <h3 className="text-lg font-bold">Results</h3>
                        {isGenerating && (
                            <div className="flex items-center gap-2 text-neon-blue">
                                <i className="fas fa-microchip fa-pulse"></i> Generating...
                            </div>
                        )}
                    </div>
                    {adsVisible && <AdsBanner adSlot="6789774514" />}
                    <Gallery images={images} isLoading={isGenerating} onOpenImage={setLightboxImage} galleryAdsVisible={galleryAdsVisible} />
                </div>
            </main>

            {adsVisible && <div className="max-w-7xl mx-auto w-full px-4 pb-4">
                <AdsBanner adSlot="5017527847" />
            </div>}

            {settingsModal.isOpen && (
                <SettingsModal 
                    onClose={closeSettingsModal} 
                    showToast={showToast}
                    currentUser={currentUser}
                    users={users}
                    setUsers={setUsers}
                    setCurrentUser={setCurrentUser}
                    initialTab={settingsModal.initialTab}
                />
            )}
            {lightboxImage && (
                <LightboxModal src={lightboxImage} onClose={() => setLightboxImage(null)} />
            )}
        </div>
    );
};

export default AppScreen;