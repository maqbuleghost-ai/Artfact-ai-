
import React, { useState, useEffect } from 'react';
import type { User } from '../../types';
import { defaultAvatar } from '../../assets/default-avatar';

interface AdminSettings {
    adsVisible: boolean;
    videoAdUrl: string;
    isVideoAdEnabled: boolean;
    galleryAdsVisible: boolean;
    isInterstitialAdEnabled: boolean;
}

interface AdminPanelModalProps {
    isOpen: boolean;
    onClose: () => void;
    users: User[];
    initialSettings: AdminSettings;
    onSave: (settings: AdminSettings) => void;
}

type AdminTab = 'users' | 'settings';

const AdminPanelModal: React.FC<AdminPanelModalProps> = ({ isOpen, onClose, users, initialSettings, onSave }) => {
    const [activeTab, setActiveTab] = useState<AdminTab>('users');
    const [settings, setSettings] = useState<AdminSettings>(initialSettings);

    useEffect(() => {
        setSettings(initialSettings);
    }, [initialSettings]);

    if (!isOpen) return null;
    
    const handleSave = () => {
        onSave(settings);
        onClose();
    };

    const TabButton: React.FC<{tab: AdminTab, label: string, icon: string}> = ({ tab, label, icon }) => (
        <button 
            onClick={() => setActiveTab(tab)}
            className={`flex-1 p-3 text-sm font-medium transition-all flex items-center justify-center gap-2 ${activeTab === tab ? 'bg-neon-purple/20 text-neon-purple' : 'text-gray-400 hover:bg-white/5'}`}
        >
            <i className={`fas ${icon}`}></i>
            <span>{label}</span>
        </button>
    );

    const renderContent = () => {
        switch(activeTab) {
            case 'users':
                return (
                    <div className="max-h-[60vh] overflow-y-auto pr-2">
                         <h4 className="text-sm font-bold text-gray-300 mb-3">{users.length} Registered Users</h4>
                         {users.length > 0 ? (
                            <ul className="space-y-3">
                                {users.map((user, index) => (
                                    <li key={index} className="bg-black/30 p-3 rounded-lg text-sm text-gray-300 border border-gray-700 flex items-center justify-between">
                                        <div className="flex items-center">
                                            <img src={user.profilePicture || defaultAvatar} alt={user.email} className="w-8 h-8 rounded-full mr-3 object-cover"/>
                                            <div>
                                                <p className="font-semibold text-white capitalize">{user.name || user.email.split('@')[0]}</p>
                                                <p className="text-xs text-gray-500">{user.email}</p>
                                            </div>
                                        </div>
                                        {user.isAdmin && (
                                            <span className="text-xs font-bold text-neon-cyan bg-neon-cyan/20 px-2 py-1 rounded-full">ADMIN</span>
                                        )}
                                    </li>
                                ))}
                            </ul>
                        ) : (
                            <p className="text-center text-gray-500">No users have registered yet.</p>
                        )}
                    </div>
                );
            case 'settings':
                return (
                    <div className="space-y-6 max-h-[60vh] overflow-y-auto pr-2">
                        <div>
                            <h4 className="text-sm font-bold text-gray-300 mb-3">Banner Ads</h4>
                            <div className="bg-black/30 p-4 rounded-lg border border-gray-700 flex justify-between items-center">
                                <span className="font-medium text-white">Show Global Banner Ads</span>
                                <label className="relative inline-flex items-center cursor-pointer">
                                    <input type="checkbox" checked={settings.adsVisible} onChange={e => setSettings({...settings, adsVisible: e.target.checked})} className="sr-only peer" />
                                    <div className="w-11 h-6 bg-gray-600 rounded-full peer peer-focus:ring-2 peer-focus:ring-neon-purple peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-neon-purple"></div>
                                </label>
                            </div>
                        </div>

                        <div>
                            <h4 className="text-sm font-bold text-gray-300 mb-3">Gallery Ads</h4>
                            <div className="bg-black/30 p-4 rounded-lg border border-gray-700 flex justify-between items-center">
                                <span className="font-medium text-white">Show Ads in Image Gallery</span>
                                <label className="relative inline-flex items-center cursor-pointer">
                                    <input type="checkbox" checked={settings.galleryAdsVisible} onChange={e => setSettings({...settings, galleryAdsVisible: e.target.checked})} className="sr-only peer" />
                                    <div className="w-11 h-6 bg-gray-600 rounded-full peer peer-focus:ring-2 peer-focus:ring-neon-purple peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-neon-purple"></div>
                                </label>
                            </div>
                        </div>

                         <div>
                            <h4 className="text-sm font-bold text-gray-300 mb-3">Interstitial Ad</h4>
                            <div className="bg-black/30 p-4 rounded-lg border border-gray-700 flex justify-between items-center">
                                <span className="font-medium text-white">Enable Interstitial Ad on App Load</span>
                                <label className="relative inline-flex items-center cursor-pointer">
                                    <input type="checkbox" checked={settings.isInterstitialAdEnabled} onChange={e => setSettings({...settings, isInterstitialAdEnabled: e.target.checked})} className="sr-only peer" />
                                    <div className="w-11 h-6 bg-gray-600 rounded-full peer peer-focus:ring-2 peer-focus:ring-neon-purple peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-neon-purple"></div>
                                </label>
                            </div>
                        </div>

                        <div>
                            <h4 className="text-sm font-bold text-gray-300 mb-3">Video Ad Management</h4>
                            <div className="bg-black/30 p-4 rounded-lg border border-gray-700 space-y-4">
                                <div>
                                    <label className="block text-gray-400 text-xs uppercase mb-1">Video Ad URL (.mp4, YouTube, etc.)</label>
                                    <input 
                                        type="url" 
                                        value={settings.videoAdUrl} 
                                        onChange={e => setSettings({...settings, videoAdUrl: e.target.value})} 
                                        className="w-full bg-black/50 border border-gray-600 rounded-lg p-2 text-white focus:border-neon-blue focus:outline-none"
                                        placeholder="https://example.com/ad.mp4"
                                    />
                                </div>
                                <div className="flex justify-between items-center">
                                    <span className="font-medium text-white">Enable Video Ad Before Generation</span>
                                    <label className="relative inline-flex items-center cursor-pointer">
                                        <input type="checkbox" checked={settings.isVideoAdEnabled} onChange={e => setSettings({...settings, isVideoAdEnabled: e.target.checked})} className="sr-only peer" />
                                        <div className="w-11 h-6 bg-gray-600 rounded-full peer peer-focus:ring-2 peer-focus:ring-neon-purple peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-neon-purple"></div>
                                    </label>
                                </div>
                            </div>
                        </div>
                    </div>
                );
        }
    }

    return (
        <div className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4 backdrop-blur-sm animate-fade-in">
             <div className="glass-panel w-full max-w-xl rounded-xl overflow-hidden shadow-2xl border border-gray-700">
                <div className="p-4 border-b border-gray-700 flex justify-between items-center bg-white/5">
                    <h3 className="text-lg font-bold text-white">
                        <i className="fas fa-user-shield text-neon-cyan mr-2"></i>
                        Admin Panel
                    </h3>
                    <button onClick={onClose} className="text-gray-400 hover:text-white"><i className="fas fa-times"></i></button>
                </div>
                
                <div className="flex border-b border-gray-700">
                    <TabButton tab="users" label="User Management" icon="fa-users" />
                    <TabButton tab="settings" label="Settings" icon="fa-cogs" />
                </div>
                
                <div className="p-6">
                    {renderContent()}
                </div>

                {activeTab === 'settings' && (
                    <div className="p-4 bg-black/20 border-t border-gray-700">
                        <button 
                            onClick={handleSave} 
                            className="w-full bg-gradient-to-r from-neon-blue to-neon-purple text-white font-bold py-3 rounded-lg shadow-neon-blue hover:shadow-neon-purple transition-all"
                        >
                            SAVE SETTINGS
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default AdminPanelModal;