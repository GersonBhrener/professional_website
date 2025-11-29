import React, { useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Clock, Building2, ExternalLink } from 'lucide-react';
import { coursesData } from '../data/courses';

const CertificateViewer: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const course = coursesData.find(c => c.id === id);

  // Scroll to top on mount
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  if (!course) {
    return (
      <div className="min-h-screen w-full bg-brand-dark flex flex-col items-center justify-center text-white">
        <h2 className="text-2xl font-bold mb-4">Curso não encontrado</h2>
        <button 
          onClick={() => navigate('/formacao')}
          className="text-brand-gold hover:underline flex items-center gap-2"
        >
          <ArrowLeft size={20} /> Voltar para Formação
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen w-full bg-brand-dark pt-24 px-4 md:px-8 pb-8 flex flex-col">
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="container mx-auto max-w-6xl h-full flex flex-col flex-grow"
      >
        {/* Header with Back Button */}
        <div className="mb-6">
          <Link 
            to="/formacao" 
            className="inline-flex items-center gap-2 text-gray-400 hover:text-brand-gold transition-colors mb-6 group"
          >
            <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
            Voltar para lista de cursos
          </Link>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-gray-800 pb-6">
            <div>
              <div className="flex items-center gap-2 text-brand-gold mb-2 font-mono text-sm font-bold uppercase tracking-wider">
                <Building2 size={16} />
                {course.institution}
              </div>
              <h1 className="text-2xl md:text-4xl font-bold text-white leading-tight">
                {course.title}
              </h1>
            </div>
            
            <div className="flex items-center gap-4 shrink-0">
               <div className="flex items-center gap-2 bg-white/5 px-4 py-2 rounded-lg border border-white/10">
                 <Clock size={18} className="text-gray-400" />
                 <span className="text-gray-200 font-medium">{course.duration}</span>
               </div>
               
               {/* Fallback link if iframe fails */}
               <a 
                 href={course.certificateUrl} 
                 target="_blank" 
                 rel="noreferrer"
                 className="md:hidden flex items-center gap-2 bg-brand-gold/10 text-brand-gold px-4 py-2 rounded-lg border border-brand-gold/20"
               >
                 <ExternalLink size={18} />
                 Abrir
               </a>
            </div>
          </div>
        </div>

        {/* Certificate Viewer (Iframe) */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="flex-grow bg-white rounded-lg overflow-hidden shadow-2xl border border-gray-700 relative min-h-[60vh]"
        >
          <div className="absolute inset-0 bg-gray-900 flex items-center justify-center z-0">
            <span className="text-gray-500 animate-pulse">Carregando certificado...</span>
          </div>
          <iframe
            src={course.certificateUrl}
            title={`Certificado: ${course.title}`}
            className="w-full h-full absolute inset-0 z-10"
            allowFullScreen
          />
          {/* Overlay to discourage direct download if needed, though PDF viewers handle this differently. 
              Since it's a web link, we just display it. */}
        </motion.div>

      </motion.div>
    </div>
  );
};

export default CertificateViewer;