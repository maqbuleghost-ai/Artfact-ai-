

import React from 'react';
import type { User } from '../types';
import { defaultAvatar } from '../assets/default-avatar';

interface NavbarProps {
    onLogout: () => void;
    onOpenPasswordSettings: () => void;
    onOpenProfileSettings: () => void;
    currentUser: User;
    onOpenAdminPanel: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ onLogout, onOpenPasswordSettings, onOpenProfileSettings, currentUser, onOpenAdminPanel }) => {
    const displayName = currentUser.name || currentUser.email.split('@')[0];
    
    return (
        <nav className="glass-panel border-b border-white/10 sticky top-0 z-40">
            <div className="max-w-7xl mx-auto px-4 py-3 flex justify-between items-center">
                <div className="flex items-center gap-3">
                    <button onClick={onOpenProfileSettings} className="rounded-full focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-neon-dark focus:ring-neon-blue transition" title="Change Profile Picture">
                      <img 
                        src={currentUser.profilePicture || defaultAvatar}
                        alt="User Avatar"
                        className="w-9 h-9 rounded-full object-cover bg-neon-dark border-2 border-neon-blue"
                      />
                    </button>
                    <div>
                        <span className="font-bold text-md leading-tight text-white capitalize">{displayName}</span>
                        <p className="text-xs text-gray-400 leading-tight">{currentUser.email}</p>
                    </div>
                </div>
                
                <div className="flex items-center gap-4">
                     {currentUser.isAdmin && (
                        <button onClick={onOpenAdminPanel} className="text-neon-cyan hover:text-white transition" title="Admin Panel">
                            <i className="fas fa-user-shield fa-lg"></i>
                        </button>
                    )}
                    <button onClick={onOpenPasswordSettings} className="text-gray-400 hover:text-white transition" title="Change Password">
                        <i className="fas fa-key fa-lg"></i>
                    </button>
                    <button onClick={onLogout} className="text-gray-400 hover:text-white transition" title="Logout">
                        <i className="fas fa-sign-out-alt fa-lg"></i>
                    </button>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;