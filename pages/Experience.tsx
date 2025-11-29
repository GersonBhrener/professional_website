import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Calendar, Building2, ArrowRight, Target, Database, LayoutTemplate, Settings } from 'lucide-react';

interface ExperienceItem {
  id: number;
  role: string;
  company: string;
  period: string;
  description: string[];
  techStack: string[];
  icon: React.ReactNode;
}

const experiences: ExperienceItem[] = [
  {
    id: 1,
    role: "Analista de Dados e Processos",
    company: "Valenet",
    period: "Out 2024 – Abr 2025",
    icon: <Target size={20} />,
    techStack: ["Power BI", "KPIs", "Teste A/B", "Análise de Qualidade"],
    description: [
      "Responsável pela construção e monitoramentos dos indicadores de qualidade e auditoria das equipes de Experiência do Cliente e Qualidade.",
      "Gestão de métricas: média de nota de monitoria, quantidade de agentes/monitores, qualidade total/zero, análise de quartil, etc.",
      "Construção do dashboard de qualidade em Power BI para o setor de Experiência do Cliente e Qualidade de Atendimento.",
      "Apresentação e envio mensal de resultados para o time de Experiência do Cliente, Qualidade e todos os times envolvidos.",
      "Realização de análise e estimativa amostral para testes A/B na Jornada do Cliente."
    ]
  },
  {
    id: 2,
    role: "Trainee em Business Intelligence",
    company: "Rehagro",
    period: "Jul 2023 - Abr 2024",
    icon: <Database size={20} />,
    techStack: ["SQL", "Python", "Azure", "BPMN", "ETL", "Digibee"],
    description: [
      "Modelagem de KPIs e consolidação de conceitos de negócios para os setores financeiros, ensino e consultoria.",
      "Design de processos básicos: BPMN e automação de procedimentos manuais.",
      "Data Quality: Assegurar a qualidade dos dados e consistência via ETL.",
      "Uso de SQL na criação, manutenção e monitoramento do Data Warehouse Analítico em PostgreSQL em nuvem Azure.",
      "Construção de pipelines de dados extraindo informações via API (Python, Digibee, Hubspot) para BI.",
      "Construção de dashboards e métricas por meio do Power BI e Excel."
    ]
  },
  {
    id: 3,
    role: "Estágios I & II em Business Intelligence",
    company: "Rehagro",
    period: "Nov 2022 - Jul 2023",
    icon: <LayoutTemplate size={20} />,
    techStack: ["Alteryx", "MySQL", "PostgreSQL", "Machine Learning", "Power BI"],
    description: [
      "Elaboração e refatoração de fluxos de dados orientados à Business Intelligence (extração, tratamento, carga e insights).",
      "Extração de dados e modelagem relacional via SQL (MySQL e PostgreSQL) e APIs de sistemas transacionais.",
      "Processamento ETL em softwares Power BI e Alteryx.",
      "Elaboração e melhorias de dashboards e métricas relevantes ao negócio Agro.",
      "Análise de Dados utilizando estatística descritiva.",
      "Utilização de modelos de Machine Learning Supervisionados: Regressão Linear e Múltipla."
    ]
  },
  {
    id: 4,
    role: "Estágio em Transformação Digital & TI",
    company: "Grid Energia",
    period: "Nov 2021 – Jun 2022",
    icon: <Settings size={20} />,
    techStack: ["Power Automate", "SharePoint", "Microsoft 365", "RPA", "Infraestrutura"],
    description: [
      "Implementação da área de TI: infraestrutura, dispositivos, políticas de segurança, licenças e treinamentos.",
      "Elaboração da intranet: SharePoint.",
      "Administração Microsoft 365: Active Directory, Exchange, Conformidades e Segurança.",
      "Automatização de Processos (RPA) com Power Automate e design de microsserviços.",
      "Apoio em Analytics e BI na área de Marketing e Vendas (Data-driven).",
      "Estudos, levantamentos e negociação com stakeholders na área de TI."
    ]
  }
];

