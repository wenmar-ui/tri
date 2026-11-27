import { useEffect, useRef } from 'react';

export default function MagneticDotGrid() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const mouseRef = useRef({ x: -1000, y: -1000, active: false });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current.x = e.clientX;
      mouseRef.current.y = e.clientY;
      mouseRef.current.active = true;
    };

    const handleMouseLeave = () => {
      mouseRef.current.active = false;
      mouseRef.current.x = -1000;
      mouseRef.current.y = -1000;
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseleave', handleMouseLeave);

    const gridGap = 36;
    const maxRadius = 160; // radius of influence
    const maxPull = 15; // maximum displacement of dot toward mouse
    const baseDotRadius = 1.0;

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      const mouse = mouseRef.current;
      const cols = Math.ceil(width / gridGap) + 1;
      const rows = Math.ceil(height / gridGap) + 1;

      // Draw static/uninfluenced dots in a single batch path
      ctx.beginPath();
      ctx.fillStyle = 'rgba(16, 128, 197, 0.08)'; 

      const influencedDots: Array<{ x: number; y: number; radius: number; opacity: number }> = [];

      for (let c = 0; c < cols; c++) {
        for (let r = 0; r < rows; r++) {
          const originalX = c * gridGap;
          const originalY = r * gridGap;

          let isInfluenced = false;

          if (mouse.active) {
            const dx = mouse.x - originalX;
            const dy = mouse.y - originalY;
            const dist = Math.sqrt(dx * dx + dy * dy);

            if (dist < maxRadius) {
              isInfluenced = true;
              const force = (1 - dist / maxRadius);
              // Quadratic ease-out for natural feel
              const pull = force * force * maxPull;

              const drawX = originalX + (dx / dist) * pull;
              const drawY = originalY + (dy / dist) * pull;
              
              // Closer dots get larger and more visible
              const radius = baseDotRadius + force * 1.5;
              const opacity = 0.08 + force * 0.32;

              influencedDots.push({ x: drawX, y: drawY, radius, opacity });
            }
          }

          if (!isInfluenced) {
            // Draw static dot
            ctx.moveTo(originalX + baseDotRadius, originalY);
            ctx.arc(originalX, originalY, baseDotRadius, 0, Math.PI * 2);
          }
        }
      }
      ctx.fill();

      // Draw influenced dots individually with custom styles
      influencedDots.forEach(dot => {
        ctx.fillStyle = `rgba(16, 128, 197, ${dot.opacity})`;
        ctx.beginPath();
        ctx.arc(dot.x, dot.y, dot.radius, 0, Math.PI * 2);
        ctx.fill();
      });

      animationFrameId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0"
      style={{ opacity: 0.9 }}
    />
  );
}
