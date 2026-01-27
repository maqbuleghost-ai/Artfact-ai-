
import React, { useState, FormEvent, useRef } from 'react';
import type { User } from '../../types';
import { defaultAvatar } from '../../assets/default-avatar';
import { simpleHash } from '../../services/authService';


interface SettingsModalProps {
    onClose: () => void;
    showToast: (message: string, type?: 'info' | 'success' | 'error') => void;
    currentUser: User;
    users: User[];
    setUsers: React.Dispatch<React.SetStateAction<User[]>>;
    setCurrentUser: React.Dispatch<React.SetStateAction<User | null>>;
    initialTab?: 'profile' | 'password' | 'community';
}

type Tab = 'profile' | 'password' | 'community';

const SettingsModal: React.FC<SettingsModalProps> = ({ onClose, showToast, currentUser, users, setUsers, setCurrentUser, initialTab = 'profile' }) => {
    const [activeTab, setActiveTab] = useState<Tab>(initialTab);
    const fileInputRef = useRef<HTMLInputElement>(null);
    
    // State for password change
    const [currentPassword, setCurrentPassword] = useState('');
    const [newPassword, setNewPassword] = useState('');
    
    // State for profile update
    const [displayName, setDisplayName] = useState(currentUser.name || '');

    const handleUpdatePassword = async (e: FormEvent) => {
        e.preventDefault();
        const currentPassHash = await simpleHash(currentPassword);
        if (currentPassHash !== currentUser.passwordHash) {
            showToast('Current password is incorrect.', 'error');
            return;
        }

        const newPassHash = await simpleHash(newPassword);
        const userIndex = users.findIndex(u => u.email === currentUser.email);
        
        if (userIndex !== -1) {
            const updatedUsers = [...users];
            const updatedUser = { ...currentUser, passwordHash: newPassHash };
            updatedUsers[userIndex] = updatedUser;

            setUsers(updatedUsers);
            setCurrentUser(updatedUser);
            localStorage.setItem('artfact_users', JSON.stringify(updatedUsers));
            localStorage.setItem('artfact_session', JSON.stringify(updatedUser));
            
            showToast('Password updated successfully.', 'success');
            onClose();
        } else {
            showToast('Could not update password. User not found.', 'error');
        }
    };
    
    const handleProfileUpdate = (e: FormEvent) => {
        e.preventDefault();
        const userIndex = users.findIndex(u => u.email === currentUser.email);
        if (userIndex !== -1) {
            const updatedUsers = [...users];
            const finalName = displayName.trim() || currentUser.email.split('@')[0];
            const updatedUser = { ...currentUser, name: finalName };
            updatedUsers[userIndex] = updatedUser;

            setUsers(updatedUsers);
            setCurrentUser(updatedUser);
            localStorage.setItem('artfact_users', JSON.stringify(updatedUsers));
            localStorage.setItem('artfact_session', JSON.stringify(updatedUser));
            
            showToast('Profile updated successfully.', 'success');
        } else {
            showToast('Could not update profile. User not found.', 'error');
        }
    };

    const handleProfilePictureChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                const base64String = reader.result as string;
                
                const userIndex = users.findIndex(u => u.email === currentUser.email);
                if (userIndex !== -1) {
                    const updatedUsers = [...users];
                    const updatedUser = { ...currentUser, profilePicture: base64String };
                    updatedUsers[userIndex] = updatedUser;

                    setUsers(updatedUsers);
                    setCurrentUser(updatedUser);
                    localStorage.setItem('artfact_users', JSON.stringify(updatedUsers));
                    localStorage.setItem('artfact_session', JSON.stringify(updatedUser));
                    showToast('Profile picture updated!', 'success');
                }
            };
            reader.readAsDataURL(file);
        }
    };

    const TabButton: React.FC<{tab: Tab, label: string, icon: string, count?: number}> = ({ tab, label, icon, count }) => (
        <button 
            onClick={() => setActiveTab(tab)}
            className={`flex-1 p-3 text-sm font-medium transition-all flex items-center justify-center gap-2 ${activeTab === tab ? 'bg-neon-blue/20 text-neon-blue' : 'text-gray-400 hover:bg-white/5'}`}
        >
            <i className={`fas ${icon}`}></i>
            <span>{label}</span>
            {tab === 'community' && typeof count !== 'undefined' && (
                <span className="bg-neon-purple/80 text-white text-xs font-mono px-2 py-0.5 rounded-full">{count}</span>
            )}
        </button>
    );

    const renderContent = () => {
        switch (activeTab) {
            case 'profile':
                return (
                    <form onSubmit={handleProfileUpdate} className="space-y-6">
                        <div className="flex items-center gap-6">
                            <div className="relative group flex-shrink-0">
                                <img 
                                    src={currentUser.profilePicture || defaultAvatar} 
                                    alt="Profile" 
                                    className="w-24 h-24 rounded-full object-cover border-4 border-neon-purple shadow-lg" 
                                />
                                <button 
                                    type="button"
                                    onClick={() => fileInputRef.current?.click()}
                                    className="absolute inset-0 bg-black/70 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
                                >
                                    <i className="fas fa-camera text-white text-2xl"></i>
                                </button>
                                <input
                                    type="file"
                                    ref={fileInputRef}
                                    onChange={handleProfilePictureChange}
                                    accept="image/png, image/jpeg, image/gif"
                                    className="hidden"
                                />
                            </div>
                            
                            <div className="flex-grow">
                                <label className="block text-gray-400 text-xs uppercase mb-1">Display Name</label>
                                <input type="text" value={displayName} onChange={e => setDisplayName(e.target.value)} className="w-full bg-black/30 border border-gray-700 rounded-lg p-3 text-white focus:border-neon-blue focus:outline-none" />
                            </div>
                        </div>

                        <div>
                            <label className="block text-gray-400 text-xs uppercase mb-1">Email</label>
                            <input type="email" value={currentUser.email} disabled className="w-full bg-black/30 border border-gray-700 rounded-lg p-3 text-gray-500 cursor-not-allowed" />
                        </div>
                        
                        <button type="submit" className="w-full bg-gradient-to-r from-neon-cyan to-neon-blue text-white font-bold py-3 rounded-lg shadow-neon-blue transition-all">
                            SAVE CHANGES
                        </button>
                    </form>
                );
            case 'password':
                return (
                    <form onSubmit={handleUpdatePassword} className="space-y-4">
                        <div>
                            <label className="block text-gray-400 text-xs uppercase mb-1">Current Password</label>
                            <input type="password" value={currentPassword} onChange={e => setCurrentPassword(e.target.value)} required className="w-full bg-black/30 border border-gray-700 rounded-lg p-3 text-white focus:border-neon-blue focus:outline-none" />
                        </div>
                        <div>
                            <label className="block text-gray-400 text-xs uppercase mb-1">New Password</label>
                            <input type="password" value={newPassword} onChange={e => setNewPassword(e.target.value)} required className="w-full bg-black/30 border border-gray-700 rounded-lg p-3 text-white focus:border-neon-purple focus:outline-none" />
                        </div>
                        <button type="submit" className="w-full bg-gradient-to-r from-neon-blue to-neon-purple text-white font-bold py-3 rounded-lg shadow-neon-blue hover:shadow-neon-purple transition-all">
                            UPDATE PASSWORD
                        </button>
                    </form>
                );
            case 'community':
                 return (
                    <div className="max-h-[50vh] overflow-y-auto">
                         {users.length > 0 ? (
                            <ul className="space-y-3">
                                {users.map((user, index) => (
                                    <li key={index} className="bg-black/30 p-3 rounded-lg text-sm text-gray-300 border border-gray-700 flex items-center">
                                        <img src={user.profilePicture || defaultAvatar} alt={user.email} className="w-6 h-6 rounded-full mr-3 object-cover"/>
                                        <span>{user.name || user.email.split('@')[0]} ({user.email})</span>
                                    </li>
                                ))}
                            </ul>
                        ) : (
                            <p className="text-center text-gray-500">No users have registered yet.</p>
                        )}
                    </div>
                 );
        }
    }

    const modalTitles: { [key in Tab]: string } = {
        profile: 'User Profile',
        password: 'Change Password',
        community: 'Community Members'
    }
     const modalIcons: { [key in Tab]: string } = {
        profile: 'fa-id-card',
        password: 'fa-key',
        community: 'fa-users'
    }

    return (
        <div className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4 backdrop-blur-sm animate-fade-in">
            <style>{`
                @keyframes fade-in {
                    from { opacity: 0; transform: scale(0.95); }
                    to { opacity: 1; transform: scale(1); }
                }
                .animate-fade-in { animation: fade-in 0.2s ease-out forwards; }
            `}</style>
            <div className="glass-panel w-full max-w-lg rounded-xl overflow-hidden shadow-2xl border border-gray-700">
                <div className="p-4 border-b border-gray-700 flex justify-between items-center bg-white/5">
                    <h3 className="text-lg font-bold text-white">
                        <i className={`fas ${modalIcons[activeTab]} text-neon-blue mr-2`}></i>
                        {modalTitles[activeTab]}
                        {activeTab === 'community' && <span className="ml-2 text-sm font-normal text-gray-400">({users.length} total)</span>}
                    </h3>
                    <button onClick={onClose} className="text-gray-400 hover:text-white"><i className="fas fa-times"></i></button>
                </div>
                
                <div className="flex border-b border-gray-700">
                    <TabButton tab="profile" label="Profile" icon="fa-user-circle" />
                    <TabButton tab="password" label="Password" icon="fa-key" />
                    {currentUser.isAdmin && <TabButton tab="community" label="Community" icon="fa-users" count={users.length} />}
                </div>
                
                <div className="p-6">
                    {activeTab === 'community' && !currentUser.isAdmin ? (
                        <p className="text-center text-gray-500">Access denied.</p>
                    ) : (
                        renderContent()
                    )}
                </div>
            </div>
        </div>
    );
};

export default SettingsModal;