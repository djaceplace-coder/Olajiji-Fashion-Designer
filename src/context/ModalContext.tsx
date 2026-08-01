import React, { createContext, useContext, useState } from 'react';

export type Look = {
  id: string;
  name: string;
  image: string;
};

interface ModalContextType {
  isOpen: boolean;
  selectedLook: Look | null;
  openModal: (look: Look) => void;
  closeModal: () => void;
}

const ModalContext = createContext<ModalContextType | undefined>(undefined);

export function ModalProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedLook, setSelectedLook] = useState<Look | null>(null);

  const openModal = (look: Look) => {
    setSelectedLook(look);
    setIsOpen(true);
  };

  const closeModal = () => {
    setIsOpen(false);
    setTimeout(() => setSelectedLook(null), 300);
  };

  return (
    <ModalContext.Provider value={{ isOpen, selectedLook, openModal, closeModal }}>
      {children}
    </ModalContext.Provider>
  );
}

export function useModal() {
  const context = useContext(ModalContext);
  if (!context) throw new Error('useModal must be used within ModalProvider');
  return context;
}
