import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';
import { useModal } from '../context/ModalContext';

const looks = [
  {
    id: '01',
    name: 'The Midnight Agbada',
    image: 'https://images.unsplash.com/photo-1617137968427-85924c800a22?q=80&w=1000',
    description: 'Deep indigo hand-woven Aso Oke with intricate terracotta embroidery. A masterclass in structured elegance.'
  },
  {
    id: '02',
    name: 'Terracotta Tunic',
    image: 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?q=80&w=1000',
    description: 'Flowing silhouettes cut from premium ivory silk, punctuated by bold terracotta draping.'
  },
  {
    id: '03',
    name: 'Ivory Two-Piece',
    image: 'https://images.unsplash.com/photo-1592878904946-b3cd8ae243d0?q=80&w=1000',
    description: 'Minimalist lines meet traditional tailoring. Perfect for the contemporary gentleman.'
  }
];

const LookItem = ({ look, index }: { look: any, index: number }) => {
  const { openModal } = useModal();
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], ["-15%", "15%"]);
  const imgScale = useTransform(scrollYProgress, [0, 1], [1.15, 1]);

  return (
    <div ref={ref} className="relative flex flex-col md:flex-row items-center justify-between min-h-screen py-24 px-6 md:px-12 lg:px-24 overflow-hidden">
      <div className={`w-full md:w-1/2 flex flex-col ${index % 2 === 1 ? 'md:order-2 md:pl-24' : 'md:pr-24'} z-10 relative`}>
        <motion.span 
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="text-terracotta font-serif italic text-2xl md:text-4xl mb-4"
        >
          Look {look.id}
        </motion.span>
        <motion.h2 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-5xl md:text-7xl lg:text-8xl font-serif text-indigo leading-tight mb-8"
        >
          {look.name}
        </motion.h2>
        <motion.p 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="text-lg md:text-xl text-indigo/70 font-sans mb-12 max-w-md leading-relaxed"
        >
          {look.description}
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
        >
          <button 
            onClick={() => openModal(look)}
            className="group relative inline-flex items-center gap-4 overflow-hidden rounded-full border border-indigo/20 px-8 py-4 text-indigo hover:border-terracotta transition-colors"
          >
            <span className="relative z-10 font-sans tracking-widest uppercase text-sm font-semibold group-hover:text-ivory transition-colors duration-500">
              Recreate This Look
            </span>
            <div className="absolute inset-0 -translate-x-full bg-terracotta transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:translate-x-0" />
          </button>
        </motion.div>
      </div>

      <div className={`w-full md:w-1/2 h-[60vh] md:h-[85vh] overflow-hidden mt-12 md:mt-0 relative ${index % 2 === 1 ? 'md:order-1' : ''}`}>
        <motion.div style={{ y, scale: imgScale }} className="absolute inset-0 w-full h-[130%] -top-[15%]">
          <img 
            src={look.image} 
            alt={look.name} 
            className="w-full h-full object-cover filter contrast-[1.1] saturate-[0.9]"
          />
        </motion.div>
      </div>
    </div>
  );
};

export default function Lookbook() {
  return (
    <section className="bg-ivory py-24 relative z-10">
      {looks.map((look, i) => (
        <LookItem key={look.id} look={look} index={i} />
      ))}
    </section>
  );
}
