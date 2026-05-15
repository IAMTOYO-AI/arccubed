import { motion, AnimatePresence } from 'motion/react';
import { X, CheckCircle2 } from 'lucide-react';
import { Service } from '../types';
import * as LucideIcons from 'lucide-react';

import { useInquiry } from '../context/InquiryContext';

interface ServiceModalProps {
  service: Service | null;
  onClose: () => void;
}

export default function ServiceModal({ service, onClose }: ServiceModalProps) {
  const { openInquiry } = useInquiry();
  if (!service) return null;
  const IconComponent = (LucideIcons as any)[service.icon];

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-brand-primary/95 backdrop-blur-md"
        />
        
        <motion.div
          initial={{ opacity: 0, scale: 1, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 1, y: 20 }}
          className="relative bg-white dark:bg-brand-primary w-full max-w-5xl h-full md:h-auto md:max-h-[90vh] overflow-y-auto md:rounded-[2.5rem] shadow-2xl transition-colors duration-300"
        >
          {/* Header */}
          <div className="sticky top-0 z-20 flex justify-end p-6 bg-white/80 dark:bg-brand-primary/80 backdrop-blur-md">
            <button
              onClick={onClose}
              className="p-3 bg-gray-100 dark:bg-white/5 hover:bg-brand-accent hover:text-white dark:text-white rounded-full transition-all"
            >
              <X size={24} />
            </button>
          </div>

          <div className="px-6 md:px-16 pb-16">
            <div className="flex flex-col md:flex-row gap-12">
              {/* Image Section */}
              <div className="md:w-1/2">
                <div className="rounded-[2rem] overflow-hidden aspect-[4/5] shadow-xl">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>

              {/* Info Section */}
              <div className="md:w-1/2 space-y-8">
                <div>
                  <div className="p-3 rounded-xl bg-brand-accent/10 text-brand-accent w-fit mb-6">
                    {IconComponent && <IconComponent size={32} />}
                  </div>
                  <h2 className="text-4xl md:text-5xl font-display font-medium text-brand-primary dark:text-white leading-tight">
                    {service.title}
                  </h2>
                </div>

                <div className="prose prose-gray dark:prose-invert">
                  <p className="text-gray-600 dark:text-gray-400 leading-relaxed text-lg">
                    {service.longDescription || service.description}
                  </p>
                </div>

                {service.features && (
                  <div className="space-y-4">
                    <h4 className="text-xl font-bold text-brand-primary dark:text-white">Service Capabilities</h4>
                    <div className="grid gap-3">
                      {service.features.map((feature, i) => (
                        <div key={i} className="flex items-center gap-4 p-4 bg-gray-50 dark:bg-white/[0.02] border border-gray-100 dark:border-white/10 rounded-2xl">
                          <CheckCircle2 size={20} className="text-brand-accent shrink-0" />
                          <span className="text-sm font-bold text-gray-700 dark:text-gray-300">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div className="pt-6">
                  <button 
                    onClick={() => openInquiry(`Quote Request: ${service.title}`)}
                    className="w-full py-5 bg-brand-primary dark:bg-brand-accent text-white rounded-2xl font-bold text-lg hover:bg-brand-accent dark:hover:bg-blue-600 transition-all shadow-xl shadow-brand-primary/10"
                  >
                    Get a Quote for this Service
                  </button>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
