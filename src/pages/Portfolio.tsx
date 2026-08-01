import { motion } from 'motion/react';
import { useState } from 'react';
import { useModal } from '../context/ModalContext';
import Footer from '../components/Footer';

const archiveItems = [
  { id: '1', category: 'Native', name: 'The Royal Agbada', img: 'https://images.unsplash.com/photo-1490367532201-b9bc1dc483f6?q=80&w=800' },
  { id: '2', category: 'Corporate', name: 'Charcoal Two-Piece', img: 'https://images.unsplash.com/photo-1592878904946-b3cd8ae243d0?q=80&w=800' },
  { id: '3', category: 'Bridal', name: 'Ivory Reception Gown', img: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?q=80&w=800' },
  { id: '4', category: 'Native', name: 'Terracotta Senator', img: 'https://images.unsplash.com/photo-1617137968427-85924c800a22?q=80&w=800' },
  { id: '5', category: 'Corporate', name: 'Navy Double Breasted', img: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=800' },
  { id: '6', category: 'Bridal', name: 'Beaded Aso-Oke', img: 'https://images.unsplash.com/photo-1600091166971-7f9faad6c1e2?q=80&w=800' },
];

export default function Portfolio() {
  const [filter, setFilter] = useState('All');
  const { openModal } = useModal();

  const filteredItems = filter === 'All' ? archiveItems : archiveItems.filter(item => item.category === filter);

  return (
    <div className="bg-ivory min-h-screen pt-32">
      <section className="px-6 lg:px-12 py-24 text-center">
        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-6xl md:text-9xl font-serif text-indigo mb-12"
        >
          The Archive.
        </motion.h1>
      </section>

      {/* Sticky Filter */}
      <div className="sticky top-0 z-50 bg-ivory/90 backdrop-blur-md py-6 border-y border-indigo/10 flex justify-center gap-8 text-sm md:text-base font-sans font-semibold uppercase tracking-widest text-indigo">
        {['All', 'Bridal', 'Native', 'Corporate'].map(cat => (
          <button 
            key={cat}
            onClick={() => setFilter(cat)}
            className={`transition-colors ${filter === cat ? 'text-terracotta' : 'hover:text-terracotta/70'}`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Staggered Grid */}
      <section className="px-6 lg:px-12 py-24 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-24">
          {filteredItems.map((item, i) => (
            <motion.div
              key={item.id}
              layout
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: (i % 2) * 0.2, duration: 0.8 }}
              className={`group cursor-none relative flex flex-col ${i % 2 === 1 ? 'md:mt-32' : ''}`}
              onClick={() => openModal({ id: item.id, name: item.name, image: item.img })}
            >
              <div className="overflow-hidden aspect-[3/4] bg-indigo/5 mb-6">
                <img 
                  src={item.img} 
                  alt={item.name} 
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                />
              </div>
              <div className="flex justify-between items-center">
                <h3 className="font-serif text-2xl md:text-3xl text-indigo">{item.name}</h3>
                <span className="text-sm font-sans tracking-widest uppercase text-terracotta">{item.category}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
      
      <Footer />
    </div>
  );
}
