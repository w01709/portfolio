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
    slug: "projeto-um",
    title: "Nome do Projeto 1",
    summary: "Uma frase curta explicando o que esse projeto resolve.",
    description:
      "Descrição mais completa do projeto: o problema, a solução, as decisões técnicas que valem destaque e o resultado final.",
    stack: ["Next.js", "TypeScript", "Tailwind"],
    year: "2026",
    role: "Full-stack",
    liveUrl: "https://exemplo.com",
    repoUrl: "https://github.com/seu-usuario/projeto-um",
  },
  {
    slug: "projeto-dois",
    title: "Nome do Projeto 2",
    summary: "Outra frase curta explicando o projeto.",
    description: "Descrição completa do segundo projeto aqui.",
    stack: ["React", "Node.js", "PostgreSQL"],
    year: "2025",
    role: "Backend",
    repoUrl: "https://github.com/seu-usuario/projeto-dois",
  },
];

export type SocialLink = {
  name: string;
  href: string;
  icon: "github" | "linkedin" | "instagram" | "mail";
};

export const socialLinks: SocialLink[] = [
  { name: "GitHub", href: "https://github.com/seu-usuario", icon: "github" },
  { name: "LinkedIn", href: "https://linkedin.com/in/seu-usuario", icon: "linkedin" },
  { name: "Instagram", href: "https://instagram.com/seu-usuario", icon: "instagram" },
  { name: "E-mail", href: "mailto:voce@email.com", icon: "mail" },
];