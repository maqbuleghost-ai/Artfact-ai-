
import React, { useState } from 'react';
import type { AspectRatio } from '../types';
import { styleIcons } from '../assets/style-icons';

interface ControlsPanelProps {
    onGenerate: (prompt: string, style: string, ratio: AspectRatio) => void;
    isGenerating: boolean;
}

const styleOptions = [
    { name: 'realistic', label: 'Realistic', icon: styleIcons.realistic },
    { name: 'anime', label: 'Anime', icon: styleIcons.anime },
    { name: '3d', label: '3D Render', icon: styleIcons['3d'] },
    { name: 'cyberpunk', label: 'Cyberpunk', icon: styleIcons.cyberpunk },
    { name: 'fantasy', label: 'Fantasy', icon: styleIcons.fantasy },
];

// FIX: Changed JSX.Element to React.ReactNode to explicitly use the type from the React import, resolving the "Cannot find namespace 'JSX'" error.
const ratioOptions: { value: AspectRatio; label: string; icon: React.ReactNode }[] = [
    { value: '1:1', label: 'Square', icon: <svg viewBox="0 0 24 24" className="w-5 h-5"><rect x="3" y="3" width="18" height="18" rx="2"></rect></svg> },
    { value: '9:16', label: 'Portrait', icon: <svg viewBox="0 0 24 24" className="w-5 h-5"><rect x="6" y="2" width="12" height="20" rx="2"></rect></svg> },
    { value: '16:9', label: 'Landscape', icon: <svg viewBox="0 0 24 24" className="w-5 h-5"><rect x="2" y="6" width="20" height="12" rx="2"></rect></svg> },
];


const ControlsPanel: React.FC<ControlsPanelProps> = ({ onGenerate, isGenerating }) => {
    const [prompt, setPrompt] = useState('');
    const [style, setStyle] = useState('realistic');
    const [ratio, setRatio] = useState<AspectRatio>('1:1');

    const handleGenerateClick = () => {
        onGenerate(prompt, style, ratio);
    };

    return (
        <div className="glass-panel p-5 rounded-xl border-l-2 border-neon-purple flex flex-col">
            <style>{`
                .style-scrollbar::-webkit-scrollbar { height: 4px; }
                .style-scrollbar::-webkit-scrollbar-track { background: transparent; }
                .style-scrollbar::-webkit-scrollbar-thumb { background: #333; border-radius: 2px; }
                .style-scrollbar::-webkit-scrollbar-thumb:hover { background: #00ccff; }
            `}</style>

            <h3 className="text-neon-cyan text-sm font-bold uppercase mb-3"><i className="fas fa-magic mr-2"></i>Create Artwork</h3>
            
            <textarea 
                id="prompt-input" 
                className="w-full bg-black/40 border border-gray-700 rounded-lg p-3 text-white focus:border-neon-purple focus:outline-none resize-none mb-4 flex-grow min-h-[120px]" 
                placeholder="Describe your imagination... (e.g., A futuristic cyberpunk city with neon rain)"
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                disabled={isGenerating}
            ></textarea>
            
            {/* New Style Selector */}
            <div className="mb-4">
                 <label className="text-xs text-gray-400 block mb-2">Style</label>
                 <div className="flex overflow-x-auto space-x-2 pb-2 -mx-1 px-1 style-scrollbar">
                    {styleOptions.map(opt => (
                        <button
                            key={opt.name}
                            onClick={() => setStyle(opt.name)}
                            disabled={isGenerating}
                            className={`flex-shrink-0 w-24 h-24 p-2 flex flex-col items-center justify-center rounded-lg border-2 transition-all duration-200 transform hover:scale-105 ${style === opt.name ? 'border-neon-purple bg-neon-purple/20 shadow-neon-purple' : 'border-gray-700 bg-black/40'}`}
                        >
                            <img src={opt.icon} alt={opt.label} className="w-8 h-8 mb-2" />
                            <span className={`text-xs font-semibold ${style === opt.name ? 'text-white' : 'text-gray-400'}`}>{opt.label}</span>
                        </button>
                    ))}
                 </div>
            </div>

            {/* New Aspect Ratio Selector */}
            <div className="mb-4">
                <label className="text-xs text-gray-400 block mb-2">Aspect Ratio</label>
                <div className="grid grid-cols-3 gap-2">
                    {ratioOptions.map(opt => (
                        <button
                            key={opt.value}
                            onClick={() => setRatio(opt.value)}
                            disabled={isGenerating}
                            className={`p-3 flex flex-col items-center justify-center rounded-lg border-2 transition-all ${ratio === opt.value ? 'border-neon-blue bg-neon-blue/20 text-white' : 'border-gray-700 bg-black/40 text-gray-400 hover:border-gray-500'}`}
                            title={opt.label}
                        >
                            <span className="fill-current">{opt.icon}</span>
                            <span className="text-xs mt-1">{opt.value}</span>
                        </button>
                    ))}
                </div>
            </div>

            <button 
                onClick={handleGenerateClick} 
                id="gen-btn" 
                disabled={isGenerating}
                className="w-full relative overflow-hidden group bg-gradient-to-r from-neon-purple to-blue-600 p-3.5 rounded-lg font-bold shadow-neon-purple transition-all hover:scale-[1.01] disabled:opacity-50 disabled:cursor-not-allowed"
            >
                <span className="relative z-10 flex items-center justify-center gap-2">
                    {isGenerating ? (
                        <>
                            <i className="fas fa-spinner fa-spin"></i> GENERATING...
                        </>
                    ) : (
                        <>
                           <i className="fas fa-bolt"></i> GENERATE
                        </>
                    )}
                </span>
                {!isGenerating && <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>}
            </button>
        </div>
    );
};

export default ControlsPanel;
