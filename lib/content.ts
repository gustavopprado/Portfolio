// Todo o texto do site fica aqui. Para mudar um texto, edite este arquivo.

export const site = {
  name: "Gustavo do Prado",
  role: "Desenvolvedor full stack",
  city: "Curitiba, PR",
  email: "gustavopartica@gmail.com",
  github: { user: "gustavopprado", url: "https://github.com/gustavopprado" },
  linkedin: {
    user: "gustavo-do-prado",
    url: "https://www.linkedin.com/in/gustavo-do-prado-025750233",
  },
  // Coloque o PDF do currículo em public/ com este nome
  resume: "/curriculo-gustavo-do-prado.pdf",
  intro:
    "Desenvolvo aplicações web que substituem planilhas e processos manuais, integradas a ERP e às ferramentas do Google. Trabalho do levantamento com os usuários até o deploy e a documentação.",
};

export const tech = [
  "React",
  "Next.js",
  "TypeScript",
  "Firebase",
  "SQL Server",
  "Integração com ERP",
  "APIs do Google",
  "Node.js",
  "Vercel",
  "Claude Code",
];

export type Capability = { icon: string; color: string; title: string; text: string };

export const capabilities: Capability[] = [
  { icon: "Σ", color: "#FF4FA3", title: "Automação de cálculos", text: "Regras de preço, desconto e custo que estavam em planilhas passam a ser calculadas pela aplicação." },
  { icon: "⇄", color: "#B14DFF", title: "Integração de dados", text: "Leitura de dados do ERP, de bancos SQL Server e de APIs do Google, sem digitar a mesma informação duas vezes." },
  { icon: "✎", color: "#FF7A59", title: "Processos digitais", text: "Formulários e controles em papel viram fluxos digitais, com histórico e status, no computador, tablet ou celular." },
  { icon: "◎", color: "#FF8CC6", title: "Portais de consulta", text: "Equipes externas e clientes consultam estoque, materiais e treinamentos diretamente, sem depender de email ou telefone." },
  { icon: "◉", color: "#C46BFF", title: "Visão computacional", text: "Leitura automática de placas de veículos a partir de câmeras que já estavam instaladas." },
];

export const featured = {
  tag: "Projeto principal · em produção",
  title: "Central do Representante",
  text: "Portal web para a equipe de representantes comerciais, que atende o Brasil inteiro. Reúne os comunicados das três marcas da empresa, a inscrição em treinamentos e a consulta de estoque, incluindo mercadorias em trânsito e em produção. Antes, essas informações eram passadas por email, telefone e WhatsApp.",
  stats: [
    { value: "3 marcas", label: "em um só lugar" },
    { value: "35", label: "representantes usando" },
    { value: "1.500+", label: "acessos no portal" },
  ],
  stack: "Next.js · Firebase · SQL Server (ERP) · Google OAuth",
};

export type Project = { icon: string; color: string; tag: string; title: string; text: string; result: string; stack: string };

export const projects: Project[] = [
  {
    icon: "◇",
    color: "#FF8CC6",
    tag: "RH · em produção",
    title: "Loja do Colaborador",
    text: "Reescrita da loja interna de produtos para funcionários. O catálogo é lido direto do ERP, os preços são validados no servidor e a compra pode ser parcelada com desconto em folha.",
    result: "Preço sempre igual ao do ERP",
    stack: "Next.js · Firestore · SQL Server",
  },
  {
    icon: "◉",
    color: "#B14DFF",
    tag: "Segurança · em testes",
    title: "Portaria Automática",
    text: "Leitura das placas pela câmera já instalada na entrada, com registro de entrada e saída e consulta ao cadastro de veículos dos funcionários.",
    result: "Registro sem anotação manual, sem hardware novo",
    stack: "Visão computacional · câmera IP",
  },
  {
    icon: "✎",
    color: "#FF7A59",
    tag: "Produção · em produção",
    title: "Consulta Rápida de Produção",
    text: "Consulta de ordens de produção pelo número ou pelo código de barras impresso, com todas as informações da ordem em uma tela, pensada para uso no tablet.",
    result: "Consulta em segundos, sem acessar o ERP",
    stack: "Next.js · SQL Server",
  },
];

export const otherProjects = [
  "Chamados de Manutenção",
  "Custos de Importação",
  "Biblioteca de Mídias para clientes",
  "Agenda de Salas e Veículos",
  "Acesso Único aos aplicativos internos",
  "Mural Digital (TV)",
  "Pegada de Carbono da mobilidade",
];

export const steps = [
  { n: "01", title: "Levantamento", text: "Entendo o processo com quem vai usar e reúno as planilhas, formulários e regras envolvidas.", log: "entendendo o processo" },
  { n: "02", title: "Protótipo", text: "Valido um protótipo visual com os usuários antes de começar o desenvolvimento.", log: "protótipo aprovado" },
  { n: "03", title: "Desenvolvimento", text: "Desenvolvo em etapas a partir de uma especificação, com apoio de IA, testando cada parte.", log: "desenvolvendo em etapas" },
  { n: "04", title: "Entrega", text: "Publico em servidor ou na Vercel e deixo a documentação pronta para manutenção.", log: "documentação pronta" },
];

export const about = {
  text: "Comecei na TI em 2023, no suporte helpdesk da FGV Ferragens para Móveis. Em 2024 passei a desenvolver as aplicações internas da empresa e hoje sou responsável pelo ciclo completo: levantamento, protótipo, desenvolvimento, deploy e documentação.",
  timeline: [
    { year: "2023", text: "Estágio em suporte helpdesk na FGV Ferragens para Móveis; em dezembro, Assistente de TI" },
    { year: "2024", text: "Primeiras aplicações em produção" },
    { year: "2026", text: "Desenvolvedor full stack" },
  ],
  education: [
    { title: "Pós em Inteligência Artificial e Ciência de Dados", place: "PUCPR · cursando" },
    { title: "Pós em Desenvolvimento Full Stack", place: "FIAP · 2025–2026" },
    { title: "Análise e Desenvolvimento de Sistemas", place: "Universidade Positivo · 2022–2023" },
  ],
  skills: ["React", "Next.js", "TypeScript", "Firebase", "Firestore", "SQL Server", "Protheus / TOTVS", "Gmail API", "Google Calendar API", "Node.js", "PM2", "Vercel", "Git / GitHub", "Claude Code", "Python (dados)"],
};

export const spreadsheetCells = [
  "A1", "=SOMA(", "#REF!", "PROCV", "12,5%",
  "B7", "??", "=SE(", "#N/D", "v3_final",
  "C2", "copiar", "=B7*", "colar", "#VALOR!",
  "D9", "=SOMA(", "ok?", "PROCV", "rev2",
  "E1", "manual", "#REF!", "=SE(", "final2",
  "F4", "??", "=B7*", "copiar", "12,5%",
  "G8", "colar", "=SOMA(", "#N/D", "v4",
];
