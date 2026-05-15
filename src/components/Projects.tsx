import { motion } from 'motion/react';
import { PROJECTS } from '../constants';
import { ExternalLink, MapPin, Play } from 'lucide-react';
import { useState } from 'react';
import { Project } from '../types';
import ProjectModal from './ProjectModal';
import { Link } from 'react-router-dom';

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const featuredProjects = PROJECTS.slice(0, 4);

  return (
    <section id="projects" className="py-24 bg-white dark:bg-brand-primary overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-sm font-semibold tracking-[.25em] text-brand-orange uppercase mb-4">Portfolio</h2>
            <h3 className="text-4xl md:text-5xl font-display font-medium text-brand-primary dark:text-white leading-tight">
              A record of <span className="text-brand-accent italic">Reliability.</span>
            </h3>
          </div>
          <Link to="/projects" className="text-brand-primary dark:text-gray-400 border-b-2 border-brand-primary dark:border-gray-700 pb-1 font-bold text-sm tracking-wider hover:text-brand-accent hover:border-brand-accent transition-all">
            VIEW ALL PROJECTS
          </Link>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {featuredProjects.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, x: idx % 2 === 0 ? -20 : 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.1 }}
              onClick={() => setSelectedProject(project)}
              className="relative group rounded-3xl overflow-hidden aspect-[4/3] md:aspect-[16/10] cursor-pointer"
            >
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-primary/90 via-brand-primary/20 to-transparent"></div>
              
              {/* Play Icon if project has video */}
              {project.videoUrl && (
                <div className="absolute top-6 right-6 p-3 bg-white/20 backdrop-blur-md rounded-full border border-white/30 text-white opacity-0 group-hover:opacity-100 transition-opacity">
                  <Play size={20} fill="white" />
                </div>
              )}

              <div className="absolute bottom-0 left-0 right-0 p-8 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                <div className="flex items-center gap-3 mb-4">
                  <span className="bg-brand-accent text-white text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full">
                    {project.category}
                  </span>
                  <div className="flex items-center gap-1 text-gray-300 text-xs text-nowrap truncate max-w-[150px]">
                    <MapPin size={12} />
                    {project.location}
                  </div>
                </div>
                <h4 className="text-2xl font-display font-medium text-white mb-2">{project.title}</h4>
                <p className="text-gray-400 text-sm max-w-md opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100 line-clamp-2">
                  {project.description}
                </p>
                
                <div className="mt-6 pt-6 border-t border-white/10 flex justify-between items-center">
                  <span className="text-white font-mono text-sm tracking-widest opacity-60">EST. {project.year}</span>
                  <div className="flex items-center gap-2 text-white font-bold text-xs uppercase tracking-widest group-hover:text-brand-accent transition-colors">
                    VIEW DETAILS
                    <ExternalLink size={14} />
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Project Modal */}
      <ProjectModal 
        project={selectedProject} 
        onClose={() => setSelectedProject(null)} 
      />
    </section>
  );
}
