import { motion } from 'motion/react';
import Footer from '../components/Footer';

export default function Occasions() {
  return (
    <div className="bg-ivory text-indigo min-h-screen pt-32">
      <section className="px-6 lg:px-12 py-24 text-center">
        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-6xl md:text-9xl font-serif mb-12"
        >
          Tailored for<br/>the Moment.
        </motion.h1>
      </section>

      {/* Wedding */}
      <section className="px-6 lg:px-12 py-24 max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-16">
        <div className="w-full md:w-1/2">
           <div className="aspect-[4/5] bg-indigo/5 overflow-hidden">
             <img src="https://images.unsplash.com/photo-1595777457583-95e059d581b8?q=80&w=800" className="w-full h-full object-cover" alt="Wedding" />
           </div>
        </div>
        <div className="w-full md:w-1/2">
          <h2 className="text-5xl font-serif mb-6">Wedding Bundles</h2>
          <p className="text-lg font-sans opacity-80 mb-8">From the Groom's masterpiece to the Groomsmen coordination. We handle full party styling ensuring the color palette matches the bride flawlessly.</p>
          <p className="font-sans font-bold uppercase tracking-widest text-sm text-terracotta border-b border-terracotta inline-block pb-1">Inquire for Bridal Packages</p>
        </div>
      </section>

      {/* Owambe */}
      <section className="px-6 lg:px-12 py-24 max-w-7xl mx-auto flex flex-col md:flex-row-reverse items-center gap-16">
        <div className="w-full md:w-1/2">
           <div className="aspect-[4/5] bg-indigo/5 overflow-hidden">
             <img src="https://images.unsplash.com/photo-1617137968427-85924c800a22?q=80&w=800" className="w-full h-full object-cover filter saturate-150" alt="Owambe" />
           </div>
        </div>
        <div className="w-full md:w-1/2">
          <h2 className="text-5xl font-serif mb-6">Owambe & Aso-Ebi</h2>
          <p className="text-lg font-sans opacity-80 mb-8">Traditional silhouettes engineered for the modern stage. Beaded Aso-Oke, hand-embroidered Agbada, and premium Senator cuts.</p>
          <p className="font-sans font-bold uppercase tracking-widest text-sm text-terracotta border-b border-terracotta inline-block pb-1">View Native Archive</p>
        </div>
      </section>

      {/* Corporate */}
      <section className="px-6 lg:px-12 py-32 bg-indigo text-ivory mt-24">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-16">
          <div className="w-full md:w-1/2">
            <h2 className="text-5xl font-serif mb-6">Corporate Armor</h2>
            <p className="text-lg font-sans opacity-80 mb-8">Italian wool, English cut. Double breasted or minimalist two-piece suits for the boardroom.</p>
          </div>
          <div className="w-full md:w-1/2">
            <div className="aspect-video bg-ivory/10 overflow-hidden">
               <img src="https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=800" className="w-full h-full object-cover grayscale" alt="Corporate" />
            </div>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="px-6 lg:px-12 py-32 bg-ivory">
         <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl font-serif text-center mb-16">Baseline Investments</h2>
            <div className="flex flex-col gap-4">
              {[
                { item: 'Two-Piece Senator', price: 'From ₦80,000' },
                { item: 'Three-Piece Agbada (Hand-Woven)', price: 'From ₦250,000' },
                { item: 'Bespoke Suit (Italian Wool)', price: 'From ₦350,000' },
                { item: 'Bridal / Groom Masterpiece', price: 'Price on Request' },
              ].map((row, i) => {
                const handleClick = () => {
                  const text = encodeURIComponent(`Hi, I'd like to book the ${row.item} package for an upcoming occasion.`);
                  window.open(`https://wa.me/2348052944788?text=${text}`, '_blank');
                };
                return (
                  <div key={i} onClick={handleClick} className="flex justify-between items-center py-6 border-b border-indigo/20 group cursor-pointer hover:border-terracotta transition-colors">
                     <h3 className="text-xl md:text-2xl font-serif group-hover:text-terracotta transition-colors">{row.item}</h3>
                     <span className="font-sans font-bold text-sm md:text-base tracking-widest">{row.price}</span>
                  </div>
                );
              })}
            </div>
            <p className="text-center font-sans text-sm opacity-60 mt-12 uppercase tracking-widest">Pricing varies based on fabric choice and embroidery complexity.</p>
         </div>
      </section>

      <Footer />
    </div>
  );
}
