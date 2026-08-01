import { motion, AnimatePresence } from 'motion/react';
import { X, MessageCircle } from 'lucide-react';
import { useModal } from '../context/ModalContext';

export default function WhatsAppModal() {
  const { isOpen, selectedLook, closeModal } = useModal();

  const handleWhatsApp = () => {
    if (!selectedLook) return;
    const text = encodeURIComponent(`Hi Olajiji, I am looking at ${selectedLook.name} from your digital portfolio. Can we discuss fabric options and timelines to recreate this?`);
    window.open(`https://wa.me/2348052944788?text=${text}`, '_blank');
    closeModal();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeModal}
            className="fixed inset-0 bg-indigo/40 backdrop-blur-sm z-[1000]"
          />
          <motion.div
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed bottom-0 left-0 right-0 max-h-[90vh] overflow-y-auto bg-ivory text-indigo rounded-t-3xl z-[1001] shadow-2xl p-6 md:p-10 border-t border-indigo/10"
          >
            <div className="w-12 h-1.5 bg-indigo/20 rounded-full mx-auto mb-8" />
            
            <button 
              onClick={closeModal}
              className="absolute top-6 right-6 p-2 rounded-full hover:bg-indigo/5 transition-colors"
            >
              <X size={24} />
            </button>
            
            <div className="max-w-3xl mx-auto flex flex-col md:flex-row gap-8 items-center">
              {selectedLook && (
                <div className="w-full md:w-1/2 aspect-[4/5] rounded-xl overflow-hidden shadow-lg">
                  <img 
                    src={selectedLook.image} 
                    alt={selectedLook.name} 
                    className="w-full h-full object-cover"
                  />
                </div>
              )}
              
              <div className="w-full md:w-1/2 flex flex-col justify-center">
                <h3 className="font-serif text-3xl md:text-5xl mb-4">Recreate the Vision</h3>
                <p className="font-sans text-indigo/70 mb-8 text-lg">
                  You've selected the <span className="font-semibold text-terracotta">{selectedLook?.name}</span>. Send us a message directly to start your bespoke fitting process. We'll guide you through fabrics, measurements, and timelines.
                </p>
                
                <button 
                  onClick={handleWhatsApp}
                  className="flex items-center justify-center gap-3 w-full bg-terracotta text-ivory py-4 px-8 rounded-full font-sans text-lg hover:bg-terracotta/90 transition-colors"
                >
                  <MessageCircle size={24} />
                  <span>Send via WhatsApp</span>
                </button>
                <p className="text-center font-sans text-xs text-indigo/50 mt-4 uppercase tracking-wider">
                  Direct connection to Gbagada Studio
                </p>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
