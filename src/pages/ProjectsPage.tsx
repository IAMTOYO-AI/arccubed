import { motion } from 'motion/react';
import { PROJECTS } from '../constants';
import { ArrowLeft, MapPin, Play, ExternalLink } from 'lucide-react';
import { useState, useEffect } from 'react';
import { Project } from '../types';
import ProjectModal from '../components/ProjectModal';
import { Link } from 'react-router-dom';

export default function ProjectsPage() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <Link to="/" className="inline-flex items-center gap-2 text-brand-accent font-bold hover:gap-3 transition-all mb-8 group">
            <ArrowLeft size={20} />
            Back to Home
          </Link>
          
          <h1 className="text-5xl md:text-7xl font-display font-medium text-brand-primary mb-6">
            Our Full <span className="text-brand-accent italic">Project Archive.</span>
          </h1>
          <p className="text-gray-500 max-w-2xl text-lg">
            Explore the complete history of engineering excellence delivered by Arccubed Concept across multiple industrial and residential sectors.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {PROJECTS.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05 }}
              onClick={() => setSelectedProject(project)}
              className="group bg-white rounded-[2.5rem] overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 cursor-pointer border border-gray-100 flex flex-col"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-brand-primary/20 group-hover:bg-transparent transition-colors" />
                <div className="absolute top-4 left-4">
                  <span className="bg-brand-accent text-white text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full shadow-lg">
                    {project.category}
                  </span>
                </div>
                {project.videoUrl && (
                  <div className="absolute top-4 right-4 p-2 bg-white/20 backdrop-blur-md rounded-full border border-white/30 text-white">
                    <Play size={16} fill="white" />
                  </div>
                )}
              </div>

              <div className="p-8 flex-grow flex flex-col">
                <div className="flex items-center gap-2 text-gray-400 text-xs font-bold uppercase tracking-widest mb-4">
                  <MapPin size={12} className="text-brand-accent" />
                  {project.location}
                </div>
                <h3 className="text-2xl font-display font-medium text-brand-primary mb-4 group-hover:text-brand-accent transition-colors">
                  {project.title}
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed mb-8 line-clamp-3">
                  {project.description}
                </p>
                
                <div className="mt-auto pt-6 border-t border-gray-50 flex justify-between items-center">
                  <span className="text-brand-primary/40 font-mono text-xs tracking-widest uppercase">Est. {project.year}</span>
                  <div className="flex items-center gap-2 text-brand-primary font-bold text-xs uppercase tracking-widest">
                    Study Project
                    <ExternalLink size={14} />
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <ProjectModal 
        project={selectedProject} 
        onClose={() => setSelectedProject(null)} 
      />
    </div>
  );
}
