import { motion } from 'motion/react';
import { ReactNode } from 'react';

export default function PageTransition({ children }: { children: ReactNode }) {
  return (
    <>
      <motion.div
        initial={{ y: '100vh' }}
        animate={{ y: '-100vh' }}
        exit={{ y: '0vh' }}
        transition={{ duration: 1, ease: [0.76, 0, 0.24, 1] }}
        className="fixed inset-0 bg-terracotta z-[80] pointer-events-none"
      />
      <motion.div
        initial={{ y: '100vh' }}
        animate={{ y: '-100vh' }}
        exit={{ y: '0vh' }}
        transition={{ duration: 1, delay: 0.1, ease: [0.76, 0, 0.24, 1] }}
        className="fixed inset-0 bg-indigo z-[80] pointer-events-none"
      />
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.5, delay: 0.5 }}
      >
        {children}
      </motion.div>
    </>
  );
}
