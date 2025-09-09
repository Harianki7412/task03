import React, { useRef, useEffect, useState } from 'react';

function Hero() {
  const headingRef = useRef(null);
  const subHeadingRef = useRef(null);
  const svgRef = useRef(null);
  const [gsapLoaded, setGsapLoaded] = useState(false);

  // Define dot colors
  const objectColors = ["#E9D5FF", "#B0A8F2", "#8A84FF", "#5F50A8", "#FFFFFF"];

  // Define the target points for the geometric shape
  const geometricPoints = React.useMemo(() => {
    // This is a simplified representation of the complex shape in the image.
    // We'll create a main outer polygon and an inner "face" structure.
    const points = [];
    const centerX = 200;
    const centerY = 200;
    const outerRadius = 150;
    const innerRadius = 70;
    const faceScale = 0.5;

    // Outer polygon points
    const outerPointsCount = 20;
    for (let i = 0; i < outerPointsCount; i++) {
      const angle = (i / outerPointsCount) * 2 * Math.PI;
      points.push({
        x: centerX + outerRadius * Math.cos(angle),
        y: centerY + outerRadius * Math.sin(angle),
        color: objectColors[i % objectColors.length],
      });
    }

    // Inner "face" points
    const facePoints = [
      { x: 0, y: -100 }, // Top point
      { x: -50, y: -50 }, // Left eye
      { x: 50, y: -50 }, // Right eye
      { x: -25, y: 0 }, // Left cheek
      { x: 25, y: 0 }, // Right cheek
      { x: 0, y: 50 }, // Chin
    ].map(p => ({
      x: centerX + p.x * faceScale,
      y: centerY + p.y * faceScale,
      color: "#FFFFFF"
    }));
    points.push(...facePoints);

    // Initial random positions for all dots
    const initialDots = points.map(p => ({
      ...p,
      initialX: Math.random() * 400,
      initialY: Math.random() * 400,
    }));

    return initialDots;
  }, []);

  // Define the paths for the dotted lines
  const pathData = React.useMemo(() => {
    // Connect the outer polygon points
    let outerPath = `M ${geometricPoints[0].x},${geometricPoints[0].y}`;
    for (let i = 1; i < 20; i++) {
      outerPath += ` L ${geometricPoints[i].x},${geometricPoints[i].y}`;
    }
    outerPath += ` Z`;
    
    // Connect the inner "face" points
    const facePath = `M ${geometricPoints[20].x},${geometricPoints[20].y} L ${geometricPoints[21].x},${geometricPoints[21].y} L ${geometricPoints[22].x},${geometricPoints[22].y} L ${geometricPoints[20].x},${geometricPoints[20].y} L ${geometricPoints[23].x},${geometricPoints[23].y} L ${geometricPoints[24].x},${geometricPoints[24].y} L ${geometricPoints[25].x},${geometricPoints[25].y}`;

    return [outerPath, facePath];
  }, [geometricPoints]);


  useEffect(() => {
    // Load GSAP dynamically
    const loadGSAP = () => {
      const script = document.createElement('script');
      script.src = "https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js";
      script.onload = () => {
        const scrollTriggerScript = document.createElement('script');
        scrollTriggerScript.src = "https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/ScrollTrigger.min.js";
        scrollTriggerScript.onload = () => {
          if (window.gsap && window.ScrollTrigger) {
            window.gsap.registerPlugin(window.ScrollTrigger);
            setGsapLoaded(true);
          }
        };
        document.head.appendChild(scrollTriggerScript);
      };
      document.head.appendChild(script);
    };

    if (!window.gsap) {
      loadGSAP();
    } else {
      setGsapLoaded(true);
    }
  }, []);

  useEffect(() => {
    if (!gsapLoaded || !headingRef.current || !subHeadingRef.current || !svgRef.current) return;

    // Main animation timeline
    const mainTl = window.gsap.timeline({ defaults: { ease: "power2.out" } });
    
    const dots = svgRef.current.querySelectorAll('.animated-dot');
    const paths = svgRef.current.querySelectorAll('.dotted-line');

    // Initial text fade-in
    mainTl.from(headingRef.current, { opacity: 0, y: 50, duration: 1 })
      .from(subHeadingRef.current, { opacity: 0, y: 50, duration: 1 }, "-=0.5");

    // Phase 1: Dots converge to form the geometric shape
    mainTl.from(dots, {
      x: (i) => geometricPoints[i].initialX,
      y: (i) => geometricPoints[i].initialY,
      opacity: 0,
      scale: 0.2,
      stagger: 0.03,
      duration: 2,
      ease: "power3.out"
    });

    // Phase 2: Dotted lines are revealed
    paths.forEach(path => {
      const length = path.getTotalLength();
      window.gsap.set(path, { strokeDasharray: length, strokeDashoffset: length, opacity: 1 });
      mainTl.to(path, {
        strokeDashoffset: 0,
        duration: 1.5,
        ease: "power2.out"
      }, "-=1.0"); // Start slightly before dots finish to create a fluid transition
    });

    // Phase 3: Subtle loop animation on the entire structure
    mainTl.to(svgRef.current, {
      rotation: 2,
      scale: 1.02,
      transformOrigin: "center center",
      duration: 3,
      ease: "sine.inOut",
      repeat: -1,
      yoyo: true
    });

  }, [gsapLoaded, geometricPoints, pathData]);

  return (
    <div className="flex flex-col md:flex-row justify-center items-center py-20 px-4 md:px-12 min-h-screen bg-gradient-to-br from-black to-blue-800 dark:from-gray-950 dark:to-purple-950 transition-colors duration-500 relative overflow-hidden">
      {/* SVG Container */}
      <div className="relative w-full md:w-1/2 flex justify-center items-center mb-10 md:mb-0 min-h-[400px]">
        <svg ref={svgRef} className="w-full h-auto max-w-[400px] absolute" viewBox="0 0 400 400">
          {/* Dotted lines (initially hidden) */}
          {pathData.map((d, i) => (
            <path
              key={`line-${i}`}
              d={d}
              stroke="#FFFFFF"
              strokeDasharray="4, 4"
              strokeWidth="1"
              fill="none"
              opacity="0"
              className="dotted-line"
            />
          ))}
          {/* The dots */}
          <g>
            {geometricPoints.map((point, i) => (
              <circle
                key={`dot-${i}`}
                cx={point.x}
                cy={point.y}
                r={2}
                fill={point.color}
                className="animated-dot"
              />
            ))}
          </g>
        </svg>
      </div>

      {/* Text Content */}
      <div className="flex flex-col items-center md:items-start text-center md:text-left w-full md:w-1/2 z-10 px-6 py-8 md:p-12">
        <h1 ref={headingRef} className="text-4xl sm:text-5xl md:text-7xl font-bold leading-tight text-textLight dark:text-textDark mb-4 md:mb-6">
          <span className="text-purple-600 dark:text-purple-400">Design</span><br />
          <span className="text-violet-600 dark:text-violet-400">Transform</span><br />
          <span className="text-indigo-600 dark:text-indigo-400">Accelerate</span>
        </h1>
        <p ref={subHeadingRef} className="text-lg md:text-2xl mt-4 text-gray-600 dark:text-gray-300 max-w-lg">
          Redefining user experiences through Behavioural Science & AI
        </p>
      </div>
    </div>
  );
}

export default Hero;