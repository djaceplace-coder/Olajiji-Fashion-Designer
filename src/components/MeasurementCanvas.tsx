import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';

export default function MeasurementCanvas() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"]
  });

  // Calculate drawing paths based on scroll
  const path1 = useTransform(scrollYProgress, [0, 0.3], [0, 1]);
  const path2 = useTransform(scrollYProgress, [0.3, 0.6], [0, 1]);
  const path3 = useTransform(scrollYProgress, [0.6, 0.9], [0, 1]);

  // Opacities for instructions
  const text1 = useTransform(scrollYProgress, [0.1, 0.2, 0.3, 0.4], [0, 1, 1, 0]);
  const text2 = useTransform(scrollYProgress, [0.4, 0.5, 0.6, 0.7], [0, 1, 1, 0]);
  const text3 = useTransform(scrollYProgress, [0.7, 0.8, 0.9, 1], [0, 1, 1, 0.5]);

  return (
    <section ref={containerRef} className="relative h-[300vh] bg-indigo text-ivory">
      <div className="sticky top-0 h-screen w-full flex flex-col md:flex-row items-center justify-center overflow-hidden">
        
        {/* Text Instructions */}
        <div className="w-full md:w-1/2 flex items-center justify-center p-8 md:p-24 relative h-1/2 md:h-full">
          <motion.div style={{ opacity: text1 }} className="absolute inset-0 flex flex-col justify-center items-center md:items-start text-center md:text-left px-8 md:px-24">
            <span className="text-terracotta font-serif italic text-2xl mb-2">Step 01</span>
            <h3 className="text-4xl md:text-6xl font-serif mb-4">The Shoulders</h3>
            <p className="text-ivory/70 font-sans max-w-sm text-lg leading-relaxed">Measure from the edge of one shoulder across the back to the same point on the other shoulder. Keep the tape flat.</p>
          </motion.div>
          
          <motion.div style={{ opacity: text2 }} className="absolute inset-0 flex flex-col justify-center items-center md:items-start text-center md:text-left px-8 md:px-24 pointer-events-none">
            <span className="text-terracotta font-serif italic text-2xl mb-2">Step 02</span>
            <h3 className="text-4xl md:text-6xl font-serif mb-4">The Chest</h3>
            <p className="text-ivory/70 font-sans max-w-sm text-lg leading-relaxed">Wrap the tape under your armpits, around the fullest part of your chest. Breathe naturally.</p>
          </motion.div>
          
          <motion.div style={{ opacity: text3 }} className="absolute inset-0 flex flex-col justify-center items-center md:items-start text-center md:text-left px-8 md:px-24 pointer-events-none">
            <span className="text-terracotta font-serif italic text-2xl mb-2">Step 03</span>
            <h3 className="text-4xl md:text-6xl font-serif mb-4">The Length</h3>
            <p className="text-ivory/70 font-sans max-w-sm text-lg leading-relaxed">From the base of the back of your neck, down to where you want the garment to end.</p>
          </motion.div>
        </div>

        {/* SVG Canvas */}
        <div className="w-full md:w-1/2 h-1/2 md:h-full flex items-center justify-center p-8 border-t md:border-t-0 md:border-l border-ivory/10">
          <div className="relative w-full max-w-sm aspect-[3/4]">
            {/* Abstract Mannequin Background */}
            <svg viewBox="0 0 400 600" className="w-full h-full opacity-20">
              <path d="M150 100 C150 70, 250 70, 250 100 C270 120, 300 130, 320 150 L350 250 L300 280 L280 400 L280 550 L220 550 L220 300 L180 300 L180 550 L120 550 L120 400 L100 280 L50 250 L80 150 C100 130, 130 120, 150 100 Z" 
                fill="none" stroke="currentColor" strokeWidth="2" />
            </svg>
            
            {/* Animated Measurement Lines */}
            <svg viewBox="0 0 400 600" className="w-full h-full absolute inset-0 text-terracotta z-10">
              {/* Shoulders */}
              <motion.path 
                d="M 80 150 Q 200 120 320 150" 
                fill="none" 
                stroke="currentColor" 
                strokeWidth="4" 
                style={{ pathLength: path1 }} 
              />
              <motion.circle cx="80" cy="150" r="8" fill="currentColor" style={{ scale: path1 }} />
              <motion.circle cx="320" cy="150" r="8" fill="currentColor" style={{ scale: path1 }} />

              {/* Chest */}
              <motion.path 
                d="M 100 280 C 150 310, 250 310, 300 280" 
                fill="none" 
                stroke="currentColor" 
                strokeWidth="4" 
                style={{ pathLength: path2 }} 
              />
              <motion.circle cx="100" cy="280" r="8" fill="currentColor" style={{ scale: path2 }} />
              <motion.circle cx="300" cy="280" r="8" fill="currentColor" style={{ scale: path2 }} />

              {/* Length */}
              <motion.path 
                d="M 200 100 L 200 550" 
                fill="none" 
                stroke="currentColor" 
                strokeWidth="4" 
                style={{ pathLength: path3 }} 
              />
              <motion.circle cx="200" cy="100" r="8" fill="currentColor" style={{ scale: path3 }} />
              <motion.circle cx="200" cy="550" r="8" fill="currentColor" style={{ scale: path3 }} />
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}
