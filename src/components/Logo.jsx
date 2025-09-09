import React, { useRef, useEffect, useState } from 'react';

const clientLogos = [
    'https://via.placeholder.com/150/0000FF/FFFFFF?text=Logo+1',
    'https://via.placeholder.com/150/FF0000/FFFFFF?text=Logo+2',
    'https://via.placeholder.com/150/00FF00/FFFFFF?text=Logo+3',
    'https://via.placeholder.com/150/FFFF00/000000?text=Logo+4',
    'https://via.placeholder.com/150/800080/FFFFFF?text=Logo+5',
    'https://via.placeholder.com/150/FFA500/000000?text=Logo+6',
    'https://via.placeholder.com/150/008080/FFFFFF?text=Logo+7',
];
function Logo() {
    const innerRef = useRef(null);
    const animationFrameRef = useRef(null);
    const [isHovered, setIsHovered] = useState(false);

    useEffect(() => {
        const inner = innerRef.current;
        if (!inner) return;

        let translateX = 0;
        const scrollSpeed = 5.5;

        const animateScroll = () => {
            if (!isHovered) {
                translateX -= scrollSpeed;
                const totalWidth = inner.scrollWidth / 2;
                if (Math.abs(translateX) >= totalWidth) {
                    translateX = 0;
                }
                inner.style.transform = `translateX(${translateX}px)`;
            }
            animationFrameRef.current = requestAnimationFrame(animateScroll);
        };

        animationFrameRef.current = requestAnimationFrame(animateScroll);

        return () => {
            cancelAnimationFrame(animationFrameRef.current);
        };
    }, [isHovered]);

    const handleMouseEnter = () => {
        setIsHovered(true);
    };

    const handleMouseLeave = () => {
        setIsHovered(false);
    };
    return (
        <div
            className="w-auto py-12 overflow-hidden bg-white dark:bg-gray-800"
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
        >
            
            {/* The inner container is now a single, long flex item */}
            <div
                ref={innerRef}
                className="flex items-center space-x-8 w-fit min-w-[200%] md:min-w-[150%] lg:min-w-[120%]"
            >
                {/* Render the first set of logos */}
                {clientLogos.map((logo, index) => (
                    <div key={`logo-1-${index}`} className="flex-shrink-0 w-40">
                        <img
                            src={logo}
                            alt={`Client Logo ${index + 1}`}
                            className="w-full h-auto opacity-70 hover:opacity-100 transition-opacity"
                        />
                    </div>
                ))}
                {/* Render the second set of logos to create the seamless loop */}
                {clientLogos.map((logo, index) => (
                    <div key={`logo-2-${index}`} className="flex-shrink-0 w-40">
                        <img
                            src={logo}
                            alt={`Client Logo ${index + 1}`}
                            className="w-full h-auto opacity-70 hover:opacity-100 transition-opacity"
                        />
                    </div>
                ))}
            </div>
        </div>
    )
}

export default Logo
