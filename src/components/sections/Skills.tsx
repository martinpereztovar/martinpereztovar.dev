const groups = [
  {
    title: "Backend",
    skills: ["Node.js", "Java", "Spring Boot", "REST APIs", "PostgreSQL"],
  },
  {
    title: "Frontend",
    skills: ["React", "Next.js", "TypeScript", "Tailwind CSS"],
  },
  {
    title: "Cloud & Infra",
    skills: ["AWS", "Docker", "Vercel", "CI/CD"],
  },
  {
    title: "AI Integration",
    skills: ["Groq API", "Llama 3", "OpenAI API", "PDF parsing"],
  },
];

export default function Skills() {
  return (
    <div className="wrapper">
      <section className="section">
        <div className="section-label">Skills</div>
        <h2 className="section-title skills-title">Tech Stack</h2>
        <div className="skills-grid">
          {groups.map((group) => (
            <div className="skill-group" key={group.title}>
              <div className="skill-group-title">{group.title}</div>
              <div className="skill-list">
                {group.skills.map((skill) => (
                  <span className="skill-chip" key={skill}>
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
