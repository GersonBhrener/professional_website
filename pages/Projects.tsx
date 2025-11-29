import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FolderKanban, ArrowRight, BarChart3 } from 'lucide-react';
import { projectsData } from '../data/projects';

// Group projects by category
const groupedProjects = projectsData.reduce((acc, project) => {
  if (!acc[project.category]) {
    acc[project.category] = [];
  }
  acc[project.category].push(project);
  return acc;
}, {} as Record<string, typeof projectsData>);

const Projects: React.FC = () => {
  return (
    <div className="min-h-screen w-full bg-brand-dark pt-28 pb-16 px-6">
      <div className="container mx-auto max-w-7xl">
        
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center gap-4 mb-16 border-b border-gray-800 pb-6"
        >
          <div className="p-3 bg-brand-gray rounded-lg border border-white/10 shadow-lg shadow-brand-gold/5">
             <FolderKanban size={32} className="text-white" />
          </div>
          <div>
            <h1 className="text-4xl font-bold text-white">Projetos</h1>
            <p className="text-gray-400 mt-1">Cases práticos e soluções de dados desenvolvidas.</p>
          </div>
        </motion.div>

        {/* Categories Loop */}
        {Object.entries(groupedProjects).map(([category, projects], catIndex) => (
          <motion.div 
            key={category}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: catIndex * 0.1 }}
            className="mb-16 last:mb-0"
          >
            {/* Category Title */}
            <div className="flex items-center gap-3 mb-8">
              <BarChart3 className="text-brand-gold" size={24} />
              <h2 className="text-2xl font-bold text-white uppercase tracking-wider">{category}</h2>
            </div>

            {/* Projects Grid (Three Columns) */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {projects.map((project, i) => (
                <Link to={`/projetos/${project.id}`} key={project.id} className="group h-full">
                  <motion.div
                    whileHover={{ y: -5 }}
                    className="flex flex-col h-full bg-brand-gray/30 border border-white/5 rounded-xl overflow-hidden hover:border-brand-gold/40 hover:shadow-2xl hover:shadow-brand-gold/5 transition-all duration-300"
                  >
                    {/* Thumbnail Image */}
                    <div className="relative h-48 overflow-hidden border-b border-white/5">
                      <div className="absolute inset-0 bg-brand-dark/20 group-hover:bg-transparent transition-colors z-10"></div>
                      <img 
                        src={project.thumbnailUrl} 
                        alt={project.title}
                        className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 ease-out"
                      />
                    </div>

                    {/* Content */}
                    <div className="p-5 flex flex-col flex-grow">
                      <h3 className="text-lg font-bold text-white mb-3 group-hover:text-brand-gold transition-colors line-clamp-2">
                        {project.title}
                      </h3>
                      
                      <p className="text-gray-400 text-sm leading-relaxed mb-4 flex-grow line-clamp-3">
                        {project.shortDescription}
                      </p>

                      <div className="flex items-center text-brand-gold text-xs font-semibold uppercase tracking-wider mt-auto group-hover:gap-2 transition-all">
                        Ver Projeto <ArrowRight size={16} className="ml-2" />
                      </div>
                    </div>
                  </motion.div>
                </Link>
              ))}
            </div>
          </motion.div>
        ))}

      </div>
    </div>
  );
};

export default Projects;