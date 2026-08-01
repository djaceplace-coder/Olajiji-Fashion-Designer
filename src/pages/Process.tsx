import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';
import Footer from '../components/Footer';

export default function Process() {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);

  return (
    <div className="bg-ivory min-h-screen text-indigo">
      <section ref={heroRef} className="relative h-screen flex items-center justify-center overflow-hidden">
        <motion.div style={{ y }} className="absolute inset-0 w-full h-full opacity-20">
          <img src="https://images.unsplash.com/photo-1584916201218-f4242ceb4809?q=80&w=2000" className="w-full h-full object-cover grayscale" alt="Tailoring bg" />
        </motion.div>
        <div className="relative z-10 text-center px-6">
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-8xl font-serif leading-tight max-w-5xl mx-auto"
          >
            From Reference Photo to Perfect Fit.
          </motion.h1>
        </div>
      </section>

      {/* Step 1: Consultation */}
      <section className="py-32 px-6 lg:px-12 max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-16">
        <div className="w-full md:w-1/2">
          <span className="text-terracotta font-serif italic text-3xl mb-4 block">01.</span>
          <h2 className="text-5xl font-serif mb-6">The Consultation</h2>
          <p className="text-lg font-sans opacity-80 leading-relaxed">Send us a photo, a sketch, or just an idea on WhatsApp. We discuss the occasion, the climate, and your personal style to determine the exact cut and drape.</p>
        </div>
        <div className="w-full md:w-1/2 aspect-square bg-indigo/10 overflow-hidden rounded-full">
           <img src="https://images.unsplash.com/photo-1594938298603-c8148c4dae35?q=80&w=800" className="w-full h-full object-cover hover:scale-110 transition-transform duration-1000" alt="Consultation" />
        </div>
      </section>

      {/* Step 2: The Fabric */}
      <section className="py-32 px-6 lg:px-12 bg-indigo text-ivory flex flex-col md:flex-row-reverse items-center gap-16">
        <div className="w-full md:w-1/2">
          <span className="text-terracotta font-serif italic text-3xl mb-4 block">02.</span>
          <h2 className="text-5xl font-serif mb-6">The Fabric Sourcing</h2>
          <p className="text-lg font-sans opacity-80 leading-relaxed">We source premium textiles from local Aso-Oke weavers to Italian wool mills. You'll receive high-res videos of fabric options draped over forms to see how they catch the light.</p>
        </div>
        <div className="w-full md:w-1/2 aspect-video bg-ivory/10 overflow-hidden relative group">
           <img src="https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?q=80&w=800" className="absolute inset-0 w-full h-full object-cover" alt="Raw Fabric" />
        </div>
      </section>

      {/* Step 3: Construction & Delivery */}
      <section className="py-32 px-6 lg:px-12 max-w-7xl mx-auto flex flex-col items-center text-center">
        <span className="text-terracotta font-serif italic text-3xl mb-4 block">03.</span>
        <h2 className="text-5xl font-serif mb-6">Construction & Delivery</h2>
        <p className="text-lg font-sans opacity-80 leading-relaxed max-w-2xl mx-auto mb-16">Our master tailors begin construction. For international clients, we use a proprietary virtual fitting method before final finishing. Your piece is then shipped globally via DHL Express.</p>
        
        <motion.div 
           whileHover={{ scale: 1.05 }}
           className="w-64 h-64 border border-indigo/20 flex flex-col items-center justify-center p-8 bg-ivory hover:bg-terracotta hover:text-ivory hover:border-terracotta transition-colors duration-500 cursor-none"
        >
           <h3 className="font-serif text-2xl mb-4">Ready?</h3>
           <a href="https://wa.me/2348052944788?text=Hi%20Olajiji%2C%20I%20am%20ready%20to%20start%20my%20bespoke%20process" target="_blank" rel="noopener noreferrer" className="font-sans uppercase tracking-widest text-sm font-bold border-b border-current pb-1">Start on WhatsApp</a>
        </motion.div>
      </section>

      <Footer />
    </div>
  );
}
