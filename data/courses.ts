export interface Course {
  id: string;
  institution: string;
  title: string;
  duration: string;
  certificateUrl: string;
  institutionLogo?: string; 
}

export const coursesData: Course[] = [
  {
    id: "linux-docker-kubernetes",
    institution: "Data Science Academy",
    title: "Administração de Sistema Operacional Linux com Docker e Kubernetes",
    duration: "32 horas",
    certificateUrl: "https://drive.google.com/file/d/1D0D0B9bieMYyib25zNkNh6bIFUJZfGWM/preview"
  },
  {
    id: "python-fundamentos",
    institution: "Data Science Academy",
    title: "Fundamentos de Linguagem Python para Análise de Dados e Data Science",
    duration: "24 horas",
    certificateUrl: "https://drive.google.com/file/d/1V-R9lOzbFCQX_D__XqBJGnr_QM6DlGs6/preview"
  },
  {
    id: "duckdb-analytics",
    institution: "Data Science Academy",
    title: "Database Analytics com DuckDB",
    duration: "8 horas",
    certificateUrl: "https://drive.google.com/file/d/1V-2YmQCfzQPjjYVdgATFTXz2eZ3bQx-i/preview"
  },
  {
    id: "intro-data-science",
    institution: "Data Science Academy",
    title: "Introdução à Ciência de Dados 3.0",
    duration: "12 horas",
    certificateUrl: "https://drive.google.com/file/d/1fIjn-hpWfTZFs5oZnpuZYMYU-qXIM9bW/preview"
  }
];