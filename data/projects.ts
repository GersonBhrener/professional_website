
export interface TechItem {
  name: string;
  iconUrl: string;
  url: string;
}

export interface TechCategory {
  label: string;
  items: TechItem[];
}

export interface Project {
  id: string;
  category: string;
  title: string;
  shortDescription: string;
  thumbnailUrl: string;
  embedUrl?: string; // For Power BI or other iframes
  fullDescription: string[]; // Array of paragraphs
  techDetails?: TechCategory[];
}

export const projectsData: Project[] = [
  {
    id: "analise-frota-ufmg",
    category: "Business Intelligence",
    title: "Análise de Frota de Veículos da UFMG",
    thumbnailUrl: "https://i.imgur.com/tsPXboH.png",
    shortDescription: "Análise exploratória da frota de veículos da UFMG utilizando Power BI. Relatório com visões executiva e operacional focado em características quantitativas, qualitativas, consumos e gastos.",
    embedUrl: "https://app.powerbi.com/view?r=eyJrIjoiZDA5YzdjYjQtZGQ4My00ZTk1LWIxYWItZmUyNDk2ZmE3MzFlIiwidCI6IjUzZTA4NTYzLTcwN2EtNDcxMS04NDk4LWUxNDEzYTdkZGZiMiJ9",
    techDetails: [
      { 
        label: "Ferramentas", 
        items: [
          { name: "Power BI + Power Query", iconUrl: "https://raw.githubusercontent.com/microsoft/PowerBI-Icons/main/SVG/Power-BI.svg", url: "https://powerbi.microsoft.com/" }
        ]
      },
      { 
        label: "Fonte de Dados", 
        items: [
          { name: "Dados Abertos UFMG", iconUrl: "https://img.icons8.com/color/96/database.png", url: "https://dados.ufmg.br/" } 
        ]
      },
      { 
        label: "ETL", 
        items: [
          { name: "Excel", iconUrl: "https://upload.wikimedia.org/wikipedia/commons/3/34/Microsoft_Office_Excel_%282019%E2%80%93present%29.svg", url: "https://www.microsoft.com/en-us/microsoft-365/excel" }
        ] 
      }
    ],
    fullDescription: [
      "Na busca por otimizar recursos institucionais, realizei uma análise exploratória da frota de veículos da Universidade Federal de Minas Gerais (UFMG), utilizando dados públicos disponíveis no portal dados.ufmg.br. Este projeto concentrou-se em características quantitativas e qualitativas da frota, incluindo consumos e gastos. O relatório final foi construído em Microsoft Power BI, incorporando visões executiva e operacional, com ênfase na estrutura e organização dos dados, escolha de visuais, data storytelling e elaboração de um dicionário de dados.",
      "O processo iniciou-se com a aquisição dos dados, extraídos de arquivos Excel \"relatorio-abastecimento-2022.xlsx\", \"relatorio-gastos-frota.xlsx\", \"relatorio-gastos-por-veiculo-2021.xlsx\", \"total-frota-ufmg-2022.xlsx\" e \"frota-de-veiculos-ufmg-2020.xlsx\" disponíveis em dados.ufmg.br. Uma análise preliminar de qualidade revelou inconsistências, como campos truncados, formatos não padronizados e redundâncias, o que demandou um ETL robusto. Utilizando Microsoft Excel para limpeza inicial (remoção de duplicatas, correção de formatos de data e numéricos) e Power BI para transformações avançadas (junções de tabelas via Power Query, criação de medidas DAX para cálculos como médias de KM/L e custos por KM), estruturei os dados em um modelo relacional. Essa abordagem tecnológica alinhou-se à visão de negócio, priorizando eficiência e escalabilidade.",
      "A escolha dos visuais no dashboard foi motivada pela necessidade de clareza e impacto. Adotei uma estrutura top-bottom para o storytelling: métricas agregadas no topo (ex.: total de veículos e valor da frota) para uma visão executiva, seguidas de distribuições detalhadas (gráficos de barras e pizzas) para insights operacionais. Por exemplo, a predominância de veículos Volkswagen e diesel reflete padrões de aquisição e uso, enquanto a idade média elevada (21,86 anos) sinaliza potenciais riscos de manutenção. Essa progressão narrativa facilita a identificação de insights, como oportunidades de renovação da frota para reduzir custos com combustível e reparos.",
      "Em resumo, este projeto demonstra como ferramentas como Power BI podem transformar dados brutos em decisões informadas, equilibrando precisão técnica com acessibilidade executiva. Os motivos para essa estrutura residem na promoção de uma análise holística, alinhada aos objetivos institucionais da UFMG, e na facilitação de futuras expansões, como integrações com dados em tempo real."
    ]
  },
  {
    id: "tendencias-vendas-gb-textil",
    category: "Business Intelligence",
    title: "Tendências de vendas na GB. Têxtil",
    thumbnailUrl: "https://i.imgur.com/botnso3.png",
    shortDescription: "Um pipeline ETL em Python integrado com API de ERP simulado via Google Sheets, processando dados para dashboards em Power BI que revelam insights sobre vendas, crédito e riscos de inadimplência.",
    embedUrl: "https://app.powerbi.com/view?r=eyJrIjoiYTcyOGE1NmEtM2VmYS00OTJhLTljN2EtZjlmYmQ2MTRkMGVkIiwidCI6IjUzZTA4NTYzLTcwN2EtNDcxMS04NDk4LWUxNDEzYTdkZGZiMiJ9",
    techDetails: [
      { 
        label: "Ferramentas", 
        items: [
          { name: "Power BI", iconUrl: "https://raw.githubusercontent.com/microsoft/PowerBI-Icons/main/SVG/Power-BI.svg", url: "https://powerbi.microsoft.com/" },
          { name: "Python", iconUrl: "https://upload.wikimedia.org/wikipedia/commons/c/c3/Python-logo-notext.svg", url: "https://www.python.org/" }
        ]
      },
      { 
        label: "Fonte", 
        items: [
          { name: "Google Sheets", iconUrl: "https://i.imgur.com/NXh6GpI.png", url: "https://www.google.com/sheets/about/" }
        ]
      },
      { 
        label: "ETL / Processamento", 
        items: [
          { name: "Python", iconUrl: "https://upload.wikimedia.org/wikipedia/commons/c/c3/Python-logo-notext.svg", url: "https://www.python.org/" },
          { name: "Pandas", iconUrl: "https://upload.wikimedia.org/wikipedia/commons/2/22/Pandas_mark.svg", url: "https://pandas.pydata.org/" },
          { name: "DuckDB", iconUrl: "https://duckdb.org/images/favicon/apple-touch-icon.png", url: "https://duckdb.org/" }
        ]
      }
    ],
    fullDescription: [
      "Desenvolvimento de um pipeline de dados completo (End-to-End) para a empresa fictícia GB. Têxtil, focando na análise de tendências de vendas e gestão de riscos de crédito.",
      "A solução técnica envolveu a extração de dados de um ERP simulado via API (Google Sheets), o processamento e transformação dos dados brutos utilizando Python (Pandas) para limpeza, normalização e enriquecimento, e a carga final em um modelo de dados otimizado para Business Intelligence.",
      "O dashboard resultante no Power BI permite o monitoramento de KPIs cruciais, como volume de vendas por período, ticket médio e análise de inadimplência segmentada. O projeto demonstra a capacidade de integração entre scripts de engenharia de dados (ETL automatizado) e ferramentas de visualização para gerar insights acionáveis de negócio e mitigar riscos financeiros."
    ]
  },
  {
    id: "analise-nps-bancaria",
    category: "Business Intelligence",
    title: "Análise de NPS para Instituição Bancária X",
    thumbnailUrl: "https://i.imgur.com/NArOkk5.png",
    shortDescription: "Uma visão quantitativa e qualitativa do Net Promoter Score em serviços de cartões de crédito. Exploração de métricas como promotores, detratores e fatores qualitativos como empatia e soluções adequadas, baseada em dados de monitorias e atendimentos.",
    embedUrl: "https://app.powerbi.com/view?r=eyJrIjoiMWY3NmI1NDgtYzQ5MC00ZmE4LTlkN2EtOGY1MjA1NTM4NmRmIiwidCI6IjUzZTA4NTYzLTcwN2EtNDcxMS04NDk4LWUxNDEzYTdkZGZiMiJ9",
    techDetails: [
      { 
        label: "Ferramentas", 
        items: [
          { name: "Power BI", iconUrl: "https://raw.githubusercontent.com/microsoft/PowerBI-Icons/main/SVG/Power-BI.svg", url: "https://powerbi.microsoft.com/" }
        ]
      },
      { 
        label: "Fonte de Dados", 
        items: [
          { name: "Excel (Planilhas)", iconUrl: "https://upload.wikimedia.org/wikipedia/commons/3/34/Microsoft_Office_Excel_%282019%E2%80%93present%29.svg", url: "https://www.microsoft.com/en-us/microsoft-365/excel" } 
        ]
      }
    ],
    fullDescription: [
      "Este projeto nasceu da necessidade estratégica de avaliar a real satisfação dos clientes em relação aos serviços de cartões de crédito do Banco X. Mais do que apenas medir o indicador frio do Net Promoter Score (NPS), o objetivo foi cruzar dados quantitativos robustos (60 mil interações) com uma auditoria qualitativa detalhada (921 monitorias), identificando não apenas 'quem' são os detratores, mas 'por que' eles existem.",
      "A análise revelou uma dicotomia crucial: enquanto os indicadores gerais de satisfação apontam para uma zona de qualidade saudável, a lupa qualitativa expõe falhas graves no fator humano. O dashboard demonstra claramente que, embora os processos operacionais sejam seguidos, a falta de **Empatia** (presente em apenas ~40% dos casos) e a baixa eficácia na **Solução de Problemas** são os principais motores de insatisfação. Clientes não estão apenas reclamando de limites negados; estão reclamando de um atendimento mecanizado que não acolhe suas dores.",
      "Com base nesses dados, foi possível desenhar um plano de ação estratégico focado em correções cirúrgicas:",
      "• **Gestão de Operação:** Identificação da 'Madrugada' como um horário crítico de baixa performance, exigindo supervisão dedicada.",
      "• **Treinamento de Soft Skills:** Correlação direta entre agentes que não demonstram empatia e o aumento de detratores.",
      "• **Prevenção de Riscos:** Monitoramento proativo de clientes com perfil passivo que citam órgãos reguladores (BACEN/PROCON), permitindo retenção antes do litígio.",
      "Esta análise transforma dados de atendimento em inteligência de negócio, provando que para reduzir o churn e aumentar a fidelidade, o Banco X precisa investir tanto na digitalização quanto na humanização do contato."
    ]
  },
  {
    id: "analise-csat",
    category: "Business Intelligence",
    title: "Análise de CSAT",
    thumbnailUrl: "https://i.imgur.com/AtdSca7.png",
    shortDescription: "Explorando métricas de satisfação do cliente em atendimentos de telecomunicações, com foco em canais, tipos de tickets e eficiência operacional de janeiro a julho de 2025. Descubra insights para otimizar o suporte ao cliente.",
    embedUrl: "https://app.powerbi.com/view?r=eyJrIjoiOWFhZmZkYTEtZGNiNS00ZTIzLWE1NGMtZjMxNmIyMWRlMzhhIiwidCI6IjUzZTA4NTYzLTcwN2EtNDcxMS04NDk4LWUxNDEzYTdkZGZiMiJ9",
    techDetails: [
      { 
        label: "Ferramentas", 
        items: [
          { name: "Power BI", iconUrl: "https://raw.githubusercontent.com/microsoft/PowerBI-Icons/main/SVG/Power-BI.svg", url: "https://powerbi.microsoft.com/" }
        ]
      },
      { 
        label: "Fonte de Dados", 
        items: [
          { name: "CSV / Excel", iconUrl: "https://upload.wikimedia.org/wikipedia/commons/3/34/Microsoft_Office_Excel_%282019%E2%80%93present%29.svg", url: "https://www.microsoft.com/en-us/microsoft-365/excel" } 
        ]
      }
    ],
    fullDescription: [
      "Utilizando um conjunto de dados com mais de 45 mil registros referentes ao período de janeiro a julho de 2025, construí um dashboard completo no Power BI que consolida as principais métricas de experiência do cliente e eficiência operacional.",
      "Após uma limpeza cuidadosa — removendo CPFs fora do padrão, campos vazios e tickets marcados como “Error” —, chegamos a 45.328 clientes únicos e 45.611 atendimentos válidos.",
      "O dashboard foi estruturado em cinco visões complementares (Visão Geral, Análise de Satisfação, Performance dos Canais, Eficiência Operacional e Análises Temporais), com heatmaps e rankings interativos que facilitam a navegação e a extração de insights por gestores, supervisores e analistas."
    ]
  }
];
