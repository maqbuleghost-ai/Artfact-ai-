











import React, { useState, useEffect, useCallback } from 'react';
import { SpeedInsights } from '@vercel/speed-insights/react';
import { Analytics } from '@vercel/analytics/react';
import AuthScreen from './components/AuthScreen';
import AppScreen from './components/AppScreen';
import SplashScreen from './components/SplashScreen';
import Toast from './components/Toast';
import AdminPanelModal from './components/modals/AdminPanelModal';
import VideoAdModal from './components/modals/VideoAdModal';
import InterstitialAdModal from './components/modals/InterstitialAdModal';
import { generateImagesFromPrompt } from './services/geminiService';
import { simpleHash } from './services/authService';
import type { User, ToastState, AspectRatio } from './types';

const ADMIN_EMAIL = 'maqbuleghost@gmail.com';

const App: React.FC = () => {
    const [isLoadingApp, setIsLoadingApp] = useState(true);
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [currentUser, setCurrentUser] = useState<User | null>(null);
    const [users, setUsers] = useState<User[]>([]);
    
    const [isGenerating, setIsGenerating] = useState(false);
    const [images, setImages] = useState<string[]>([]);
    const [toast, setToast] = useState<ToastState>({ show: false, message: '', type: 'info' });

    // Admin state
    const [isAdminPanelOpen, setAdminPanelOpen] = useState(false);
    const [adsVisible, setAdsVisible] = useState(true);
    const [videoAdUrl, setVideoAdUrl] = useState('');
    const [isVideoAdEnabled, setIsVideoAdEnabled] = useState(false);
    const [galleryAdsVisible, setGalleryAdsVisible] = useState(false);
    const [isInterstitialAdEnabled, setIsInterstitialAdEnabled] = useState(false);

    // Ad flow state
    const [showVideoAdModal, setShowVideoAdModal] = useState(false);
    const [showInterstitialAd, setShowInterstitialAd] = useState(false);
    const [interstitialAdShown, setInterstitialAdShown] = useState(false);
    const [generationPayload, setGenerationPayload] = useState<{prompt: string, style: string, ratio: AspectRatio} | null>(null);

    useEffect(() => {
        const loadData = async () => {
            try {
                let sessionUser: User | null = null;
                // Load users & admin
                let loadedUsers: User[] = [];
                const storedUsers = localStorage.getItem('artfact_users');
                if (storedUsers) loadedUsers = JSON.parse(storedUsers);

                const adminUser = loadedUsers.find(u => u.email === ADMIN_EMAIL);
                if (!adminUser) {
                    const adminPasswordHash = await simpleHash('myArtfactai12');
                    const newAdmin: User = { email: ADMIN_EMAIL, passwordHash: adminPasswordHash, name: 'Maqbule Ghost', isAdmin: true };
                    loadedUsers.push(newAdmin);
                    localStorage.setItem('artfact_users', JSON.stringify(loadedUsers));
                }
                setUsers(loadedUsers);

                // Load session
                const storedSession = localStorage.getItem('artfact_session');
                if(storedSession) {
                    sessionUser = JSON.parse(storedSession);
                    if (sessionUser?.email === ADMIN_EMAIL) sessionUser.isAdmin = true;
                    setCurrentUser(sessionUser);
                    setIsLoggedIn(true);
                }

                // Load ad settings
                const storedVideoUrl = localStorage.getItem('artfact_ad_video_url');
                const storedVideoEnabled = localStorage.getItem('artfact_ad_video_enabled');
                const storedGalleryAdsEnabled = localStorage.getItem('artfact_ad_gallery_enabled');
                const storedInterstitialEnabled = localStorage.getItem('artfact_ad_interstitial_enabled');

                if (storedVideoUrl) setVideoAdUrl(storedVideoUrl);
                if (storedVideoEnabled) setIsVideoAdEnabled(JSON.parse(storedVideoEnabled));
                if (storedGalleryAdsEnabled) setGalleryAdsVisible(JSON.parse(storedGalleryAdsEnabled));
                
                const interstitialEnabled = storedInterstitialEnabled ? JSON.parse(storedInterstitialEnabled) : false;
                setIsInterstitialAdEnabled(interstitialEnabled);

                // Determine if interstitial should be shown
                if(interstitialEnabled && !sessionUser?.isAdmin && !interstitialAdShown) {
                    setShowInterstitialAd(true);
                }


            } catch (error) {
                console.error("Failed to parse data from localStorage", error);
            }
        };

        loadData();
        setTimeout(() => setIsLoadingApp(false), 3000);
    }, []);

    const showToast = useCallback((message: string, type: 'info' | 'success' | 'error' = 'info') => {
        setToast({ show: true, message, type });
        setTimeout(() => setToast({ show: false, message: '', type: 'info' }), 4000);
    }, []);

    const handleLogin = (user: User) => {
        const userToLogin = { ...user, isAdmin: user.email === ADMIN_EMAIL };
        localStorage.setItem('artfact_session', JSON.stringify(userToLogin));
        setIsLoggedIn(true);
        setCurrentUser(userToLogin);
        showToast(`Welcome back, ${userToLogin.name || userToLogin.email}!`, 'success');
    };

    const startGeneration = async (payload: { prompt: string, style: string, ratio: AspectRatio }) => {
        setIsGenerating(true);
        setImages([]);
        try {
            const fullPrompt = `${payload.prompt}, ${payload.style} style`;
            let generatedCount = 0;
            await generateImagesFromPrompt(fullPrompt, payload.ratio, (newImage) => {
                setImages(prev => [...prev, newImage]);
                generatedCount++;
            });
            if (generatedCount === 0) throw new Error("API did not return any valid images.");
            showToast("Images generated successfully!", 'success');
        } catch (error) {
            console.error("Error generating images:", error);
            const errorMessage = error instanceof Error ? error.message : "An unknown error occurred.";
            showToast(`Generation failed: ${errorMessage}`, 'error');
            setImages([]);
        } finally {
            setIsGenerating(false);
            setGenerationPayload(null);
        }
    };

    const handleGenerate = async (prompt: string, style: string, ratio: AspectRatio) => {
        if (!prompt.trim()) {
            showToast("Please enter a prompt.", 'error');
            return;
        }
        const payload = { prompt, style, ratio };
        setGenerationPayload(payload);

        if (isVideoAdEnabled && !currentUser?.isAdmin) {
            setShowVideoAdModal(true);
        } else {
            await startGeneration(payload);
        }
    };

    const handleAdComplete = async () => {
        if (generationPayload) {
            await startGeneration(generationPayload);
        }
    };

    const handleSaveAdminSettings = (settings: {adsVisible: boolean, videoAdUrl: string, isVideoAdEnabled: boolean, galleryAdsVisible: boolean, isInterstitialAdEnabled: boolean}) => {
        setAdsVisible(settings.adsVisible);
        setVideoAdUrl(settings.videoAdUrl);
        setIsVideoAdEnabled(settings.isVideoAdEnabled);
        setGalleryAdsVisible(settings.galleryAdsVisible);
        setIsInterstitialAdEnabled(settings.isInterstitialAdEnabled);

        localStorage.setItem('artfact_ad_video_url', settings.videoAdUrl);
        localStorage.setItem('artfact_ad_video_enabled', JSON.stringify(settings.isVideoAdEnabled));
        localStorage.setItem('artfact_ad_gallery_enabled', JSON.stringify(settings.galleryAdsVisible));
        localStorage.setItem('artfact_ad_interstitial_enabled', JSON.stringify(settings.isInterstitialAdEnabled));
        showToast("Admin settings saved!", "success");
    };

    const handleInterstitialAdClose = () => {
        setShowInterstitialAd(false);
        setInterstitialAdShown(true); // Mark as shown for this session
    };
    
    if (isLoadingApp) return <SplashScreen />;

    if (showInterstitialAd) {
        return <InterstitialAdModal onClose={handleInterstitialAdClose} />;
    }

    return (
        <div className="flex flex-col min-h-screen">
            {isLoggedIn && currentUser ? (
                <AppScreen
                    users={users} isGenerating={isGenerating} images={images} onGenerate={handleGenerate}
                    onLogout={() => {
                        localStorage.removeItem('artfact_session');
                        setIsLoggedIn(false);
                        setCurrentUser(null);
                        showToast("You have been logged out.");
                    }}
                    showToast={showToast} currentUser={currentUser} setUsers={setUsers} setCurrentUser={setCurrentUser}
                    adsVisible={adsVisible} onOpenAdminPanel={() => setAdminPanelOpen(true)}
                    galleryAdsVisible={galleryAdsVisible}
                />
            ) : (
                <AuthScreen
                    users={users} setUsers={setUsers} onLogin={handleLogin}
                    showToast={showToast} adsVisible={adsVisible}
                />
            )}
            {currentUser?.isAdmin && isAdminPanelOpen && (
                <AdminPanelModal
                    isOpen={isAdminPanelOpen}
                    onClose={() => setAdminPanelOpen(false)}
                    users={users}
                    initialSettings={{ adsVisible, videoAdUrl, isVideoAdEnabled, galleryAdsVisible, isInterstitialAdEnabled }}
                    onSave={handleSaveAdminSettings}
                />
            )}
            {showVideoAdModal && (
                <VideoAdModal 
                    isOpen={showVideoAdModal}
                    onClose={() => setShowVideoAdModal(false)}
                    videoUrl={videoAdUrl}
                    onAdComplete={handleAdComplete}
                />
            )}
            <Toast {...toast} onDismiss={() => setToast({ ...toast, show: false })} />
            <Analytics />
            <SpeedInsights />
        </div>
    );
};

export default App;
