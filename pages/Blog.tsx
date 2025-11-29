import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Construction, PenTool, Hash, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const Blog: React.FC = () => {
  return (
    <div className="min-h-screen w-full bg-brand-dark pt-28 pb-16 px-6">
      <div className="container mx-auto max-w-6xl">
        
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center gap-4 mb-16 border-b border-gray-800 pb-6"
        >
          <div className="p-3 bg-brand-gray rounded-lg border border-white/10 shadow-lg shadow-brand-gold/5">
             <BookOpen size={32} className="text-white" />
          </div>
          <div>
            <h1 className="text-4xl font-bold text-white">Blog</h1>
            <p className="text-gray-400 mt-1">Artigos técnicos, tutoriais e insights sobre dados.</p>
          </div>
        </motion.div>

        {/* Under Construction Content */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="flex flex-col items-center justify-center py-20 bg-brand-gray/20 rounded-2xl border border-white/5 border-dashed"
        >
          <div className="relative mb-8">
            <div className="absolute inset-0 bg-brand-gold/20 blur-2xl rounded-full"></div>
            <div className="relative p-6 bg-brand-dark rounded-full border-2 border-brand-gold/30">
              <PenTool size={48} className="text-brand-gold" />
            </div>
          </div>

          <h2 className="text-3xl font-bold text-white mb-4 text-center">Em Construção</h2>
          
          <p className="text-gray-400 text-center max-w-lg mb-10 leading-relaxed">
            Estou preparando conteúdos aprofundados sobre Engenharia de Dados, Business Intelligence e Analytics. Em breve, esta página contará com artigos técnicos, estudos de caso e tutoriais.
          </p>

          {/* Feature Preview (What to expect) */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-3xl w-full px-6">
            <div className="p-4 bg-black/20 rounded-lg border border-white/5 text-center">
              <div className="mx-auto w-10 h-10 bg-blue-500/10 rounded flex items-center justify-center mb-3">
                <Hash size={20} className="text-blue-400" />
              </div>
              <h3 className="text-white font-semibold mb-1">Tags & Categorias</h3>
              <p className="text-xs text-gray-500">Navegação filtrada por tecnologia</p>
            </div>
            
            <div className="p-4 bg-black/20 rounded-lg border border-white/5 text-center">
              <div className="mx-auto w-10 h-10 bg-purple-500/10 rounded flex items-center justify-center mb-3">
                <BookOpen size={20} className="text-purple-400" />
              </div>
              <h3 className="text-white font-semibold mb-1">Estudos de Caso</h3>
              <p className="text-xs text-gray-500">Detalhamento técnico de projetos reais</p>
            </div>

            <div className="p-4 bg-black/20 rounded-lg border border-white/5 text-center">
              <div className="mx-auto w-10 h-10 bg-green-500/10 rounded flex items-center justify-center mb-3">
                <Construction size={20} className="text-green-400" />
              </div>
              <h3 className="text-white font-semibold mb-1">Melhores Práticas</h3>
              <p className="text-xs text-gray-500">Arquitetura, ETL e Governança</p>
            </div>
          </div>

          <div className="mt-12">
            <Link 
              to="/projetos" 
              className="inline-flex items-center gap-2 text-brand-gold hover:text-white transition-colors font-semibold uppercase tracking-wider text-sm"
            >
              Ver Projetos enquanto isso <ArrowRight size={16} />
            </Link>
          </div>
        </motion.div>

      </div>
    </div>
  );
};

export default Blog;