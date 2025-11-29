import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { GraduationCap, Award, Calendar, BookOpen, ChevronRight, CircuitBoard } from 'lucide-react';
import { coursesData } from '../data/courses';

interface AcademicItem {
  id: number;
  level: string;
  course: string;
  institution: string;
  period: string;
  status: string;
  description?: string;
}

const academicData: AcademicItem[] = [
  {
    id: 1,
    level: "Pós-Graduação",
    course: "Engenharia de Dados",
    institution: "Data Science Academy",
    period: "2024 - Presente",
    status: "Em andamento",
    description: "Especialização focada em arquitetura de Big Data, Pipelines ETL/ELT e Cloud Computing."
  },
  {
    id: 2,
    level: "Bacharelado",
    course: "Engenharia de Sistemas",
    institution: "UFMG - Universidade Federal de Minas Gerais",
    period: "2023 - 2024",
    status: "Interrompido (4 períodos)",
    description: "Foco em fundamentos de engenharia, algoritmos complexos e sistemas distribuídos."
  },
  {
    id: 3,
    level: "Tecnólogo",
    course: "Análise e Desenvolvimento de Sistemas",
    institution: "Uniasselvi",
    period: "2020 - 2023",
    status: "Concluído",
    description: "Formação sólida em desenvolvimento de software, banco de dados e gestão de projetos de TI."
  }
];

// Group courses by institution
const groupedCourses = coursesData.reduce((acc, course) => {
  if (!acc[course.institution]) {
    acc[course.institution] = [];
  }
  acc[course.institution].push(course);
  return acc;
}, {} as Record<string, typeof coursesData>);

const Education: React.FC = () => {
  return (
    <div className="min-h-screen w-full bg-brand-dark pt-28 pb-16 px-6">
      <div className="container mx-auto max-w-5xl">
        
        {/* Main Header */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center gap-4 mb-16 border-b border-gray-800 pb-6"
        >
          <div className="p-3 bg-brand-gray rounded-lg border border-white/10">
             <GraduationCap size={32} className="text-white" />
          </div>
          <div>
            <h1 className="text-4xl font-bold text-white">Formação</h1>
            <p className="text-gray-400 mt-1">Minha jornada acadêmica e qualificações profissionais.</p>
          </div>
        </motion.div>

        {/* Section 1: Academic Timeline */}
        <div className="mb-24">
          <h2 className="text-2xl font-bold text-brand-gold mb-10 flex items-center gap-2">
            <BookOpen size={24} /> Formação Acadêmica
          </h2>

          <div className="relative border-l-2 border-gray-700 ml-3 md:ml-6 space-y-12">
            {academicData.map((item, index) => (
              <motion.div 
                key={item.id}
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.2 }}
                className="relative pl-8 md:pl-12"
              >
                {/* Timeline Dot */}
                <div className="absolute -left-[9px] top-0 w-5 h-5 rounded-full bg-brand-dark border-4 border-brand-gold"></div>
                
                <div className="flex flex-col md:flex-row md:items-start gap-4 group">
                  {/* Date Badge */}
                  <div className="md:w-40 shrink-0">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-brand-gold/10 border border-brand-gold/20 text-brand-gold text-sm font-mono font-bold">
                      <Calendar size={14} />
                      {item.period}
                    </div>
                  </div>

                  {/* Content Card */}
                  <div className="flex-1 bg-brand-gray/40 p-6 rounded-xl border border-white/5 hover:border-brand-gold/30 transition-colors">
                    <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-2">
                      <div>
                        <span className="text-xs font-bold uppercase tracking-widest text-gray-500 block mb-1">
                          {item.level}
                        </span>
                        <h3 className="text-xl font-bold text-white group-hover:text-brand-gold transition-colors">
                          {item.course}
                        </h3>
                      </div>
                      {item.status === "Concluído" ? (
                        <span className="text-xs px-2 py-1 rounded bg-green-500/10 text-green-400 border border-green-500/20 mt-2 md:mt-0 inline-block text-center">
                          {item.status}
                        </span>
                      ) : item.status === "Em andamento" || item.status === "Cursando" ? (
                         <span className="text-xs px-2 py-1 rounded bg-blue-500/10 text-blue-400 border border-blue-500/20 mt-2 md:mt-0 inline-block text-center">
                          {item.status}
                        </span>
                      ) : (
                        <span className="text-xs px-2 py-1 rounded bg-gray-700 text-gray-400 mt-2 md:mt-0 inline-block text-center">
                          {item.status}
                        </span>
                      )}
                    </div>
                    
                    <div className="text-lg text-gray-300 mb-3 font-medium">
                      {item.institution}
                    </div>

                    {item.description && (
                      <p className="text-base text-gray-400 leading-relaxed border-l-2 border-gray-700 pl-3">
                        {item.description}
                      </p>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Section 2: Professional Courses */}
        <motion.div 
           initial={{ opacity: 0 }}
           whileInView={{ opacity: 1 }}
           viewport={{ once: true, amount: 0.1 }}
        >
          <h2 className="text-2xl font-bold text-brand-gold mb-12 flex items-center gap-2">
            <Award size={24} /> Formação Profissional & Cursos
          </h2>
          
          <div className="space-y-12">
            {Object.entries(groupedCourses).map(([institution, courses], groupIndex) => (
              <motion.div
                key={institution}
                initial={{ y: 20, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: groupIndex * 0.1 }}
                className="bg-brand-gray/30 rounded-2xl p-6 md:p-8 border border-white/5"
              >
                {/* Institution Header */}
                <div className="flex items-center gap-4 mb-8 pb-4 border-b border-gray-700/50">
                  <div className="w-16 h-16 bg-black rounded-lg flex items-center justify-center border border-brand-gold/20 shadow-lg shadow-brand-gold/5 shrink-0">
                     <CircuitBoard size={32} className="text-brand-gold" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-white uppercase tracking-wide">
                      {institution}
                    </h3>
                    <p className="text-gray-400 text-base mt-1">
                      Certificações e Cursos Livres (Clique nos cursos abaixo para ver o certificado de conclusão)
                    </p>
                  </div>
                </div>

                {/* Courses List */}
                <div className="grid gap-4">
                  {courses.map((course, i) => (
                    <Link 
                      key={course.id} 
                      to={`/certificado/${course.id}`}
                      className="group block"
                    >
                      <motion.div 
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.1 }}
                        className="flex items-center justify-between p-4 rounded-lg bg-brand-dark/50 border border-gray-800 hover:border-brand-gold/50 hover:bg-brand-gold/5 transition-all duration-300"
                      >
                        <div className="flex items-center gap-4">
                          <div className="w-2 h-2 rounded-full bg-gray-600 group-hover:bg-brand-gold transition-colors"></div>
                          <div>
                            <h4 className="text-gray-200 font-medium group-hover:text-white transition-colors">
                              {course.title}
                            </h4>
                            <span className="text-xs text-gray-500 font-mono mt-1 block">
                              {course.duration}
                            </span>
                          </div>
                        </div>
                        
                        <div className="text-gray-600 group-hover:text-brand-gold group-hover:translate-x-1 transition-all">
                          <ChevronRight size={20} />
                        </div>
                      </motion.div>
                    </Link>
                  ))}
                </div>

              </motion.div>
            ))}
          </div>
        </motion.div>

      </div>
    </div>
  );
};

export default Education;