import React, { createContext, useContext, useState, ReactNode } from 'react';
import InquiryModal from '../components/InquiryModal';

interface InquiryContextType {
  openInquiry: (subject?: string) => void;
}

const InquiryContext = createContext<InquiryContextType | undefined>(undefined);

export function InquiryProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [subject, setSubject] = useState('');

  const openInquiry = (newSubject?: string) => {
    setSubject(newSubject || 'General Inquiry');
    setIsOpen(true);
  };

  return (
    <InquiryContext.Provider value={{ openInquiry }}>
      {children}
      <InquiryModal 
        isOpen={isOpen} 
        onClose={() => setIsOpen(false)} 
        initialSubject={subject} 
      />
    </InquiryContext.Provider>
  );
}

export function useInquiry() {
  const context = useContext(InquiryContext);
  if (context === undefined) {
    throw new Error('useInquiry must be used within an InquiryProvider');
  }
  return context;
}
