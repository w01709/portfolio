import { projects, socialLinks } from "@/lib/data";
import ProjectRow from "@/components/ProjectRow";

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="mx-auto max-w-5xl px-6 py-24">
        <p className="font-mono text-sm text-accent">olá, eu sou</p>
        <h1 className="mt-2 font-display text-5xl font-semibold tracking-tight sm:text-6xl">
          Pedro Ladeira
        </h1>
        <p className="mt-4 max-w-xl text-lg text-muted">
          Desenvolvedor fullstack e analista de dados, com experiência em desenvolvimento web, 
        </p>
      </section>

      {/* Projetos + Sobre/Contato */}
      <section className="mx-auto grid max-w-5xl gap-12 px-6 pb-24 lg:grid-cols-[1.6fr_1fr]">
        <div id="projetos">
          <h2 className="mb-4 font-mono text-xs uppercase tracking-widest text-muted">
            Projetos
          </h2>
          <div className="border-t border-border">
            {projects.map((project) => (
              <ProjectRow key={project.slug} project={project} />
            ))}
          </div>
        </div>

        <div id="sobre" className="space-y-8">
          <div>
            <h2 className="mb-3 font-mono text-xs uppercase tracking-widest text-muted">
              Sobre
            </h2>
            <p className="text-sm leading-relaxed text-foreground">
              Programador por hobbie desde 2016, desenvolvi meus primeiros projetos ainda com dez anos de idade.
            </p>
          </div>

          <div id="contato">
            <h2 className="mb-3 font-mono text-xs uppercase tracking-widest text-muted">
              Contato
            </h2>
            <ul className="space-y-2 text-sm">
              {socialLinks.map((social) => (
                <li key={social.name}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted transition-colors hover:text-accent"
                  >
                    {social.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}