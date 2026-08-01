import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';

// Landing Components
import Hero from '../components/Hero';
import Lookbook from '../components/Lookbook';
import MeasurementCanvas from '../components/MeasurementCanvas';
import Footer from '../components/Footer';

function StudioEthos() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  const y1 = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const y2 = useTransform(scrollYProgress, [0, 1], ["0%", "-50%"]);

  return (
    <section ref={ref} className="relative py-32 md:py-64 bg-indigo text-ivory overflow-hidden px-6 lg:px-12">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-12 md:gap-24">
        <div className="w-full md:w-1/2">
          <motion.h2 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-5xl md:text-7xl font-serif leading-[1.1] mb-8"
          >
            7 years.<br/>
            Thousands of fittings.<br/>
            Zero regrets.
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="text-lg md:text-xl font-sans text-ivory/70 max-w-md leading-relaxed"
          >
            We don't just sew clothes; we engineer confidence. Every piece that leaves our Gbagada studio is a masterclass in proportion, textile selection, and modern tailoring.
          </motion.p>
        </div>
        <div className="w-full md:w-1/2 relative h-[60vh] overflow-hidden">
          <motion.div style={{ y: y1 }} className="absolute inset-0 w-full h-[120%] -top-[10%]">
            <img 
              src="https://images.unsplash.com/photo-1558024920-b41e1887dc32?q=80&w=1000" 
              alt="Studio Tailoring" 
              className="w-full h-full object-cover filter grayscale contrast-125"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function FabricLibrary() {
  return (
    <section className="py-32 bg-ivory text-indigo px-6 lg:px-12">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl md:text-6xl font-serif mb-16 text-center">The Fabric Archive</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { name: 'Aso-Oke', img: 'https://images.unsplash.com/photo-1490367532201-b9bc1dc483f6?q=80&w=800' },
            { name: 'Senator Cashmere', img: 'https://images.unsplash.com/photo-1617137968427-85924c800a22?q=80&w=800' },
            { name: 'Swiss Lace', img: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=800' }
          ].map((fabric, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
              whileHover={{ scale: 0.95 }}
              className="group cursor-none relative aspect-[3/4] overflow-hidden bg-indigo/5"
            >
              <img src={fabric.img} alt={fabric.name} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" />
              <div className="absolute inset-0 bg-indigo/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                <span className="text-ivory font-serif text-2xl tracking-widest">{fabric.name}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function RecreateEngine() {
  return (
    <section className="py-32 bg-terracotta text-ivory overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10 flex flex-col md:flex-row items-center">
        <div className="w-full md:w-1/2 mb-12 md:mb-0">
          <h2 className="text-5xl md:text-7xl font-serif leading-tight mb-8">Saw it on Pinterest?<br/>We can make it.</h2>
          <p className="text-lg md:text-xl font-sans text-ivory/80 mb-12 max-w-md">
            Upload any reference photo directly to our WhatsApp. Our team will analyze the cut, suggest the perfect fabrics, and provide a quote within hours.
          </p>
          <a href="https://wa.me/2348052944788?text=Hi%20Olajiji%2C%20I%20have%20a%20reference%20photo%20I'd%20like%20to%20discuss" target="_blank" rel="noopener noreferrer" className="inline-block bg-ivory text-terracotta px-8 py-4 rounded-full font-sans font-bold hover:scale-105 transition-transform">
            Send Reference Photo
          </a>
        </div>
        <div className="w-full md:w-1/2 relative h-[500px]">
          {/* Floating UI cards animation */}
          <motion.div 
            animate={{ y: [0, -20, 0] }}
            transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
            className="absolute top-10 right-10 md:right-20 w-64 h-80 bg-ivory rounded-xl shadow-2xl p-4 overflow-hidden"
          >
             <div className="w-full h-48 bg-indigo/10 rounded-lg mb-4 bg-[url('https://images.unsplash.com/photo-1600091166971-7f9faad6c1e2?q=80&w=400')] bg-cover bg-center"></div>
             <div className="h-4 w-3/4 bg-indigo/10 rounded mb-2"></div>
             <div className="h-4 w-1/2 bg-indigo/10 rounded"></div>
          </motion.div>
          
          <motion.div 
            animate={{ y: [0, 20, 0] }}
            transition={{ repeat: Infinity, duration: 5, ease: "easeInOut", delay: 1 }}
            className="absolute bottom-10 left-10 md:left-20 w-72 bg-indigo text-ivory rounded-xl shadow-2xl p-6 z-10"
          >
            <div className="flex items-center gap-4 mb-4">
              <div className="w-10 h-10 bg-terracotta rounded-full flex items-center justify-center">O</div>
              <div>
                <p className="font-bold text-sm">Olajiji Studio</p>
                <p className="text-xs text-ivory/60">WhatsApp Business</p>
              </div>
            </div>
            <p className="text-sm font-sans">"Perfect. We have a similar Aso-Oke in stock. Let's schedule your measurements."</p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  return (
    <section className="py-32 bg-ivory text-indigo px-6 lg:px-12">
      <div className="max-w-4xl mx-auto text-center">
        <span className="uppercase tracking-[0.2em] text-terracotta text-sm font-semibold mb-12 block">The Word</span>
        
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
        >
          <h3 className="text-3xl md:text-5xl font-serif italic font-light leading-snug mb-12">
            "I sent them a picture from GQ magazine and they delivered something that fit even better than the reference. The attention to detail is staggering."
          </h3>
          <p className="font-sans font-bold uppercase tracking-widest text-sm">— Adekunle G., Groom</p>
        </motion.div>
      </div>
    </section>
  );
}

export default function Landing() {
  return (
    <main className="bg-ivory min-h-screen">
      <Hero />
      <StudioEthos />
      <Lookbook />
      <MeasurementCanvas />
      <FabricLibrary />
      <RecreateEngine />
      <Testimonials />
      <Footer />
    </main>
  );
}
