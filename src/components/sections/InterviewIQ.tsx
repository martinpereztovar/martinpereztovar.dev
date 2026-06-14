const features = [
  "CV parsing + job description analysis",
  "Skills gap identification",
  "Personalized interview simulation",
  "Powered by Llama 3 via Groq",
];

export default function InterviewIQ() {
  return (
    <div className="wrapper">
      <section className="section" id="blog">
        <div className="section-label">Featured Tool</div>
        <div className="iq-card">
          <div>
            <span className="iq-badge">🔨 In development</span>
            <h2 className="iq-title">InterviewIQ</h2>
            <p className="iq-desc">
              Upload your CV and paste a job description. Get an instant skills
              match analysis and a custom set of interview questions — with
              tailored tips on how to answer each one.
            </p>
            <ul className="iq-features">
              {features.map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>
          </div>
          <div className="iq-visual">
            <div className="iq-icon">🎯</div>
            <div className="iq-label">
              Next.js
              <br />
              Node.js
              <br />
              Groq API
              <br />
              PDF parsing
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
