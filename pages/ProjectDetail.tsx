
import React, { useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  ArrowLeft, 
  LayoutDashboard, 
  FileSpreadsheet, 
  Code2, 
  Database, 
  BarChart3, 
  ArrowRight,
  ArrowDown,
  ShieldCheck,
  Server,
  Lock,
  Activity,
  GitBranch,
  CheckCircle,
  AlertTriangle,
  Search,
  Terminal,
  CloudCog,
  Book,
  ExternalLink,
  Flag, // For Conclusion
  Milestone, // For Roadmap
  Target // For Actions
} from 'lucide-react';
import { projectsData } from '../data/projects';

const ProjectDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const project = projectsData.find(p => p.id === id);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!project) {
    return (
      <div className="min-h-screen w-full bg-brand-dark flex flex-col items-center justify-center text-white px-6">
        <h2 className="text-2xl font-bold mb-4">Projeto não encontrado</h2>
        <button 
          onClick={() => navigate('/projetos')}
          className="text-brand-gold hover:underline flex items-center gap-2"
        >
          <ArrowLeft size={20} /> Voltar para Projetos
        </button>
      </div>
    );
  }

  // Check specific projects for custom rendering
  const isGbTextil = project.id === "tendencias-vendas-gb-textil";
  const isCsat = project.id === "analise-csat";

  // Helper to render text with bold markers (**text**)
  const formatText = (text: string) => {
    const parts = text.split(/(\*\*.*?\*\*)/g);
    return parts.map((part, i) => {
      if (part.startsWith('**') && part.endsWith('**')) {
        return <strong key={i} className="text-white font-bold">{part.slice(2, -2)}</strong>;
      }
      return <span key={i}>{part}</span>;
    });
  };

  return (
    <div className="min-h-screen w-full bg-brand-dark pt-28 pb-16 px-6">
      <div className="container mx-auto max-w-6xl">
        
        {/* Navigation */}
        <Link 
          to="/projetos" 
          className="inline-flex items-center gap-2 text-gray-400 hover:text-brand-gold transition-colors mb-8 group"
        >
          <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
          Voltar para lista de projetos
        </Link>

        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-10"
        >
          <div className="flex items-center gap-2 text-brand-gold font-mono text-sm font-bold uppercase tracking-wider mb-3">
             <LayoutDashboard size={16} />
             {project.category}
          </div>
          <h1 className="text-3xl md:text-5xl font-bold text-white mb-6 leading-tight">
            {project.title}
          </h1>
        </motion.div>

        {/* Dashboard Embed */}
        {project.embedUrl && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="w-full aspect-video bg-black/50 border border-gray-800 rounded-xl overflow-hidden shadow-2xl mb-12 relative"
          >
            <iframe 
              title={project.title}
              width="100%" 
              height="100%" 
              src={project.embedUrl} 
              frameBorder="0" 
              allowFullScreen={true}
              className="absolute inset-0 w-full h-full"
            ></iframe>
          </motion.div>
        )}

        {/* Description Content */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-12"
        >
          {/* Main Text */}
          <div className="lg:col-span-8">
            <h2 className="text-2xl font-bold text-white mb-6 border-b border-gray-800 pb-2">Sobre o Projeto</h2>
            <div className="prose prose-lg prose-invert text-gray-300">
              {project.fullDescription.map((paragraph, idx) => (
                <p key={idx} className="mb-6 leading-relaxed text-justify">
                  {formatText(paragraph)}
                </p>
              ))}
            </div>

            {/* ============================================================================================== */}
            {/* CUSTOM SECTION FOR CSAT ANALYSIS */}
            {/* ============================================================================================== */}
            {isCsat && (
               <div className="mt-12 pt-10 border-t border-gray-800">
                  <h2 className="text-2xl font-bold text-white mb-8 flex items-center gap-3">
                     <div className="p-2 bg-brand-gray rounded border border-white/10 text-brand-gold">
                        <BarChart3 size={24} />
                     </div>
                     Análise de Performance
                  </h2>

                  <div className="bg-brand-gray/30 p-8 rounded-xl border border-white/5 shadow-xl">
                      <div className="flex items-center gap-2 mb-8">
                          <Search className="text-brand-gold" size={24} />
                          <h3 className="text-2xl font-bold text-white">Insights de Negócio</h3>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                          {/* Column 1 */}
                          <div className="space-y-8">
                              <div>
                                  <h4 className="text-white font-semibold mb-3 border-l-4 border-red-500 pl-3 text-lg">Alerta Crítico de Satisfação</h4>
                                  <p className="text-gray-300 leading-relaxed text-sm">
                                      O CSAT consolidado de <strong className="text-white">2,81</strong> (escala 1-5) é um indicador de risco severo. Com <strong className="text-red-400">45,07%</strong> dos clientes insatisfeitos contra apenas 34,04% satisfeitos, a operação enfrenta uma crise de percepção de qualidade que pode impactar o Churn.
                                  </p>
                              </div>
                              <div>
                                  <h4 className="text-white font-semibold mb-3 border-l-4 border-yellow-500 pl-3 text-lg">Gargalo de Eficiência</h4>
                                  <p className="text-gray-300 leading-relaxed text-sm">
                                      Apesar de um FCR razoável (57%), a <strong className="text-white">Taxa de Reabertura de 28,12%</strong> combinada com um TMA alto (~27 min) sugere que o cliente realiza um esforço excessivo para resolver problemas, gerando frustração.
                                  </p>
                              </div>
                          </div>

                          {/* Column 2 */}
                          <div className="space-y-8">
                              <div>
                                  <h4 className="text-white font-semibold mb-3 border-l-4 border-green-500 pl-3 text-lg">Dominância do WhatsApp</h4>
                                  <p className="text-gray-300 leading-relaxed text-sm">
                                      O WhatsApp concentra <strong className="text-white">31,64%</strong> do volume total. A tipologia "Reclamação" é a maior ofensora neste canal, gerando mais de 5.600 casos de insatisfação extrema.
                                  </p>
                              </div>

                              {/* Action Box */}
                              <div className="bg-black/20 p-5 rounded-lg border border-white/5 mt-4">
                                  <h4 className="text-brand-gold font-bold mb-3 flex items-center gap-2">
                                      <Target size={18} /> Ações Recomendadas
                                  </h4>
                                  <ul className="list-disc list-inside text-sm text-gray-400 space-y-2">
                                      <li>Capacitação intensiva para os 10 atendentes com maior índice de negativação.</li>
                                      <li>Revisão de scripts no WhatsApp para redução de TMA.</li>
                                      <li>Força-tarefa para análise de tickets reabertos ("Reclamação").</li>
                                  </ul>
                              </div>
                          </div>
                      </div>
                  </div>
               </div>
            )}


            {/* ============================================================================================== */}
            {/* CUSTOM DOCUMENTATION FOR GB TEXTIL */}
            {/* ============================================================================================== */}
            {isGbTextil && (
              <div className="mt-20 pt-10 border-t border-gray-800 space-y-20">
                
                {/* TITLE */}
                <div>
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-2">Documentação Técnica</h2>
                    <p className="text-brand-gold font-mono">Sistema de Integração de Dados de Vendas - v1.0</p>
                </div>

                {/* 1. ARQUITETURA DA SOLUÇÃO */}
                <section>
                    <div className="flex items-center gap-3 mb-6">
                        <div className="p-2 bg-brand-gray rounded border border-white/10 text-brand-gold">
                            <GitBranch size={24} />
                        </div>
                        <h3 className="text-2xl font-bold text-white">1. Arquitetura da Solução</h3>
                    </div>

                    <div className="bg-brand-gray/30 p-8 rounded-xl border border-white/5 overflow-hidden relative">
                        {/* Architecture Visual Flow */}
                        <div className="flex flex-col md:flex-row justify-between items-center gap-6 relative z-10">
                            {/* Step 1 */}
                            <div className="text-center w-full md:w-auto group">
                                <div className="w-20 h-20 mx-auto bg-black/50 rounded-2xl border border-green-500/30 flex items-center justify-center mb-4 shadow-[0_0_15px_rgba(34,197,94,0.1)] group-hover:border-green-500/50 transition-all">
                                    <FileSpreadsheet size={32} className="text-green-400" />
                                </div>
                                <h4 className="text-white font-bold">Google Sheets</h4>
                                <span className="text-xs text-gray-400 bg-white/5 px-2 py-1 rounded mt-2 inline-block">Fonte / ERP Simulado</span>
                            </div>

                            {/* Arrow */}
                            <div className="hidden md:block h-[2px] flex-1 bg-gradient-to-r from-green-500/20 to-blue-500/20 mx-4 relative">
                                <div className="absolute right-0 -top-1.5 w-3 h-3 border-t-2 border-r-2 border-blue-500/30 rotate-45"></div>
                                <div className="absolute top-[-20px] left-1/2 -translate-x-1/2 text-[10px] text-gray-500 font-mono uppercase tracking-wider">JSON API</div>
                            </div>
                            <ArrowRight className="md:hidden text-gray-600 my-2 rotate-90" />

                            {/* Step 2 */}
                            <div className="text-center w-full md:w-auto group">
                                <div className="w-20 h-20 mx-auto bg-black/50 rounded-2xl border border-blue-500/30 flex items-center justify-center mb-4 shadow-[0_0_15px_rgba(59,130,246,0.1)] group-hover:border-blue-500/50 transition-all">
                                    <Code2 size={32} className="text-blue-400" />
                                </div>
                                <h4 className="text-white font-bold">Python ETL</h4>
                                <span className="text-xs text-gray-400 bg-white/5 px-2 py-1 rounded mt-2 inline-block">Pandas + Auth</span>
                            </div>

                            {/* Arrow */}
                            <div className="hidden md:block h-[2px] flex-1 bg-gradient-to-r from-blue-500/20 to-yellow-500/20 mx-4 relative">
                                <div className="absolute right-0 -top-1.5 w-3 h-3 border-t-2 border-r-2 border-yellow-500/30 rotate-45"></div>
                                <div className="absolute top-[-20px] left-1/2 -translate-x-1/2 text-[10px] text-gray-500 font-mono uppercase tracking-wider">Parquet</div>
                            </div>
                            <ArrowRight className="md:hidden text-gray-600 my-2 rotate-90" />

                            {/* Step 3 */}
                            <div className="text-center w-full md:w-auto group">
                                <div className="w-20 h-20 mx-auto bg-black/50 rounded-2xl border border-yellow-500/30 flex items-center justify-center mb-4 shadow-[0_0_15px_rgba(234,179,8,0.1)] group-hover:border-yellow-500/50 transition-all">
                                    <Database size={32} className="text-yellow-400" />
                                </div>
                                <h4 className="text-white font-bold">Data Lake & DB</h4>
                                <span className="text-xs text-gray-400 bg-white/5 px-2 py-1 rounded mt-2 inline-block">DuckDB + Storage</span>
                            </div>

                            {/* Arrow */}
                            <div className="hidden md:block h-[2px] flex-1 bg-gradient-to-r from-yellow-500/20 to-brand-gold/20 mx-4 relative">
                                <div className="absolute right-0 -top-1.5 w-3 h-3 border-t-2 border-r-2 border-brand-gold/30 rotate-45"></div>
                                <div className="absolute top-[-20px] left-1/2 -translate-x-1/2 text-[10px] text-gray-500 font-mono uppercase tracking-wider">DirectQuery</div>
                            </div>
                            <ArrowRight className="md:hidden text-gray-600 my-2 rotate-90" />

                            {/* Step 4 */}
                            <div className="text-center w-full md:w-auto group">
                                <div className="w-20 h-20 mx-auto bg-black/50 rounded-2xl border border-brand-gold/30 flex items-center justify-center mb-4 shadow-[0_0_15px_rgba(212,175,55,0.1)] group-hover:border-brand-gold/50 transition-all">
                                    <BarChart3 size={32} className="text-brand-gold" />
                                </div>
                                <h4 className="text-white font-bold">Power BI</h4>
                                <span className="text-xs text-gray-400 bg-white/5 px-2 py-1 rounded mt-2 inline-block">Visualização</span>
                            </div>
                        </div>
                    </div>
                </section>

                {/* 2. FLUXO DE CÓDIGO ETL (Vertical Code) */}
                <section>
                    <div className="flex items-center gap-3 mb-6">
                        <div className="p-2 bg-brand-gray rounded border border-white/10 text-brand-gold">
                            <Terminal size={24} />
                        </div>
                        <h3 className="text-2xl font-bold text-white">2. Pipeline de Extração e Carga (ETL)</h3>
                    </div>
                    
                    <div className="relative pl-4 md:pl-8 border-l-2 border-gray-800 space-y-8">
                        
                        {/* BLOCK 1: AUTH */}
                        <div className="relative">
                            <div className="absolute -left-[25px] md:-left-[41px] top-0 w-8 h-8 bg-brand-dark border border-gray-700 rounded-full flex items-center justify-center z-10">
                                <Lock size={14} className="text-green-400" />
                            </div>
                            <div className="mb-2 flex items-center gap-2">
                                <h4 className="text-lg font-bold text-white">Autenticação Segura</h4>
                                <span className="text-xs bg-green-900/30 text-green-400 px-2 py-0.5 rounded border border-green-500/20">OAuth 2.0</span>
                            </div>
                            <div className="bg-[#1e1e1e] rounded-lg border border-gray-700 overflow-hidden font-mono text-sm shadow-lg">
                                <div className="bg-[#252526] px-4 py-2 border-b border-gray-700 text-gray-400 text-xs flex justify-between">
                                    <span>auth_handler.py</span>
                                    <span>Python 3.13+</span>
                                </div>
                                <div className="p-4 overflow-x-auto text-gray-300 text-xs md:text-sm leading-relaxed">
                                    {/* Line-by-line rendering for vertical alignment */}
                                    <div><span className="text-purple-400">def</span> <span className="text-blue-400">authenticate_google_api</span>():</div>
                                    <div className="pl-4"><span className="text-gray-500"># Escopos estritamente necessários para leitura</span></div>
                                    <div className="pl-4">SCOPES = [<span className="text-orange-300">'https://www.googleapis.com/auth/spreadsheets.readonly'</span>]</div>
                                    <br />
                                    <div className="pl-4">creds = <span className="text-purple-400">None</span></div>
                                    <br />
                                    <div className="pl-4"><span className="text-gray-500"># Verifica token persistido</span></div>
                                    <div className="pl-4"><span className="text-purple-400">if</span> os.path.exists(<span className="text-orange-300">"token.json"</span>):</div>
                                    <div className="pl-8">creds = Credentials.from_authorized_user_file(<span className="text-orange-300">"token.json"</span>, SCOPES)</div>
                                    <br />
                                    <div className="pl-4"><span className="text-gray-500"># Fluxo de renovação (Refresh Token)</span></div>
                                    <div className="pl-4"><span className="text-purple-400">if not</span> creds <span className="text-purple-400">or not</span> creds.valid:</div>
                                    <div className="pl-8"><span className="text-purple-400">if</span> creds <span className="text-purple-400">and</span> creds.expired:</div>
                                    <div className="pl-12">creds.refresh(Request())</div>
                                    <div className="pl-8"><span className="text-purple-400">else</span>:</div>
                                    <div className="pl-12"><span className="text-gray-500"># Credenciais carregadas via variável de ambiente</span></div>
                                    <div className="pl-12">flow = InstalledAppFlow.from_client_secrets_file(<span className="text-orange-300">"credentials.json"</span>, SCOPES)</div>
                                    <div className="pl-12">creds = flow.run_local_server(port=<span className="text-green-400">0</span>)</div>
                                    <br />
                                    <div className="pl-4"><span className="text-purple-400">return</span> creds</div>
                                </div>
                            </div>
                        </div>

                        {/* BLOCK 2: EXTRACTION */}
                        <div className="relative">
                            <div className="absolute -left-[25px] md:-left-[41px] top-0 w-8 h-8 bg-brand-dark border border-gray-700 rounded-full flex items-center justify-center z-10">
                                <Search size={14} className="text-blue-400" />
                            </div>
                            <div className="mb-2 flex items-center gap-2">
                                <h4 className="text-lg font-bold text-white">Extração de Dados (Raw)</h4>
                                <span className="text-xs bg-blue-900/30 text-blue-400 px-2 py-0.5 rounded border border-blue-500/20">Sheets API v4</span>
                            </div>
                            <div className="bg-[#1e1e1e] rounded-lg border border-gray-700 overflow-hidden font-mono text-sm shadow-lg">
                                <div className="p-4 overflow-x-auto text-gray-300 text-xs md:text-sm leading-relaxed">
                                    <div><span className="text-gray-500"># ID da Planilha (Oculto por segurança)</span></div>
                                    <div>SPREADSHEET_ID = os.getenv(<span className="text-orange-300">'SHEET_ID_GB_TEXTIL'</span>, <span className="text-orange-300">'1XkDPM...[REDACTED]'</span>)</div>
                                    <br />
                                    <div>service = build(<span className="text-orange-300">'sheets'</span>, <span className="text-orange-300">'v4'</span>, credentials=creds)</div>
                                    <br />
                                    <div>result = service.spreadsheets().values().get(</div>
                                    <div className="pl-4">spreadsheetId=SPREADSHEET_ID,</div>
                                    <div className="pl-4">range=<span className="text-orange-300">'Vendas!A:H'</span> <span className="text-gray-500"># Range dinâmico</span></div>
                                    <div>).execute()</div>
                                    <br />
                                    <div>raw_data = result.get(<span className="text-orange-300">'values'</span>, [])</div>
                                </div>
                            </div>
                        </div>

                        {/* BLOCK 3: TRANSFORMATION */}
                        <div className="relative">
                            <div className="absolute -left-[25px] md:-left-[41px] top-0 w-8 h-8 bg-brand-dark border border-gray-700 rounded-full flex items-center justify-center z-10">
                                <Activity size={14} className="text-yellow-400" />
                            </div>
                            <div className="mb-2 flex items-center gap-2">
                                <h4 className="text-lg font-bold text-white">Transformação & Limpeza</h4>
                                <span className="text-xs bg-yellow-900/30 text-yellow-400 px-2 py-0.5 rounded border border-yellow-500/20">Pandas</span>
                            </div>
                            <div className="bg-[#1e1e1e] rounded-lg border border-gray-700 overflow-hidden font-mono text-sm shadow-lg">
                                <div className="p-4 overflow-x-auto text-gray-300 text-xs md:text-sm leading-relaxed">
                                    <div>df = pd.DataFrame(raw_data[<span className="text-green-400">1</span>:], columns=raw_data[<span className="text-green-400">0</span>])</div>
                                    <br />
                                    <div><span className="text-gray-500"># 1. Tipagem Forte para garantir consistência no DuckDB</span></div>
                                    <div>df = df.astype({'{'}</div>
                                    <div className="pl-4"><span className="text-orange-300">'Ano'</span>: <span className="text-orange-300">'int16'</span>,</div>
                                    <div className="pl-4"><span className="text-orange-300">'Mês'</span>: <span className="text-orange-300">'int8'</span>,</div>
                                    <div className="pl-4"><span className="text-orange-300">'ValorVenda'</span>: <span className="text-orange-300">'float64'</span>,</div>
                                    <div className="pl-4"><span className="text-orange-300">'LimiteCredito'</span>: <span className="text-orange-300">'float64'</span>,</div>
                                    <div className="pl-4"><span className="text-orange-300">'Inadimplente'</span>: <span className="text-orange-300">'int8'</span></div>
                                    <div>{'}'})</div>
                                    <br />
                                    <div><span className="text-gray-500"># 2. Detecção de Outliers (Regra de Negócio &gt; 3 Sigma)</span></div>
                                    <div>mean = df[<span className="text-orange-300">'ValorVenda'</span>].mean()</div>
                                    <div>std = df[<span className="text-orange-300">'ValorVenda'</span>].std()</div>
                                    <div>outliers = df[df[<span className="text-orange-300">'ValorVenda'</span>] &gt; mean + (<span className="text-green-400">3</span> * std)]</div>
                                </div>
                            </div>
                        </div>

                        {/* BLOCK 4: STORAGE & ANALYTICS */}
                        <div className="relative">
                            <div className="absolute -left-[25px] md:-left-[41px] top-0 w-8 h-8 bg-brand-dark border border-gray-700 rounded-full flex items-center justify-center z-10">
                                <Server size={14} className="text-brand-gold" />
                            </div>
                            <div className="mb-2 flex items-center gap-2">
                                <h4 className="text-lg font-bold text-white">Armazenamento e Analytics</h4>
                                <span className="text-xs bg-brand-gold/20 text-brand-gold px-2 py-0.5 rounded border border-brand-gold/20">DuckDB + Parquet</span>
                            </div>
                            <div className="bg-[#1e1e1e] rounded-lg border border-gray-700 overflow-hidden font-mono text-sm shadow-lg">
                                <div className="p-4 overflow-x-auto text-gray-300 text-xs md:text-sm leading-relaxed">
                                    <div><span className="text-gray-500"># Estratégia de Backup Versionado (Data Lake Bronze)</span></div>
                                    <div>timestamp = datetime.now().strftime(<span className="text-orange-300">'%d_%m_%y_%Hhr'</span>)</div>
                                    <div>backup_path = <span className="text-orange-300">f'data_backup/vendas_{'{timestamp}'}.parquet'</span></div>
                                    <div>df.to_parquet(backup_path)</div>
                                    <br />
                                    <div><span className="text-gray-500"># Camada de Staging (Consumo Power BI)</span></div>
                                    <div>df.to_parquet(<span className="text-orange-300">'recent_data/vendas_latest.parquet'</span>)</div>
                                    <br />
                                    <div><span className="text-gray-500"># Queries Analíticas via DuckDB (Serverless)</span></div>
                                    <div>con = duckdb.connect(<span className="text-orange-300">'db/database.db'</span>)</div>
                                    <div>con.execute(<span className="text-orange-300">"CREATE OR REPLACE TABLE vendas AS SELECT * FROM df"</span>)</div>
                                    <br />
                                    <div><span className="text-gray-500"># Exemplo: Clientes em Risco</span></div>
                                    <div>risco_sql = <span className="text-orange-300">"""</span></div>
                                    <div className="pl-4"><span className="text-orange-300">SELECT Cliente, SUM(ValorVenda) as Total, MAX(Inadimplente) as TemRisco</span></div>
                                    <div className="pl-4"><span className="text-orange-300">FROM vendas</span></div>
                                    <div className="pl-4"><span className="text-orange-300">GROUP BY Cliente</span></div>
                                    <div className="pl-4"><span className="text-orange-300">HAVING MAX(Inadimplente) = 1</span></div>
                                    <div><span className="text-orange-300">"""</span></div>
                                    <div>print(con.execute(risco_sql).df())</div>
                                </div>
                            </div>
                        </div>

                    </div>
                </section>

                {/* 3. QUALIDADE E INSIGHTS */}
                <section>
                    <div className="flex items-center gap-3 mb-6">
                        <div className="p-2 bg-brand-gray rounded border border-white/10 text-brand-gold">
                            <BarChart3 size={24} />
                        </div>
                        <h3 className="text-2xl font-bold text-white">3. Qualidade de Dados e Insights de Negócio</h3>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {/* Data Quality Metrics */}
                        <div className="bg-brand-gray/30 p-6 rounded-xl border border-white/5">
                            <div className="flex items-center gap-2 mb-6">
                                <CheckCircle className="text-brand-gold" size={20} />
                                <h3 className="text-xl font-bold text-white">Métricas de Qualidade</h3>
                            </div>
                            
                            <div className="overflow-hidden rounded-lg border border-gray-700">
                                <table className="w-full text-left text-sm">
                                    <thead className="bg-black/40 text-gray-400 font-mono uppercase text-xs">
                                        <tr>
                                            <th className="p-3">Dimensão</th>
                                            <th className="p-3">Resultado</th>
                                            <th className="p-3 text-right">Status</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-gray-800 text-gray-300">
                                        <tr>
                                            <td className="p-3">Completude</td>
                                            <td className="p-3 font-mono">100%</td>
                                            <td className="p-3 text-right text-green-400">Excelente</td>
                                        </tr>
                                        <tr>
                                            <td className="p-3">Precisão</td>
                                            <td className="p-3 font-mono">92% (Valores Válidos)</td>
                                            <td className="p-3 text-right text-yellow-400">Atenção</td>
                                        </tr>
                                        <tr>
                                            <td className="p-3">Consistência</td>
                                            <td className="p-3 font-mono">98% Formatação</td>
                                            <td className="p-3 text-right text-green-400">Bom</td>
                                        </tr>
                                        <tr>
                                            <td className="p-3">Atualidade</td>
                                            <td className="p-3 font-mono">Até Dez/2024</td>
                                            <td className="p-3 text-right text-green-400">Atualizado</td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                            <div className="mt-4 p-3 bg-yellow-900/20 border border-yellow-500/20 rounded text-sm text-yellow-200 flex gap-2">
                                <AlertTriangle size={16} className="shrink-0 mt-0.5" />
                                <p><strong>Problema Identificado:</strong> Um grupo específico de vendedores (2 de 5) apresenta vendas consistentemente abaixo da média e alta taxa de cadastro incompleto.</p>
                            </div>
                        </div>

                        {/* Business Insights */}
                        <div className="bg-brand-gray/30 p-6 rounded-xl border border-white/5">
                            <div className="flex items-center gap-2 mb-6">
                                <Search className="text-brand-gold" size={20} />
                                <h3 className="text-xl font-bold text-white">Insights de Negócio</h3>
                            </div>
                            
                            <div className="space-y-4">
                                <div>
                                    <h4 className="text-white font-semibold mb-1 border-l-2 border-blue-500 pl-2">Análise Anual</h4>
                                    <p className="text-sm text-gray-400 leading-relaxed">
                                        Clientes 01, 04, 07 e 18 são "Carros-Chefe", apresentando crescimento constante. Já os Clientes 03 e 05 tiveram queda brusca, sugerindo risco de Churn.
                                    </p>
                                </div>
                                <div>
                                    <h4 className="text-white font-semibold mb-1 border-l-2 border-purple-500 pl-2">Análise Operacional</h4>
                                    <p className="text-sm text-gray-400 leading-relaxed">
                                        Há um distanciamento perigoso entre a média de vendas e o crédito concedido, indicando <strong>sobre-endividamento sistemático</strong> de alguns clientes.
                                    </p>
                                </div>
                                <div className="pt-4 border-t border-gray-700">
                                    <h4 className="text-white font-semibold mb-2">Ações Recomendadas:</h4>
                                    <ul className="list-disc list-inside text-sm text-gray-400 space-y-1">
                                        <li>Revisar política de concessão de crédito.</li>
                                        <li>Implementar alertas automáticos de inadimplência no Power BI.</li>
                                        <li>Investigar causas de baixa performance dos vendedores sinalizados.</li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* 4. GOVERNANÇA & SEGURANÇA */}
                <section>
                    <div className="flex items-center gap-3 mb-6">
                        <div className="p-2 bg-brand-gray rounded border border-white/10 text-brand-gold">
                            <ShieldCheck size={24} />
                        </div>
                        <h3 className="text-2xl font-bold text-white">4. Governança e Segurança</h3>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
                        {/* RACI Matrix */}
                        <div className="bg-brand-gray/30 p-6 rounded-xl border border-white/5">
                            <h4 className="text-lg font-bold text-white mb-4">Matriz RACI (Responsabilidades)</h4>
                            <div className="overflow-x-auto">
                                <table className="w-full text-sm text-left">
                                    <thead className="text-gray-500 border-b border-gray-700">
                                        <tr>
                                            <th className="pb-2">Atividade</th>
                                            <th className="pb-2">Responsável</th>
                                            <th className="pb-2">Aprovador</th>
                                        </tr>
                                    </thead>
                                    <tbody className="text-gray-300 divide-y divide-gray-800">
                                        <tr>
                                            <td className="py-2">Extração de Dados</td>
                                            <td className="py-2 text-brand-gold">Analista TI</td>
                                            <td className="py-2">Gerente TI</td>
                                        </tr>
                                        <tr>
                                            <td className="py-2">Qualidade de Dados</td>
                                            <td className="py-2 text-brand-gold">Analista Dados</td>
                                            <td className="py-2">Gerente Dados</td>
                                        </tr>
                                        <tr>
                                            <td className="py-2">Definição de KPIs</td>
                                            <td className="py-2">Gerente Comercial</td>
                                            <td className="py-2">Diretoria</td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                        </div>

                        {/* RBAC Roles */}
                        <div className="bg-brand-gray/30 p-6 rounded-xl border border-white/5">
                            <h4 className="text-lg font-bold text-white mb-4">Controle de Acesso (RBAC)</h4>
                            <div className="font-mono text-xs bg-black/40 p-4 rounded border border-gray-700 text-gray-300">
                                <p className="text-purple-400 mb-2">roles:</p>
                                <div className="pl-4 mb-3 border-l border-gray-700">
                                    <p className="text-blue-300">- name: data_analyst</p>
                                    <p className="pl-2 text-gray-500">permissions:</p>
                                    <p className="pl-4 text-green-400">- read:database</p>
                                    <p className="pl-4 text-green-400">- read:recent_data</p>
                                </div>
                                <div className="pl-4 border-l border-gray-700">
                                    <p className="text-blue-300">- name: data_engineer</p>
                                    <p className="pl-2 text-gray-500">permissions:</p>
                                    <p className="pl-4 text-green-400">- read:*</p>
                                    <p className="pl-4 text-red-400">- write:database</p>
                                    <p className="pl-4 text-red-400">- write:backup</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Data Lifecycle Diagram */}
                    <div className="bg-brand-gray/30 p-8 rounded-xl border border-white/5 overflow-x-auto mb-8">
                        <h4 className="text-lg font-bold text-white mb-8 flex items-center gap-2">
                            <Database size={20} className="text-brand-gold" />
                            Ciclo de Vida dos Dados
                        </h4>
                        
                        <div className="relative min-w-[700px] py-4">
                            {/* Horizontal Connector Line */}
                            <div className="absolute top-[18px] left-[10%] right-[10%] h-[2px] bg-gray-700/50 -z-0"></div>

                            <div className="grid grid-cols-6 gap-4">
                                {/* Stage 1 */}
                                <div className="flex flex-col items-center text-center z-10">
                                    <div className="w-full bg-brand-dark border border-gray-600 rounded-lg py-2 px-1 text-xs font-bold text-blue-300 mb-2 shadow-lg">Coleta</div>
                                    <ArrowDown size={16} className="text-gray-500 mb-2" />
                                    <div className="w-full bg-blue-900/10 border border-blue-500/20 rounded-lg p-3 text-xs text-gray-300 min-h-[60px] flex items-center justify-center">
                                        Mensal
                                    </div>
                                </div>

                                {/* Stage 2 */}
                                <div className="flex flex-col items-center text-center z-10">
                                    <div className="w-full bg-brand-dark border border-gray-600 rounded-lg py-2 px-1 text-xs font-bold text-purple-300 mb-2 shadow-lg">Armazenamento</div>
                                    <ArrowDown size={16} className="text-gray-500 mb-2" />
                                    <div className="w-full bg-purple-900/10 border border-purple-500/20 rounded-lg p-3 text-xs text-gray-300 min-h-[60px] flex items-center justify-center">
                                        Backup +<br/>DuckDB
                                    </div>
                                </div>

                                {/* Stage 3 */}
                                <div className="flex flex-col items-center text-center z-10">
                                    <div className="w-full bg-brand-dark border border-gray-600 rounded-lg py-2 px-1 text-xs font-bold text-yellow-300 mb-2 shadow-lg">Processamento</div>
                                    <ArrowDown size={16} className="text-gray-500 mb-2" />
                                    <div className="w-full bg-yellow-900/10 border border-yellow-500/20 rounded-lg p-3 text-xs text-gray-300 min-h-[60px] flex items-center justify-center">
                                        Validação +<br/>Transform
                                    </div>
                                </div>

                                {/* Stage 4 */}
                                <div className="flex flex-col items-center text-center z-10">
                                    <div className="w-full bg-brand-dark border border-gray-600 rounded-lg py-2 px-1 text-xs font-bold text-brand-gold mb-2 shadow-lg">Uso</div>
                                    <ArrowDown size={16} className="text-gray-500 mb-2" />
                                    <div className="w-full bg-yellow-900/10 border border-brand-gold/20 rounded-lg p-3 text-xs text-gray-300 min-h-[60px] flex items-center justify-center">
                                        Power BI
                                    </div>
                                </div>

                                {/* Stage 5 */}
                                <div className="flex flex-col items-center text-center z-10">
                                    <div className="w-full bg-brand-dark border border-gray-600 rounded-lg py-2 px-1 text-xs font-bold text-gray-300 mb-2 shadow-lg">Arquivamento</div>
                                    <ArrowDown size={16} className="text-gray-500 mb-2" />
                                    <div className="w-full bg-gray-800/50 border border-gray-600/30 rounded-lg p-3 text-xs text-gray-400 min-h-[60px] flex items-center justify-center">
                                        5 anos<br/>(zip)
                                    </div>
                                </div>

                                {/* Stage 6 */}
                                <div className="flex flex-col items-center text-center z-10">
                                    <div className="w-full bg-brand-dark border border-gray-600 rounded-lg py-2 px-1 text-xs font-bold text-red-400 mb-2 shadow-lg">Eliminação</div>
                                    <ArrowDown size={16} className="text-gray-500 mb-2" />
                                    <div className="w-full bg-red-900/10 border border-red-500/20 rounded-lg p-3 text-xs text-gray-400 min-h-[60px] flex items-center justify-center">
                                        Após retenção<br/>(purge)
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    
                    {/* LGPD Box */}
                    <div className="p-4 border border-blue-500/20 bg-blue-900/10 rounded-lg flex items-start gap-3">
                        <ShieldCheck className="text-blue-400 shrink-0 mt-1" />
                        <div>
                            <h4 className="text-blue-400 font-bold mb-1">Conformidade LGPD (Lei 13.709/2018)</h4>
                            <p className="text-sm text-gray-400">
                                Medidas implementadas incluem pseudonimização de clientes nos relatórios ("Cliente 1"), logs de acesso aos dados brutos e política de retenção de dados de 5 anos com expurgo automático.
                            </p>
                        </div>
                    </div>
                </section>

                {/* 5. MIGRAÇÃO PARA CLOUD & MANUTENÇÃO */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    
                    {/* Cloud Roadmap */}
                    <section className="bg-gradient-to-br from-gray-900 to-brand-dark p-6 rounded-xl border border-white/5">
                        <div className="flex items-center gap-2 mb-6">
                            <CloudCog className="text-brand-gold" size={24} />
                            <h3 className="text-xl font-bold text-white">Roadmap Cloud (AWS)</h3>
                        </div>
                        <ul className="space-y-4">
                            <li className="flex items-center gap-3">
                                <span className="px-2 py-1 bg-orange-500/20 text-orange-400 rounded text-xs font-bold border border-orange-500/30 w-24 text-center">LAMBDA</span>
                                <span className="text-gray-400 text-sm">ETL Serverless (Substitui script local)</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <span className="px-2 py-1 bg-green-500/20 text-green-400 rounded text-xs font-bold border border-green-500/30 w-24 text-center">S3</span>
                                <span className="text-gray-400 text-sm">Data Lake (Bronze/Silver)</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <span className="px-2 py-1 bg-blue-500/20 text-blue-400 rounded text-xs font-bold border border-blue-500/30 w-24 text-center">REDSHIFT</span>
                                <span className="text-gray-400 text-sm">Data Warehouse Corporativo</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <span className="px-2 py-1 bg-purple-500/20 text-purple-400 rounded text-xs font-bold border border-purple-500/30 w-24 text-center">EVENTBRIDGE</span>
                                <span className="text-gray-400 text-sm">Orquestração e Agendamento</span>
                            </li>
                        </ul>
                    </section>

                    {/* Maintenance Plan */}
                    <section className="bg-brand-gray/30 p-6 rounded-xl border border-white/5">
                        <div className="flex items-center gap-2 mb-6">
                            <Activity className="text-brand-gold" size={24} />
                            <h3 className="text-xl font-bold text-white">Plano de Manutenção</h3>
                        </div>
                        <ul className="space-y-3 text-sm text-gray-300">
                            <li className="flex justify-between border-b border-gray-700 pb-2">
                                <span>Backup manual de verificação</span>
                                <span className="text-gray-500">Semanal</span>
                            </li>
                            <li className="flex justify-between border-b border-gray-700 pb-2">
                                <span>Revisão de logs de erro</span>
                                <span className="text-gray-500">Diário</span>
                            </li>
                            <li className="flex justify-between border-b border-gray-700 pb-2">
                                <span>Atualização de dependências</span>
                                <span className="text-gray-500">Mensal</span>
                            </li>
                            <li className="flex justify-between pt-2">
                                <span>Teste de Disaster Recovery</span>
                                <span className="text-gray-500">Trimestral</span>
                            </li>
                        </ul>
                    </section>
                </div>

                {/* 5. CONCLUSÃO & PRÓXIMOS PASSOS */}
                <section>
                    <div className="flex items-center gap-3 mb-6">
                        <div className="p-2 bg-brand-gray rounded border border-white/10 text-brand-gold">
                            <Flag size={24} />
                        </div>
                        <h3 className="text-2xl font-bold text-white">5. Conclusão e Próximos Passos</h3>
                    </div>

                    <div className="bg-brand-gray/30 p-8 rounded-xl border border-white/5 space-y-8">
                        <div>
                            <h4 className="text-lg font-bold text-white mb-3 flex items-center gap-2">
                                <CheckCircle size={18} className="text-green-500" /> 
                                Resumo da Entrega
                            </h4>
                            <p className="text-gray-300 leading-relaxed text-sm">
                                Implementamos uma solução completa de integração de dados que endereça os principais desafios da GB. Têxtil. 
                                Tecnicamente, entregamos um <span className="text-brand-gold font-semibold">pipeline ETL automatizado</span> em Python, 
                                uma arquitetura de dados resiliente com <span className="text-brand-gold font-semibold">múltiplas camadas de armazenamento</span> (Backup/Transiente) 
                                e integração via API. Em termos de governança, estabelecemos validações automatizadas e conformidade com a LGPD.
                            </p>
                        </div>

                        <div className="border-t border-gray-700 pt-6">
                            <h4 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                                <Milestone size={18} className="text-brand-gold" />
                                Visão de Futuro (Roadmap Estratégico)
                            </h4>
                            
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                {/* Curto Prazo */}
                                <div className="bg-black/20 p-4 rounded-lg border border-white/5">
                                    <div className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Curto Prazo (1-3 meses)</div>
                                    <ul className="space-y-2 text-sm text-gray-300">
                                        <li className="flex items-start gap-2">
                                            <span className="text-green-400 mt-1">›</span> Implementar novos painéis operacionais no Power BI.
                                        </li>
                                        <li className="flex items-start gap-2">
                                            <span className="text-green-400 mt-1">›</span> Configurar alertas automáticos de inadimplência via e-mail.
                                        </li>
                                    </ul>
                                </div>

                                {/* Médio Prazo */}
                                <div className="bg-black/20 p-4 rounded-lg border border-white/5">
                                    <div className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Médio Prazo (3-6 meses)</div>
                                    <ul className="space-y-2 text-sm text-gray-300">
                                        <li className="flex items-start gap-2">
                                            <span className="text-yellow-400 mt-1">›</span> Migração completa para ambiente Cloud (AWS Lambda/S3).
                                        </li>
                                        <li className="flex items-start gap-2">
                                            <span className="text-yellow-400 mt-1">›</span> Aplicação de Machine Learning para previsão de demanda.
                                        </li>
                                    </ul>
                                </div>

                                {/* Longo Prazo */}
                                <div className="bg-black/20 p-4 rounded-lg border border-white/5">
                                    <div className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Longo Prazo (6-12 meses)</div>
                                    <ul className="space-y-2 text-sm text-gray-300">
                                        <li className="flex items-start gap-2">
                                            <span className="text-blue-400 mt-1">›</span> Consolidação do Data Warehouse corporativo (Redshift).
                                        </li>
                                        <li className="flex items-start gap-2">
                                            <span className="text-blue-400 mt-1">›</span> Integração bidirecional com CRM e ERP Financeiro.
                                        </li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* 6. GLOSSÁRIO (Previously unnumbered section) */}
                <section className="border-t border-gray-800 pt-10">
                     <div className="flex items-center gap-2 mb-4 text-gray-500">
                        <Book size={18} />
                        <h4 className="text-sm font-bold uppercase tracking-wider">Glossário Técnico</h4>
                     </div>
                     <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                        <div className="p-3 bg-black/20 rounded border border-white/5">
                            <strong className="text-brand-gold block mb-1">ETL</strong>
                            <span className="text-gray-500">Extract, Transform, Load. Processo de integração de dados.</span>
                        </div>
                        <div className="p-3 bg-black/20 rounded border border-white/5">
                            <strong className="text-brand-gold block mb-1">Data Lake</strong>
                            <span className="text-gray-500">Repositório centralizado de dados brutos e processados.</span>
                        </div>
                        <div className="p-3 bg-black/20 rounded border border-white/5">
                            <strong className="text-brand-gold block mb-1">RBAC</strong>
                            <span className="text-gray-500">Role-Based Access Control. Controle de acesso baseado em função.</span>
                        </div>
                     </div>
                </section>

              </div>
            )}
          </div>

          {/* Sidebar (Optional Details) */}
          <div className="lg:col-span-4 space-y-6">
             <div className="bg-brand-gray/30 p-8 rounded-xl border border-white/5 sticky top-28 shadow-xl">
                <h3 className="text-white font-bold mb-6 text-xl border-b border-gray-700 pb-4">Detalhes Técnicos</h3>
                
                {project.techDetails && project.techDetails.length > 0 ? (
                  <div className="space-y-8">
                    {project.techDetails.map((category, index) => (
                      <div key={index}>
                        <h4 className="text-brand-gold font-bold text-sm uppercase tracking-wider mb-3 flex items-center gap-2">
                           <div className="w-1 h-4 bg-brand-gold rounded-full"></div>
                           {category.label}
                        </h4>
                        
                        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-2 gap-3">
                          {category.items.map((item, itemIndex) => (
                            <a 
                              key={itemIndex}
                              href={item.url}
                              target="_blank"
                              rel="noreferrer"
                              className="group flex flex-col items-center justify-center p-3 bg-black/40 rounded-lg border border-white/5 hover:border-brand-gold/30 hover:bg-black/60 transition-all text-center"
                              title={`Visitar site oficial: ${item.name}`}
                            >
                               <div className="w-10 h-10 mb-2 p-1 bg-white/5 rounded-md flex items-center justify-center group-hover:scale-110 transition-transform">
                                  {/* Render Icon from URL */}
                                  <img 
                                    src={item.iconUrl} 
                                    alt={`${item.name} logo`} 
                                    className="w-full h-full object-contain rounded-md"
                                    onError={(e) => {
                                      // Fallback if image fails
                                      (e.target as HTMLImageElement).style.display = 'none';
                                      (e.target as HTMLImageElement).nextElementSibling?.classList.remove('hidden');
                                    }}
                                  />
                                  {/* Fallback Icon */}
                                  <ExternalLink className="hidden text-gray-500 w-6 h-6" />
                               </div>
                               <span className="text-xs font-medium text-gray-300 group-hover:text-white transition-colors">
                                 {item.name}
                               </span>
                            </a>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-gray-500 text-sm italic">Detalhes não disponíveis.</p>
                )}
             </div>
          </div>
        </motion.div>

      </div>
    </div>
  );
};

export default ProjectDetail;
