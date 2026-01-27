import React from 'react';

const SplashScreen: React.FC = () => {
    const title = "Artfact AI";

    return (
        <div className="fixed inset-0 z-50 flex justify-center items-center overflow-hidden">
            <div className="relative text-center">
                 <h1 className="text-5xl md:text-7xl font-bold tracking-widest text-white uppercase">
                    {title.split('').map((char, index) => (
                        <span 
                            key={index}
                            className="animate-text-focus-in"
                            style={{
                                display: 'inline-block', // necessary for transform
                                animationDelay: `${index * 0.08}s`,
                                textShadow: '0 0 10px #00ccff, 0 0 20px #00ccff66'
                            }}
                        >
                            {char === ' ' ? '\u00A0' : char}
                        </span>
                    ))}
                </h1>
            </div>
        </div>
    );
};

export default SplashScreen;