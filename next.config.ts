import type { NextConfig } from "next";

// Detecta se o build está rodando dentro do GitHub Actions
const isGithubActions = process.env.GITHUB_ACTIONS === "true";

let basePath = "";

if (isGithubActions && process.env.GITHUB_REPOSITORY) {
  const repo = process.env.GITHUB_REPOSITORY.split("/")[1];

  // Se o repositório for do tipo "usuario.github.io", o site fica na raiz
  // e não precisa de basePath. Caso contrário, usa "/nome-do-repositorio".
  if (!repo.endsWith(".github.io")) {
    basePath = `/${repo}`;
  }
}

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
