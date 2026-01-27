
import React, { useEffect, useState } from 'react';
import type { ToastState } from '../types';

interface ToastProps extends ToastState {
  onDismiss: () => void;
}

const toastConfig = {
    info: {
        icon: 'fa-shield-alt',
        color: 'border-neon-blue',
        shadow: 'shadow-neon-blue',
        titleColor: 'text-neon-cyan',
        title: 'System Alert'
    },
    success: {
        icon: 'fa-check-circle',
        color: 'border-green-400',
        shadow: 'shadow-lg shadow-green-500/30',
        titleColor: 'text-green-300',
        title: 'Success'
    },
    error: {
        icon: 'fa-exclamation-triangle',
        color: 'border-neon-alert',
        shadow: 'shadow-neon-alert',
        titleColor: 'text-red-400',
        title: 'Error'
    }
};

const Toast: React.FC<ToastProps> = ({ show, message, type, onDismiss }) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (show) {
      setIsVisible(true);
      const timer = setTimeout(() => {
        setIsVisible(false);
        // Allow time for fade-out animation before full dismissal
        setTimeout(onDismiss, 300);
      }, 3500);
      return () => clearTimeout(timer);
    } else {
        setIsVisible(false);
    }
  }, [show, onDismiss]);

  const config = toastConfig[type];

  return (
    <div className={`fixed top-5 right-5 z-50 transition-all duration-300 max-w-xs md:max-w-sm ${isVisible ? 'translate-x-0 opacity-100' : 'translate-x-full opacity-0'} pointer-events-auto`}>
        <div className={`glass-panel border-l-4 px-4 py-3 rounded ${config.shadow} ${config.color} flex items-start gap-3`}>
            <i className={`fas ${config.icon} ${config.titleColor} mt-1`}></i>
            <div>
                <h4 className={`text-xs font-bold uppercase tracking-wider mb-0.5 ${config.titleColor}`}>{config.title}</h4>
                <span className="text-sm font-medium text-white leading-tight">{message}</span>
            </div>
        </div>
    </div>
  );
};

export default Toast;
