
import React, { useState, FormEvent } from 'react';
import type { User } from '../types';
import AdsBanner from './AdsBanner';
import { simpleHash } from '../services/authService';

interface AuthScreenProps {
    users: User[];
    setUsers: React.Dispatch<React.SetStateAction<User[]>>;
    onLogin: (user: User) => void;
    showToast: (message: string, type: 'info' | 'success' | 'error') => void;
    adsVisible: boolean;
}

const AuthScreen: React.FC<AuthScreenProps> = ({ users, setUsers, onLogin, showToast, adsVisible }) => {
    const [authMode, setAuthMode] = useState<'login' | 'signup' | 'reset'>('login');
    
    // Form states
    const [loginEmail, setLoginEmail] = useState('');
    const [loginPass, setLoginPass] = useState('');
    const [signupEmail, setSignupEmail] = useState('');
    const [signupPass, setSignupPass] = useState('');
    const [resetEmail, setResetEmail] = useState('');
    const [resetPass, setResetPass] = useState('');

    const switchAuth = (mode: 'login' | 'signup' | 'reset') => {
        setAuthMode(mode);
    };

    const handleLogin = async (e: FormEvent) => {
        e.preventDefault();
        const user = users.find(u => u.email === loginEmail);
        if (user) {
            const passHash = await simpleHash(loginPass);
            if (user.passwordHash === passHash) {
                onLogin(user);
            } else {
                showToast('Invalid credentials. Please try again.', 'error');
            }
        } else {
            showToast('User not found. Please sign up.', 'error');
        }
    };

    const handleSignup = async (e: FormEvent) => {
        e.preventDefault();
        if (users.some(u => u.email === signupEmail)) {
            showToast('An account with this email already exists.', 'error');
            return;
        }
        const passwordHash = await simpleHash(signupPass);
        const newUser: User = { 
            email: signupEmail, 
            passwordHash,
            name: signupEmail.split('@')[0]
        };
        const updatedUsers = [...users, newUser];
        setUsers(updatedUsers);
        localStorage.setItem('artfact_users', JSON.stringify(updatedUsers));
        showToast('Account created! Please log in.', 'success');
        setAuthMode('login');
        setSignupEmail('');
        setSignupPass('');
    };
    
    const handleResetPassword = async (e: FormEvent) => {
        e.preventDefault();
        const userIndex = users.findIndex(u => u.email === resetEmail);
        if (userIndex === -1) {
            showToast('No account found with this email.', 'error');
            return;
        }
        const newPasswordHash = await simpleHash(resetPass);
        const updatedUsers = [...users];
        updatedUsers[userIndex].passwordHash = newPasswordHash;
        setUsers(updatedUsers);
        localStorage.setItem('artfact_users', JSON.stringify(updatedUsers));
        showToast('Password has been updated successfully.', 'success');
        setAuthMode('login');
        setResetEmail('');
        setResetPass('');
    };

    return (
        <div className="min-h-screen flex items-center justify-center p-4">
            <div className="glass-panel w-full max-w-md p-8 rounded-2xl shadow-2xl relative overflow-hidden">
                <div className="absolute -top-10 -right-10 w-32 h-32 bg-neon-purple opacity-20 blur-3xl rounded-full"></div>
                <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-neon-blue opacity-20 blur-3xl rounded-full"></div>

                <div className="text-center mb-8">
                    <h2 className="text-3xl font-bold text-white mb-2">Welcome to Artfact AI</h2>
                </div>

                {authMode !== 'reset' && (
                    <div className="flex mb-6 border-b border-gray-700">
                        <button onClick={() => switchAuth('login')} className={`flex-1 pb-2 transition-colors ${authMode === 'login' ? 'text-neon-blue border-b-2 border-neon-blue' : 'text-gray-500 hover:text-white'}`}>Login</button>
                        <button onClick={() => switchAuth('signup')} className={`flex-1 pb-2 transition-colors ${authMode === 'signup' ? 'text-neon-purple border-b-2 border-neon-purple' : 'text-gray-500 hover:text-white'}`}>Sign Up</button>
                    </div>
                )}

                {authMode === 'login' && (
                    <form className="space-y-4" onSubmit={handleLogin}>
                         <div>
                            <label className="block text-gray-400 text-xs uppercase mb-1">Email ID</label>
                            <input type="email" value={loginEmail} onChange={e => setLoginEmail(e.target.value)} required className="w-full bg-black/30 border border-gray-700 rounded-lg p-3 text-white focus:border-neon-blue focus:outline-none focus:ring-1 focus:ring-neon-blue transition-all" placeholder="user@example.com" />
                        </div>
                        <div>
                            <label className="block text-gray-400 text-xs uppercase mb-1">Password</label>
                            <input type="password" value={loginPass} onChange={e => setLoginPass(e.target.value)} required className="w-full bg-black/30 border border-gray-700 rounded-lg p-3 text-white focus:border-neon-blue focus:outline-none" placeholder="••••••••" />
                            <div className="text-right mt-1">
                                <button type="button" onClick={() => switchAuth('reset')} className="text-xs text-neon-cyan hover:text-white transition-colors">Forgot Password?</button>
                            </div>
                        </div>
                        <button type="submit" className="w-full bg-gradient-to-r from-neon-blue to-neon-purple text-white font-bold py-3 rounded-lg shadow-neon-blue hover:shadow-neon-purple transition-all transform hover:scale-[1.02]">
                            ENTER SYSTEM
                        </button>
                    </form>
                )}

                {authMode === 'signup' && (
                     <form className="space-y-4" onSubmit={handleSignup}>
                        <div>
                            <label className="block text-gray-400 text-xs uppercase mb-1">Email ID</label>
                            <input type="email" value={signupEmail} onChange={e => setSignupEmail(e.target.value)} required className="w-full bg-black/30 border border-gray-700 rounded-lg p-3 text-white focus:border-neon-purple focus:outline-none" placeholder="user@example.com" />
                        </div>
                        <div>
                            <label className="block text-gray-400 text-xs uppercase mb-1">Set Password</label>
                            <input type="password" value={signupPass} onChange={e => setSignupPass(e.target.value)} required className="w-full bg-black/30 border border-gray-700 rounded-lg p-3 text-white focus:border-neon-purple focus:outline-none" placeholder="••••••••" />
                        </div>
                        <button type="submit" className="w-full bg-gradient-to-r from-neon-purple to-pink-600 text-white font-bold py-3 rounded-lg shadow-neon-purple hover:shadow-lg transition-all transform hover:scale-[1.02]">
                            CREATE ACCOUNT
                        </button>
                    </form>
                )}

                {authMode === 'reset' && (
                    <form className="space-y-4" onSubmit={handleResetPassword}>
                        <div className="text-center mb-4">
                            <h3 className="text-white font-bold">Reset Password</h3>
                            <p className="text-xs text-gray-500">Enter your email to reset access</p>
                        </div>
                        <div>
                            <label className="block text-gray-400 text-xs uppercase mb-1">Email ID</label>
                            <input type="email" value={resetEmail} onChange={e => setResetEmail(e.target.value)} required className="w-full bg-black/30 border border-gray-700 rounded-lg p-3 text-white focus:border-neon-blue focus:outline-none" placeholder="user@example.com" />
                        </div>
                        <div>
                            <label className="block text-gray-400 text-xs uppercase mb-1">New Password</label>
                            <input type="password" value={resetPass} onChange={e => setResetPass(e.target.value)} required className="w-full bg-black/30 border border-gray-700 rounded-lg p-3 text-white focus:border-neon-blue focus:outline-none" placeholder="New Password" />
                        </div>
                        <button type="submit" className="w-full bg-gradient-to-r from-neon-cyan to-blue-600 text-white font-bold py-3 rounded-lg shadow-neon-blue hover:shadow-lg transition-all transform hover:scale-[1.02]">
                            UPDATE PASSWORD
                        </button>
                        <button type="button" onClick={() => switchAuth('login')} className="w-full text-sm text-gray-400 hover:text-white py-2">
                            Back to Login
                        </button>
                    </form>
                )}
                
                {adsVisible && <div className="mt-8">
                    <AdsBanner adSlot="1075069948" />
                </div>}
            </div>
        </div>
    );
};

export default AuthScreen;