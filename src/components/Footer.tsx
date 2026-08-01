import { motion } from 'motion/react';
import { MessageCircle } from 'lucide-react';

export default function Footer() {
  const globalWaText = encodeURIComponent("Hi Olajiji, I'm reaching out directly from your website to discuss bespoke tailoring.");
  
  return (
    <>
      <footer className="relative min-h-[80vh] w-full flex flex-col justify-end bg-indigo text-ivory overflow-hidden pb-8 pt-32">
        <div className="relative z-10 w-full px-6 lg:px-12 flex flex-col items-center">
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.25, 0.1, 0.25, 1] }}
            viewport={{ once: true, margin: "-100px" }}
            className="text-center flex flex-col items-center mb-24"
          >
            <h2 className="text-4xl md:text-6xl lg:text-7xl font-serif font-light tracking-tight mb-10">
              Begin your bespoke journey.
            </h2>
            <a 
              href={`https://wa.me/2348052944788?text=${globalWaText}`} 
              target="_blank"
              rel="noopener noreferrer"
              className="group relative inline-flex items-center justify-center overflow-hidden rounded-full border border-terracotta/30 bg-transparent px-10 py-5 text-lg font-sans tracking-wide text-ivory transition-all duration-500 hover:border-terracotta"
            >
              <span className="relative z-10 transition-colors duration-500 group-hover:text-indigo">
                Book a Consultation
              </span>
              <div className="absolute inset-0 -translate-x-full bg-terracotta transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:translate-x-0" />
            </a>
          </motion.div>

          {/* Massive Animated Signature */}
          <div className="w-full flex justify-center mb-12">
            <motion.div 
              className="text-[12vw] md:text-[8vw] font-serif font-black uppercase whitespace-nowrap tracking-tighter"
              initial="rest"
              whileHover="hover"
              animate="rest"
            >
              <motion.span 
                className="text-transparent outline-text transition-all duration-700 ease-out inline-block hover:text-terracotta hover:scale-105"
                style={{ WebkitTextStroke: '1px rgba(247,242,234,0.3)' }}
              >
                Imagined by
              </motion.span>{' '}
              <motion.span 
                className="text-transparent outline-text transition-all duration-700 ease-out inline-block hover:text-terracotta hover:scale-105"
                style={{ WebkitTextStroke: '1px rgba(247,242,234,0.3)' }}
              >
                Junestudio
              </motion.span>
            </motion.div>
          </div>
          
          <div className="w-full flex flex-col md:flex-row justify-between items-center gap-4 font-sans text-sm md:text-base opacity-50 border-t border-ivory/10 pt-8">
            <p>© {new Date().getFullYear()} Olajiji Fashion Designer.</p>
            <p>Gbagada, Lagos</p>
          </div>
        </div>
      </footer>

      {/* Global Floating Action Button */}
      <a 
        href={`https://wa.me/2348052944788?text=${globalWaText}`} 
        target="_blank" 
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-[999] bg-terracotta text-ivory p-4 rounded-full shadow-2xl hover:scale-110 hover:bg-ivory hover:text-indigo transition-all duration-300 group"
      >
        <MessageCircle size={32} />
      </a>
    </>
  );
}
