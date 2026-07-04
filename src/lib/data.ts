export type Project = {
  slug: string;
  title: string;
  summary: string;
  description: string;
  stack: string[];
  year: string;
  role: string;
  liveUrl?: string;
  repoUrl?: string;
};

export const projects: Project[] = [
  {
    slug: "trabalho-indices-poder-compra",
    title: "Quanto vale o dinheiro nas capitais brasileiras?",
    summary: "Uma análise do poder de compra nas 26 capitais brasileiras.",
    description:
      "Evolução do custo da cesta básica alimentar nas capitais brasileiras (2006–2025), com análise de taxas de variação, índices de preços e deflacionamento.",
    stack: ["R", "Python"],
    year: "2026",
    role: "Data Science",
    repoUrl: "https://github.com/w01709/trabalho-indices-poder-compra",
  },
  {
    slug: "programacao-competitiva",
    title: "Programação Competitiva",
    summary: "Lista de exercícios corrigidos de programação competitiva.",
    description: "Variados exercícios de programação competitiva retirados do LeetCode e Neps Academy corrigidos e com comentários.",
    stack: ["C", "C++"],
    year: "2025",
    role: "Competitive Programming",
    repoUrl: "https://github.com/w01709/programacao-competitiva",
  },
];

export type SocialLink = {
  name: string;
  href: string;
  icon: "github" | "linkedin" | "instagram" | "mail";
};

export const socialLinks: SocialLink[] = [
  { name: "GitHub", href: "https://github.com/w01709", icon: "github" },
  { name: "LinkedIn", href: "https://linkedin.com/in/pedroladeiradev", icon: "linkedin" },
  { name: "Instagram", href: "https://instagram.com/dsl.pedro", icon: "instagram" },
  { name: "E-mail", href: "mailto:pedrodasilvaladeira5@gmail.com", icon: "mail" },
];