const Experience: React.FC = () => {
  return (
    <div className="min-h-screen w-full bg-brand-dark pt-28 pb-16 px-6 relative overflow-hidden">
      
      {/* Background Decorative Elements */}
      <div className="absolute top-40 left-0 w-64 h-64 bg-brand-gold/5 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-20 right-0 w-96 h-96 bg-blue-900/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="container mx-auto max-w-5xl relative z-10">
        
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center gap-4 mb-16 border-b border-gray-800 pb-6"
        >
          <div className="p-3 bg-brand-gray rounded-lg border border-white/10 shadow-lg shadow-brand-gold/5">
             <Briefcase size={32} className="text-white" />
          </div>
          <div>
            <h1 className="text-4xl font-bold text-white">Experiência Profissional</h1>
            <p className="text-gray-400 mt-1">Minha trajetória corporativa e projetos realizados.</p>
          </div>
        </motion.div>

        {/* Timeline Container */}
        <div className="relative">
          {/* Vertical Line (The Pipeline) */}
          <div className="absolute left-[28px] md:left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-brand-gold via-gray-700 to-gray-800 rounded-full md:-translate-x-1/2"></div>

          <div className="space-y-12">
            {experiences.map((item, index) => (
              <motion.div 
                key={item.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`relative flex flex-col md:flex-row items-center gap-8 ${
                  index % 2 === 0 ? 'md:flex-row-reverse' : ''
                }`}
              >
                {/* Central Node */}
                <div className="absolute left-[28px] md:left-1/2 top-0 md:top-8 w-4 h-4 md:-translate-x-1/2 z-20 flex items-center justify-center">
                   <div className="w-4 h-4 bg-brand-dark border-4 border-brand-gold rounded-full shadow-[0_0_10px_rgba(212,175,55,0.5)]"></div>
                </div>

                {/* Date Badge (Opposite Side on Desktop) */}
                <div className={`w-full md:w-1/2 flex ${index % 2 === 0 ? 'md:justify-start' : 'md:justify-end'} pl-16 md:pl-0 md:pr-12 md:order-1`}>
                  <div className={`hidden md:flex items-center gap-2 text-brand-gold font-mono font-bold py-1 px-3 rounded border border-brand-gold/20 bg-brand-gold/5 ${index % 2 === 0 ? 'ml-12' : 'mr-12'}`}>
                    <Calendar size={16} />
                    {item.period}
                  </div>
                </div>

                {/* Card Content */}
                <div className="w-full md:w-1/2 pl-16 md:pl-0">
                  <div className={`relative bg-brand-gray/40 backdrop-blur-md p-6 rounded-xl border border-white/5 hover:border-brand-gold/40 transition-all duration-300 group shadow-lg ${
                    index % 2 === 0 ? 'md:mr-12' : 'md:ml-12'
                  }`}>
                    
                    {/* Mobile Date (Visible only on mobile) */}
                    <div className="md:hidden inline-flex items-center gap-2 text-brand-gold font-mono font-bold text-sm mb-3 py-1 px-2 rounded border border-brand-gold/20 bg-brand-gold/5">
                       <Calendar size={14} />
                       {item.period}
                    </div>

                    {/* Header */}
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="text-xl font-bold text-white group-hover:text-brand-gold transition-colors">
                          {item.role}
                        </h3>
                        <div className="flex items-center gap-2 text-gray-400 font-medium mt-1">
                          <Building2 size={16} />
                          {item.company}
                        </div>
                      </div>
                      <div className="p-2 bg-brand-dark rounded-lg text-brand-gold border border-white/5">
                        {item.icon}
                      </div>
                    </div>

                    {/* Description List */}
                    <ul className="space-y-3 mb-6">
                      {item.description.map((desc, i) => (
                        <li key={i} className="flex items-start gap-3 text-gray-300 text-sm leading-relaxed">
                          <ArrowRight size={16} className="shrink-0 text-brand-gold/50 mt-1" />
                          <span>{desc}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Tech Stack Tags */}
                    <div className="flex flex-wrap gap-2 pt-4 border-t border-white/5">
                      {item.techStack.map((tech, i) => (
                        <span 
                          key={i} 
                          className="text-xs font-semibold px-2.5 py-1 rounded bg-white/5 text-gray-400 border border-white/5 hover:bg-brand-gold/10 hover:text-brand-gold hover:border-brand-gold/20 transition-colors cursor-default"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                  </div>
                </div>

              </motion.div>
            ))}
          </div>

          {/* Bottom Terminator */}
          <div className="absolute left-[28px] md:left-1/2 bottom-0 w-3 h-3 bg-gray-700 rounded-full md:-translate-x-1/2 translate-y-1"></div>
        </div>
        
        <div className="mt-20 text-center">
            <p className="text-gray-500 italic">
                "Dados são apenas números até que se tornem inteligência."
            </p>
        </div>

      </div>
    </div>
  );
};

export default Experience;
