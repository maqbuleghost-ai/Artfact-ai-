
import React, { useState, useEffect } from 'react';
import AdsBanner from '../AdsBanner';

interface InterstitialAdModalProps {
    onClose: () => void;
}

const COUNTDOWN_SECONDS = 5;

const InterstitialAdModal: React.FC<InterstitialAdModalProps> = ({ onClose }) => {
    const [countdown, setCountdown] = useState(COUNTDOWN_SECONDS);

    useEffect(() => {
        const timer = setInterval(() => {
            setCountdown(prev => (prev > 0 ? prev - 1 : 0));
        }, 1000);
        return () => clearInterval(timer);
    }, []);

    return (
        <div className="fixed inset-0 z-50 bg-neon-dark flex items-center justify-center p-4 animate-fade-in">
            <div className="glass-panel w-full max-w-md rounded-xl shadow-2xl border border-gray-700 flex flex-col">
                <div className="p-4 border-b border-gray-700 flex justify-between items-center bg-white/5">
                    <h3 className="text-lg font-bold text-white">
                        <i className="fas fa-ad text-neon-blue mr-2"></i>
                        Advertisement
                    </h3>
                </div>
                <div className="p-6 flex-grow flex items-center justify-center">
                   <AdsBanner adSlot="9999888877" />
                </div>
                 <div className="p-4 bg-black/20 border-t border-gray-700">
                    <button 
                        onClick={onClose}
                        disabled={countdown > 0}
                        className="w-full bg-gradient-to-r from-neon-cyan to-neon-blue text-white font-bold py-3 rounded-lg shadow-neon-blue transition-all disabled:opacity-50 disabled:cursor-wait"
                    >
                        {countdown > 0 ? `Please wait ${countdown}s...` : 'Continue to App'}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default InterstitialAdModal;
