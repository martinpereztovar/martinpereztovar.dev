import ProjectCarousel from "@/components/ui/ProjectCarousel";

interface ProjectCardProps {
  number: string;
  title: string;
  url: string;
  urlLabel: string;
  highlight: string;
  description: string;
  stack: string[];
  project: "livro-magico" | "rifanet" | "minha-arte";
  reverse?: boolean;
}

function ProjectCard({
  number,
  title,
  url,
  urlLabel,
  highlight,
  description,
  stack,
  project,
  reverse = false,
}: ProjectCardProps) {
  return (
    <article className={`project-row${reverse ? " reverse" : ""}`}>
      <div className="project-preview">
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className={`preview-badge ${reverse ? "badge-right" : "badge-left"}`}
        >
          {urlLabel}
        </a>
        <div className="preview-inner project-gallery-inner">
          <ProjectCarousel project={project} title={title} />
        </div>
      </div>
      <div className="project-info">
        <div>
          <div className="project-number">{number}</div>
          <h3 className="project-title">{title}</h3>
          <div className="project-highlight">{highlight}</div>
          <p className="project-desc">{description}</p>
          <div className="project-stack">
            {stack.map((technology) => (
              <span className="stack-pill" key={technology}>
                {technology}
              </span>
            ))}
          </div>
        </div>
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="project-link"
        >
          ↗ Live site
        </a>
      </div>
    </article>
  );
}

export default function Projects() {
  return (
    <div className="wrapper">
      <section className="section" id="projects">
        <div className="section-label">Work</div>
        <h2 className="section-title">Projects</h2>
        <p className="section-sub">
          Real products, real clients, real problems solved.
        </p>

        <ProjectCard
          number="01 / 03"
          title="Meu Livro Mágico"
          url="https://www.meulivromagico.org"
          urlLabel="meulivromagico.org"
          highlight="End-to-end purchase flow — story selection to Mercado Pago checkout in a single seamless experience"
          description="Children's personalized book platform. Parents choose a story, personalize it with the child's name and details, select a plan and complete payment — all without leaving the page."
          stack={["Next.js", "Node.js", "Mercado Pago API", "PostgreSQL"]}
          project="livro-magico"
        />

        <ProjectCard
          number="02 / 03"
          title="RifaNet"
          url="https://www.rifanet.site"
          urlLabel="rifanet.site"
          highlight="WhatsApp Business integration — site visitors converted to leads via automated conversation flows"
          description="Raffle platform for the Venezuelan market with full transparency — winners determined by official Táchira Lottery results. CTA buttons initiate a pre-filled WhatsApp conversation."
          stack={["React", "Node.js", "WhatsApp Business", "PostgreSQL"]}
          project="rifanet"
          reverse
        />

        <ProjectCard
          number="03 / 03"
          title="Minha Arte – Taty Salvatore"
          url="https://minha-arte-taty-salvatore.vercel.app"
          urlLabel="minha-arte-taty-salvatore.vercel.app"
          highlight="Custom CMS — non-technical client manages her entire portfolio independently, no developer needed"
          description="Artist portfolio with a private admin panel built exclusively for the client. She can upload new illustrations, reorder and delete existing works without touching code."
          stack={["Next.js", "React", "Vercel", "Custom CMS"]}
          project="minha-arte"
        />
      </section>
    </div>
  );
}
