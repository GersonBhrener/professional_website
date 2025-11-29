import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, MapPin, Mail, Linkedin } from 'lucide-react';

const About: React.FC = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1 }
  };

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      exit={{ opacity: 0 }}
      variants={containerVariants}
      className="min-h-screen w-full bg-brand-dark pt-28 pb-16 px-6"
    >
      {/* Increased max-width to decrease side margins */}
      <div className="container mx-auto max-w-6xl">
        {/* Header */}
        <motion.div variants={itemVariants} className="border-l-4 border-brand-gold pl-6 mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-2">Sobre mim</h1>
          <p className="text-brand-gold font-mono text-lg md:text-xl font-bold">
            Analista de Dados | Analista de Business Intelligence | Eng. de Dados em formação
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          
          {/* Sidebar / Info Card */}
          <motion.div variants={itemVariants} className="md:col-span-1">
            <div className="bg-brand-gray rounded-lg p-6 shadow-lg border border-white/5 sticky top-28">
               <h3 className="text-white font-semibold mb-6 border-b border-gray-700 pb-2 text-lg">Informações</h3>
               
               <ul className="space-y-4">
                 {/* Increased text size from text-sm to text-base */}
                 <li className="flex items-start gap-3 text-gray-400 text-base">
                   <Calendar className="text-brand-gold shrink-0 mt-1" size={18} />
                   <span>10/12/1990</span>
                 </li>
                 <li className="flex items-start gap-3 text-gray-400 text-base">
                   <MapPin className="text-brand-gold shrink-0 mt-1" size={18} />
                   <span>Belo Horizonte – MG</span>
                 </li>
                 <li className="flex items-start gap-3 text-gray-400 text-base">
                   <Mail className="text-brand-gold shrink-0 mt-1" size={18} />
                   <a href="mailto:gersonbhrener@outlook.com" className="hover:text-white transition-colors break-all">
                     gersonbhrener@outlook.com
                   </a>
                 </li>
                 <li className="flex items-start gap-3 text-gray-400 text-base">
                   <Linkedin className="text-brand-gold shrink-0 mt-1" size={18} />
                   <a href="https://www.linkedin.com/in/gersonbhrener" target="_blank" rel="noreferrer" className="hover:text-white transition-colors">
                     /in/gersonbhrener
                   </a>
                 </li>
               </ul>
            </div>
          </motion.div>

          {/* Main Content */}
          <motion.div variants={itemVariants} className="md:col-span-2 space-y-8 text-gray-300 leading-relaxed">
            
            {/* Added prose-xl to increase main text size further */}
            <div className="prose prose-xl prose-invert max-w-none">
              <p className="mb-6">
                Nos últimos três anos, tenho gerenciado pipelines ETL em produção, desenvolvido dashboards e fornecido suporte as áreas de negócios com análises de dados com ética e responsabilidade. Já modelei data warehouses em PostgreSQL na Azure. Entreguei painéis feitos Power BI que foram utilizados mensalmente por coordenadores, diretores e gerentes. Conduzi projetos de qualidade de atendimento que melhoraram os indicadores de NPS, CSAT que reduziram reclamações e melhoraram o nível de atendimento.
              </p>

              <p className="mb-6">
                Comecei na área de tecnologia construindo infraestrutura tecnológica do zero, utilizando Microsoft 365, Active Directory e Sharepoint. Depois, migrei para automações com Power Automate.
              </p>

              <p className="mb-6">
                Desde 2022, estou trabalhando em Business Intelligence e Engenharia de Dados.
              </p>

              <p className="mb-6">
                Hoje, paralelamente ao término da pós-graduação em Engenharia de Dados pela Data Science Academy, utilizo Python, SQL, Power BI (com DAX avançado), Docker, Terraform e serviços AWS/Azure. Meu foco é entregar soluções robustas, escaláveis e que entreguem resultados explícitos.
              </p>

              <p className="mb-6">
                Eu escolhi trabalhar com dados, pois acredito que decisões devem ser tomadas em cima de negócios, não de intuições. Vejo valor no momento em que um dashboard que fiz é utilizado para embasar uma decisão ou quando um pipeline que criei passa a rodar 24/7, com pouca intervenção.
              </p>
              
              <p className="text-white font-medium mt-6">
                Se sua empresa precisa de alguém que tenha conhecimento técnico para entender a visão de negócio e que entrega valor desde o primeiro sprint, estarei à disposição.
              </p>
            </div>

          </motion.div>

        </div>
      </div>
    </motion.div>
  );
};

export default About;