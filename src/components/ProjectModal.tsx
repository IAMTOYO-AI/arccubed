import { motion, AnimatePresence } from 'motion/react';
import { X, MapPin, Calendar, User, CheckCircle2, Play } from 'lucide-react';
import { Project } from '../types';

import { useInquiry } from '../context/InquiryContext';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  const { openInquiry } = useInquiry();
  if (!project) return null;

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
          className="relative bg-white dark:bg-brand-primary w-full max-w-7xl h-full md:h-[95vh] overflow-y-auto md:rounded-[2.5rem] shadow-2xl transition-colors duration-300"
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

          <div className="px-6 md:px-20 pb-20">
            {/* Top Section: Text & Details */}
            <div className="max-w-4xl mx-auto space-y-12 mb-16">
              <div>
                <span className="inline-block px-4 py-1.5 rounded-full bg-brand-accent/10 text-brand-accent text-xs font-bold uppercase tracking-widest mb-4">
                  {project.category}
                </span>
                <h2 className="text-4xl md:text-6xl font-display font-medium text-brand-primary dark:text-white leading-tight">
                  {project.title}
                </h2>
              </div>

              <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 p-8 bg-gray-50 dark:bg-white/[0.02] rounded-3xl border border-gray-100 dark:border-white/10">
                <InfoItem icon={MapPin} label="Location" value={project.location} />
                <InfoItem icon={Calendar} label="Year" value={project.year} />
                <InfoItem icon={User} label="Client" value={project.client || 'Private Client'} />
                <InfoItem icon={CheckCircle2} label="Status" value="Completed" />
              </div>

              <div className="prose prose-xl prose-gray dark:prose-invert max-w-none">
                <h4 className="text-2xl font-bold text-brand-primary dark:text-white mb-6 border-l-4 border-brand-accent pl-4">Project Overview</h4>
                <p className="text-gray-600 dark:text-gray-400 leading-relaxed text-lg">
                  {project.longDescription || project.description}
                </p>
              </div>

              {project.keyFeatures && (
                <div>
                  <h4 className="text-2xl font-bold text-brand-primary dark:text-white mb-6">Key Engineering Features</h4>
                  <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {project.keyFeatures.map((feature, i) => (
                      <div key={i} className="flex items-center gap-4 p-4 bg-white dark:bg-white/[0.02] border border-gray-100 dark:border-white/10 rounded-2xl shadow-sm">
                        <div className="w-3 h-3 rounded-full bg-brand-accent shrink-0" />
                        <span className="text-sm font-bold text-gray-700 dark:text-gray-300">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Bottom Section: Media (Videos & Pictures) */}
            <div className="space-y-12 border-t border-gray-100 dark:border-white/10 pt-16">
              <div className="text-center">
                <h3 className="text-3xl font-display font-medium text-brand-primary dark:text-white mb-2">Visual Documentation</h3>
                <p className="text-gray-500 dark:text-gray-400">Project milestones and finished delivery.</p>
              </div>

              {/* Main Video (If any) */}
              {project.videoUrl ? (
                <div className="max-w-5xl mx-auto">
                  <div className="rounded-[2.5rem] overflow-hidden aspect-video bg-black shadow-2xl relative group">
                    <iframe
                      src={project.videoUrl}
                      className="w-full h-full"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    ></iframe>
                  </div>
                  <p className="mt-4 text-center text-sm text-gray-400 italic">Project walkthrough video</p>
                </div>
              ) : (
                <div className="max-w-5xl mx-auto rounded-[2.5rem] overflow-hidden shadow-2xl">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-auto object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
              )}

              {/* Gallery Grid */}
              {project.gallery && project.gallery.length > 0 && (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {project.gallery.map((img, i) => (
                    <motion.div 
                      key={i} 
                      whileHover={{ scale: 1.02 }}
                      className="rounded-3xl overflow-hidden aspect-[4/3] shadow-md hover:shadow-xl transition-all"
                    >
                      <img 
                        src={img} 
                        alt={`Gallery ${i}`} 
                        className="w-full h-full object-cover" 
                        referrerPolicy="no-referrer" 
                      />
                    </motion.div>
                  ))}
                  {/* If there was a video, but we showed image instead, add it to gallery or vice versa. 
                      Actually, let's just make sure the gallery looks good if we just have image. */}
                </div>
              )}
              
              <div className="flex justify-center pt-8">
                <button 
                  onClick={() => openInquiry(`Discussion: ${project.title}`)}
                  className="px-12 py-5 bg-brand-primary text-white rounded-2xl font-bold text-lg hover:bg-brand-accent transition-all shadow-2xl shadow-brand-primary/20 transform hover:-translate-y-1"
                >
                  Start Your Project Discussion
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}

function InfoItem({ icon: Icon, label, value }: { icon: any; label: string; value: string }) {
  return (
    <div className="flex gap-3 items-center">
      <div className="p-2.5 bg-white dark:bg-white/5 rounded-xl text-brand-accent shadow-sm">
        <Icon size={18} />
      </div>
      <div>
        <div className="text-[10px] font-bold uppercase tracking-widest text-gray-400">{label}</div>
        <div className="text-sm font-bold text-brand-primary dark:text-white">{value}</div>
      </div>
    </div>
  );
}
