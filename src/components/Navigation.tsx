import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { useState } from 'react';

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  const links = [
    { name: 'Home', path: '/' },
    { name: 'Archive', path: '/portfolio' },
    { name: 'Process', path: '/process' },
    { name: 'Measure', path: '/measurement' },
    { name: 'Occasions', path: '/occasions' },
  ];

  return (
    <>
      <nav className="fixed top-0 left-0 w-full z-[100] px-6 py-8 flex justify-between items-center mix-blend-difference text-ivory">
        <Link to="/" className="font-serif text-2xl tracking-widest z-[101]">OLAJIJI</Link>
        <button 
          onClick={toggleMenu}
          className="uppercase text-xs tracking-[0.2em] font-sans font-semibold z-[101] hover:text-terracotta transition-colors"
        >
          {isOpen ? 'Close' : 'Menu'}
        </button>
      </nav>

      {/* Fullscreen Menu */}
      <motion.div
        initial={{ y: '-100%' }}
        animate={{ y: isOpen ? '0%' : '-100%' }}
        transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
        className="fixed inset-0 bg-indigo z-[90] flex flex-col items-center justify-center"
      >
        <div className="flex flex-col items-center gap-8">
          {links.map((link, i) => (
            <div key={link.name} className="overflow-hidden">
              <motion.div
                initial={{ y: '100%' }}
                animate={{ y: isOpen ? '0%' : '100%' }}
                transition={{ duration: 0.8, delay: isOpen ? 0.2 + (i * 0.1) : 0, ease: [0.76, 0, 0.24, 1] }}
              >
                <Link 
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className="font-serif text-5xl md:text-7xl text-ivory hover:text-terracotta transition-colors italic"
                >
                  {link.name}
                </Link>
              </motion.div>
            </div>
          ))}
        </div>
      </motion.div>
    </>
  );
}
