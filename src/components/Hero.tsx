import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';

export default function Hero() {
  const container = useRef(null);
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ['start start', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], ['0%', '50%']);
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0]);

  const brandName = "OLAJIJI";

  return (
    <section ref={container} className="relative h-screen flex items-center justify-center overflow-hidden bg-ivory">
      {/* Background Image */}
      <motion.div style={{ y, scale: 1.1 }} className="absolute inset-0 w-full h-full">
        <img 
          src="https://images.unsplash.com/photo-1539109136881-3be0616acf4b?q=80&w=2000" 
          alt="Editorial Fashion Hero" 
          className="w-full h-full object-cover filter brightness-[0.85] contrast-[1.1] saturate-[0.8]"
        />
        <div className="absolute inset-0 bg-indigo/20 mix-blend-multiply" />
      </motion.div>

      {/* Curtain lift transition on mount */}
      <motion.div 
        initial={{ height: '100vh' }}
        animate={{ height: '0vh' }}
        transition={{ duration: 1.5, ease: [0.76, 0, 0.24, 1] }}
        className="fixed bottom-0 left-0 right-0 bg-indigo z-[99] pointer-events-none"
      />

      <motion.div style={{ opacity }} className="relative z-10 flex flex-col items-center px-6 text-ivory">
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 1 }}
          className="uppercase tracking-[0.2em] text-terracotta text-sm md:text-base font-semibold mb-6 text-center shadow-black/50 drop-shadow-md"
        >
          Send Us a Picture. We'll Make It Fit.
        </motion.p>
        
        <h1 className="text-6xl md:text-8xl lg:text-[10rem] font-serif font-light text-center leading-[0.9] flex overflow-hidden shadow-black/50 drop-shadow-2xl">
          {brandName.split('').map((char, index) => (
            <motion.span
              key={index}
              initial={{ y: '100%' }}
              animate={{ y: '0%' }}
              transition={{
                delay: 1.2 + index * 0.05,
                duration: 0.8,
                ease: [0.76, 0, 0.24, 1]
              }}
              className="inline-block"
            >
              {char}
            </motion.span>
          ))}
        </h1>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.8, duration: 1 }}
          className="absolute -bottom-32 flex flex-col items-center gap-2"
        >
          <span className="text-xs uppercase tracking-widest text-ivory/60">Scroll to explore</span>
          <div className="w-[1px] h-16 bg-ivory/20 overflow-hidden relative mt-2">
            <motion.div 
              animate={{ y: ['-100%', '100%'] }}
              transition={{ repeat: Infinity, duration: 1.5, ease: 'linear' }}
              className="absolute inset-0 w-full h-full bg-ivory"
            />
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
