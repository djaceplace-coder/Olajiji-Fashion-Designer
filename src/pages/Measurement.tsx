import { useState } from 'react';
import { motion } from 'motion/react';
import Footer from '../components/Footer';

export default function Measurement() {
  const [formData, setFormData] = useState({
    name: '',
    shoulders: '',
    chest: '',
    waist: '',
    inseam: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    const text = encodeURIComponent(`Hi Olajiji, I just used your self-measurement guide. Here are my numbers:\nChest: ${formData.chest}\nWaist: ${formData.waist}\nInseam: ${formData.inseam}\nShoulder: ${formData.shoulders}\nI want to book a fitting based on this.`);
    window.open(`https://wa.me/2348052944788?text=${text}`, '_blank');
  };

  return (
    <div className="bg-indigo text-ivory min-h-screen pt-32">
      <section className="px-6 lg:px-12 py-24 max-w-4xl mx-auto text-center">
        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-5xl md:text-8xl font-serif mb-8"
        >
          No need to visit.<br/>Measure at home.
        </motion.h1>
        <p className="font-sans text-lg md:text-xl opacity-70">Follow our visual guide and enter your numbers below. We'll handle the math.</p>
      </section>

      <section className="max-w-7xl mx-auto px-6 lg:px-12 py-16 flex flex-col md:flex-row gap-16 items-start">
        <div className="w-full md:w-1/2 sticky top-32">
          {/* Abstract SVG Illustration */}
          <div className="aspect-[3/4] bg-ivory/5 rounded-3xl p-8 flex items-center justify-center relative border border-ivory/10">
             <svg viewBox="0 0 400 600" className="w-full h-full opacity-30 text-terracotta">
                <path d="M150 100 C150 70, 250 70, 250 100 C270 120, 300 130, 320 150 L350 250 L300 280 L280 400 L280 550 L220 550 L220 300 L180 300 L180 550 L120 550 L120 400 L100 280 L50 250 L80 150 C100 130, 130 120, 150 100 Z" fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray="10 10" />
                
                {/* Highlight lines */}
                <path d="M 80 150 Q 200 120 320 150" fill="none" stroke="currentColor" strokeWidth="6" />
                <text x="200" y="110" fill="currentColor" textAnchor="middle" className="font-sans text-xl">Shoulders</text>
                
                <path d="M 100 280 C 150 310, 250 310, 300 280" fill="none" stroke="currentColor" strokeWidth="6" />
                <text x="200" y="320" fill="currentColor" textAnchor="middle" className="font-sans text-xl">Chest</text>
             </svg>
          </div>
        </div>

        <div className="w-full md:w-1/2 py-8">
          <form onSubmit={handleSend} className="flex flex-col gap-8">
            <h3 className="font-serif text-3xl mb-4">Your Measurements (inches)</h3>
            
            <div className="flex flex-col gap-2">
              <label className="font-sans text-sm uppercase tracking-widest text-ivory/60">Full Name</label>
              <input required type="text" name="name" onChange={handleChange} className="bg-transparent border-b border-ivory/30 py-4 text-xl focus:outline-none focus:border-terracotta transition-colors" placeholder="e.g. John Doe" />
            </div>

            <div className="grid grid-cols-2 gap-8">
              <div className="flex flex-col gap-2">
                <label className="font-sans text-sm uppercase tracking-widest text-ivory/60">Shoulders</label>
                <input required type="number" step="0.5" name="shoulders" onChange={handleChange} className="bg-transparent border-b border-ivory/30 py-4 text-xl focus:outline-none focus:border-terracotta transition-colors" placeholder="e.g. 18" />
              </div>
              <div className="flex flex-col gap-2">
                <label className="font-sans text-sm uppercase tracking-widest text-ivory/60">Chest</label>
                <input required type="number" step="0.5" name="chest" onChange={handleChange} className="bg-transparent border-b border-ivory/30 py-4 text-xl focus:outline-none focus:border-terracotta transition-colors" placeholder="e.g. 42" />
              </div>
              <div className="flex flex-col gap-2">
                <label className="font-sans text-sm uppercase tracking-widest text-ivory/60">Waist</label>
                <input required type="number" step="0.5" name="waist" onChange={handleChange} className="bg-transparent border-b border-ivory/30 py-4 text-xl focus:outline-none focus:border-terracotta transition-colors" placeholder="e.g. 34" />
              </div>
              <div className="flex flex-col gap-2">
                <label className="font-sans text-sm uppercase tracking-widest text-ivory/60">Inseam</label>
                <input required type="number" step="0.5" name="inseam" onChange={handleChange} className="bg-transparent border-b border-ivory/30 py-4 text-xl focus:outline-none focus:border-terracotta transition-colors" placeholder="e.g. 30" />
              </div>
            </div>

            <button type="submit" className="mt-12 bg-terracotta text-ivory py-6 rounded-full font-sans text-xl font-bold hover:bg-ivory hover:text-indigo transition-colors duration-300">
              Send Measurements via WhatsApp
            </button>
          </form>
        </div>
      </section>

      <Footer />
    </div>
  );
}
