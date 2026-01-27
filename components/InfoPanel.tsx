
import React from 'react';
import AdsBanner from './AdsBanner';

interface InfoPanelProps {
    adsVisible: boolean;
}

const InfoPanel: React.FC<InfoPanelProps> = ({ adsVisible }) => {
    return (
        <div className="space-y-4">
            <div className="glass-panel p-4 rounded-xl bg-neon-dark/50 border border-white/5">
                <h3 className="text-neon-cyan text-xs font-bold uppercase mb-2 tracking-wider"><i className="fas fa-info-circle mr-2"></i>Info</h3>
                <div className="text-xs text-gray-400 space-y-1">
                    <p>* Generates 4 images per prompt.</p>
                    <p>* All generated images are watermark-free.</p>
                </div>
            </div>
            {adsVisible && <AdsBanner adSlot="5038365680" />}
        </div>
    );
};

export default InfoPanel;