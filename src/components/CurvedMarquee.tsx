import { useEffect, useState, useRef } from 'react';

export default function CurvedMarquee() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(0);

  useEffect(() => {
    const resizeObserver = new ResizeObserver(entries => {
      if (entries[0]) {
        setWidth(entries[0].contentRect.width);
      }
    });

    if (containerRef.current) {
      resizeObserver.observe(containerRef.current);
    }

    return () => resizeObserver.disconnect();
  }, []);

  // Determine radius based on tailwind breakpoints
  // rounded-b-[5rem] (80px), sm:rounded-b-[8rem] (128px), lg:rounded-b-[10rem] (160px)
  let R = 80;
  if (typeof window !== 'undefined') {
    if (window.innerWidth >= 1024) R = 160;
    else if (window.innerWidth >= 640) R = 128;
  }

  // Draw the path:
  // The hero section curve starts R pixels above the bottom.
  // We place the SVG such that its top (y=0) aligns with the start of the curve.
  const shift = 20; 
  const outerR = R + shift;
  
  // Start slightly off-screen left (-shift, 0)
  // Curve down to (R, R + shift)
  // Straight across to (width - R, R + shift)
  // Curve up to off-screen right (width + shift, 0)
  const pathData = width > 0 
    ? `M ${-shift},0 A ${outerR},${outerR} 0 0,0 ${R},${R + shift} L ${width - R},${R + shift} A ${outerR},${outerR} 0 0,0 ${width + shift},0`
    : '';

  const baseText = "INDEPENDENT EDUCATION • TRUSTED BY THOUSANDS • FOCUSED ON YOUR FUTURE • ";
  
  // To ensure it covers the whole screen even on ultrawide, we repeat the text
  const repeatedText = baseText.repeat(4);

  const measureRef = useRef<SVGTextElement>(null);
  const path1Ref = useRef<SVGTextPathElement>(null);
  const path2Ref = useRef<SVGTextPathElement>(null);

  useEffect(() => {
    if (!measureRef.current || !path1Ref.current || !path2Ref.current || width === 0) return;

    // Get the exact width of the repeated text block
    const textWidth = measureRef.current.getComputedTextLength();
    
    let offset = 0;
    const speed = 1.5; // scrolling speed in pixels per frame
    let animationFrameId: number;

    const animate = () => {
      offset -= speed;
      // When the first block scrolls completely out of view, reset it
      if (offset <= -textWidth) {
        offset += textWidth;
      }

      if (path1Ref.current) {
        path1Ref.current.setAttribute('startOffset', `${offset}`);
      }
      if (path2Ref.current) {
        // The second block follows exactly behind the first
        path2Ref.current.setAttribute('startOffset', `${offset + textWidth}`);
      }

      animationFrameId = requestAnimationFrame(animate);
    };

    animationFrameId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrameId);
  }, [width]);

  return (
    <div ref={containerRef} className="w-full relative z-20 pointer-events-none" style={{ marginTop: -R }}>
      <svg width="100%" height={R + shift + 40} className="overflow-visible block">
        <defs>
          <path id="marquee-curve" d={pathData} fill="none" stroke="none" />
        </defs>
        {/* Invisible text used only to accurately measure pixel width of the string */}
        <text ref={measureRef} className="text-black font-bold text-[14px] sm:text-[16px] tracking-[0.3em] uppercase opacity-0" fill="currentColor">
          {repeatedText}
        </text>

        {width > 0 && (
          <text className="text-black font-bold text-[14px] sm:text-[16px] tracking-[0.3em] uppercase" fill="currentColor">
            <textPath ref={path1Ref} href="#marquee-curve" startOffset="0">
              {repeatedText}
            </textPath>
            <textPath ref={path2Ref} href="#marquee-curve" startOffset="0">
              {repeatedText}
            </textPath>
          </text>
        )}
      </svg>
    </div>
  );
}
