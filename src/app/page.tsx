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
          Desenvolvedor fullstack e analista de dados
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
              Programador desde 2016, desenvolvi meus primeiros projetos ainda aos dez anos de idade. Neste período, 
              aprendendi os fundamentos da Ciência da Computação e me descobri minha paixão pela área.
            </p>

            <p className="mt-4 text-sm leading-relaxed text-foreground">
              Ao longo da minha trajetória, participei de diversos projetos em equipe, sobretudo de desenvolvimento de 
              jogos. Busquei me aprimorar também realizando cursos online, como CS50, da Harvard, além do estudo contínuo 
              da documentação de linguagens como C, JavaScript e TypeScript.
            </p>

            <p className="mt-4 text-sm leading-relaxed text-foreground">
              Atualmente, atuo remotamente como analista de dados e desenvolvedor, enquanto curso Ciência de Dados na 
              Universidade Federal de Viçosa, buscando a cada dia mais o conhecimento.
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