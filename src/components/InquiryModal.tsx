import { motion, AnimatePresence } from 'motion/react';
import { X, Send, CheckCircle2 } from 'lucide-react';
import React, { useState } from 'react';

interface InquiryModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialSubject?: string;
}

export default function InquiryModal({ isOpen, onClose, initialSubject }: InquiryModalProps) {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);

    const formData = new FormData(e.currentTarget);
    const name = formData.get('name');
    const email = formData.get('email');
    const subjectLine = formData.get('subject') || initialSubject;
    const message = formData.get('message');

    const recipient = 'toyosiodewenwa@gmail.com';
    const mailtoBody = `Inquiry Details:\n------------------\nName: ${name}\nEmail: ${email}\nInterest: ${subjectLine}\n\nMessage:\n${message}\n\n-- Sent via Arccubed Concept Web Portal`;
    
    const mailtoLink = `mailto:${recipient}?subject=${encodeURIComponent(`A3 Inquiry: ${subjectLine}`)}&body=${encodeURIComponent(mailtoBody)}`;

    // Simulate a brief processing state before opening mail client
    setTimeout(() => {
      window.location.href = mailtoLink;
      setIsLoading(false);
      setIsSubmitted(true);
      setTimeout(() => {
        onClose();
        setIsSubmitted(false);
      }, 5000);
    }, 1000);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-brand-primary/90 backdrop-blur-sm"
          />
          
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative bg-white dark:bg-brand-primary w-full max-w-lg rounded-[2.5rem] shadow-2xl overflow-hidden transition-colors duration-300"
          >
            {isSubmitted ? (
              <div className="p-12 text-center space-y-6">
                <div className="inline-flex items-center justify-center w-20 h-20 bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400 rounded-full">
                  <CheckCircle2 size={40} />
                </div>
                <h3 className="text-3xl font-display font-medium text-brand-primary dark:text-white">Request Sent!</h3>
                <p className="text-gray-500 dark:text-gray-400">
                  Thank you for your interest. An Arccubed specialist will contact you within 24 hours.
                </p>
                <button 
                  onClick={onClose}
                  className="w-full py-4 bg-brand-primary dark:bg-brand-accent text-white rounded-2xl font-bold"
                >
                  Close
                </button>
              </div>
            ) : (
              <>
                <div className="p-8 border-b border-gray-100 dark:border-white/10 flex justify-between items-center bg-gray-50/50 dark:bg-white/[0.02]">
                  <h3 className="text-xl font-bold text-brand-primary dark:text-white">Direct Inquiry</h3>
                  <button onClick={onClose} className="p-2 hover:bg-gray-200 dark:hover:bg-white/10 rounded-full transition-colors text-brand-primary dark:text-white">
                    <X size={20} />
                  </button>
                </div>
                
                <form onSubmit={handleSubmit} className="p-8 space-y-6">
                  <div className="space-y-4">
                    <div>
                      <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-1 block">Full Name</label>
                      <input 
                        required 
                        name="name"
                        type="text" 
                        placeholder="Your Name"
                        className="w-full px-5 py-4 bg-gray-50 dark:bg-white/5 border border-gray-100 dark:border-white/10 rounded-2xl focus:border-brand-accent outline-none font-medium text-brand-primary dark:text-white"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-1 block">Email Address</label>
                      <input 
                        required 
                        name="email"
                        type="email" 
                        placeholder="email@example.com"
                        className="w-full px-5 py-4 bg-gray-50 dark:bg-white/5 border border-gray-100 dark:border-white/10 rounded-2xl focus:border-brand-accent outline-none font-medium text-brand-primary dark:text-white"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-1 block">Subject / Interest</label>
                      <input 
                        required 
                        name="subject"
                        type="text" 
                        defaultValue={initialSubject}
                        className="w-full px-5 py-4 bg-gray-50 dark:bg-white/5 border border-gray-100 dark:border-white/10 rounded-2xl focus:border-brand-accent outline-none font-medium text-brand-accent font-bold"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-1 block">Message</label>
                      <textarea 
                        name="message"
                        rows={3}
                        placeholder="Special requirements or questions..."
                        className="w-full px-5 py-4 bg-gray-50 dark:bg-white/5 border border-gray-100 dark:border-white/10 rounded-2xl focus:border-brand-accent outline-none font-medium resize-none text-brand-primary dark:text-white"
                      ></textarea>
                    </div>
                  </div>

                  <button 
                    disabled={isLoading}
                    className="w-full py-5 bg-brand-primary dark:bg-brand-accent text-white rounded-2xl font-bold text-lg flex items-center justify-center gap-3 hover:bg-brand-accent transition-all shadow-xl shadow-brand-primary/10 disabled:opacity-50"
                  >
                    {isLoading ? (
                      <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    ) : (
                      <>
                        Submit Request
                        <Send size={18} />
                      </>
                    )}
                  </button>
                  <p className="text-center text-[10px] text-gray-400 dark:text-gray-500 uppercase tracking-widest">
                    Secured by Arccubed Engineering Systems
                  </p>
                </form>
              </>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
