import React from 'react';
import { motion } from 'framer-motion';
import { 
  Database, 
  BarChart3, 
  Server, 
  Code2, 
  Cloud, 
  Workflow, 
  Layers,
  Terminal,
  LineChart,
  Monitor
} from 'lucide-react';

// Interface for a skill item which can be a string or an object with sub-items
type SkillItem = string | { name: string; items: string[] };

interface SkillGroup {
  title: string;
  icon: React.ReactNode;
  skills: SkillItem[];
}

const skillData: SkillGroup[] = [
  {
    title: "Data Engineering & ETL",
    icon: <Server size={24} className="text-brand-gold" />,
    skills: [
      "Modelagem Relacional e Dimensional",
      "Pipelines ETL/ELT",
      "Conexão e Extração de Dados via API",
      "Data Warehouse",
      "Data Quality e Governança",
      "Integração de sistemas",
      "Alteryx"
    ]
  },
  {
    title: "Business Intelligence",
    icon: <BarChart3 size={24} className="text-brand-gold" />,
    skills: [
      "Power BI - ETL, Modelagem, DAX e Visualização de Dados",
      "Excel"
    ]
  },
  {
    title: "Analytics",
    icon: <LineChart size={24} className="text-brand-gold" />,
    skills: [
      "Análise Exploratória de Dados",
      "Estatística Descritiva",
      "Testes A/B",
      "Machine Learning básico"
    ]
  },
  {
    title: "Bancos de Dados",
    icon: <Database size={24} className="text-brand-gold" />,
    skills: [
      "PostgreSQL",
      "MySQL",
      "Azure SQL Server"
    ]
  },
  {
    title: "Programação & Scripting",
    icon: <Code2 size={24} className="text-brand-gold" />,
    skills: [
      {
        name: "Python",
        items: ["Numpy", "Pandas", "Matplotlib", "duckdb", "sqlite", "sqlalchemy"]
      },
      "SQL",
      "Shell Scripting",
      "C/C++",
      "HTML + CSS + Markdown"
    ]
  },
  {
    title: "Cloud & IaC",
    icon: <Cloud size={24} className="text-brand-gold" />,
    skills: [
      {
        name: "AWS",
        items: ["EC2"]
      },
      "Azure",
      "Docker",
      "Terraform",
      "Git / GitHub"
    ]
  },
  {
    title: "Automação & RPA",
    icon: <Workflow size={24} className="text-brand-gold" />,
    skills: [
      "Power Automate (Desktop/Cloud)"
    ]
  },
  {
    title: "Ambientes MS",
    icon: <Monitor size={24} className="text-brand-gold" />,
    skills: [
      "Microsoft 365 Admin",
      "SharePoint"
    ]
  },
  {
    title: "Outras Competências",
    icon: <Layers size={24} className="text-brand-gold" />,
    skills: [
      "BPMN",
      "Design de KPIs estratégicos",
      "Apresentação Executiva",
      {
        name: "Metodologia Ágil",
        items: ["Scrum"]
      }
    ]
  }
];

const Skills: React.FC = () => {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <div className="min-h-screen w-full bg-brand-dark pt-28 pb-16 px-6">
      <div className="container mx-auto max-w-6xl">
        
        {/* Header */}
        <div className="flex items-center gap-4 mb-12 border-b border-gray-800 pb-6">
          <div className="p-3 bg-brand-gray rounded-lg border border-white/10">
             <Terminal size={32} className="text-white" />
          </div>
          <div>
            <h1 className="text-4xl font-bold text-white">Skills & Competências</h1>
            <p className="text-gray-400 mt-1">Stack técnica e ferramentas que utilizo no dia a dia.</p>
          </div>
        </div>

        {/* Grid */}
        <motion.div 
          variants={container}
          initial="hidden"
          animate="show"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {skillData.map((group, index) => (
            <motion.div
              key={index}
              variants={item}
              whileHover={{ y: -5 }}
              className="bg-brand-gray/40 backdrop-blur-sm border border-white/5 rounded-xl p-6 hover:border-brand-gold/30 hover:bg-brand-gray/60 transition-all duration-300 group"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-black/30 rounded-lg group-hover:text-white transition-colors">
                  {group.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-100 group-hover:text-brand-gold transition-colors">
                  {group.title}
                </h3>
              </div>
              
              <div className="w-full h-px bg-gradient-to-r from-brand-gold/50 to-transparent mb-4 opacity-30 group-hover:opacity-100 transition-opacity"></div>

              <ul className="space-y-2">
                {group.skills.map((skill, i) => (
                  <li key={i} className="text-sm text-gray-400">
                    {typeof skill === 'string' ? (
                      <div className="flex items-start">
                        <span className="mr-2 text-brand-gold font-bold opacity-60">›</span>
                        {skill}
                      </div>
                    ) : (
                      <div>
                        <div className="flex items-start">
                          <span className="mr-2 text-brand-gold font-bold opacity-60">›</span>
                          {skill.name}
                        </div>
                        {/* Render Sub-items */}
                        <ul className="ml-5 mt-1 space-y-1 border-l border-gray-700 pl-3">
                          {skill.items.map((sub, j) => (
                            <li key={j} className="text-xs text-gray-500 flex items-center">
                              <span className="w-1 h-1 bg-gray-500 rounded-full mr-2"></span>
                              {sub}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </div>
  );
};

export default Skills;