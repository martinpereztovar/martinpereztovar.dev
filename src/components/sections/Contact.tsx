export default function Contact() {
  return (
    <div className="wrapper">
      <section className="section" id="contact">
        <div className="contact-grid">
          <div>
            <div className="section-label">Contact</div>
            <h2 className="contact-title">
              Let&apos;s work
              <br />
              together.
            </h2>
            <p className="contact-desc">
              Available for freelance projects. I work with startups and small
              businesses that need reliable, full-stack development.
            </p>
            <div className="social-links">
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="social-link"
              >
                GH
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="social-link"
              >
                in
              </a>
              <a
                href="https://upwork.com"
                target="_blank"
                rel="noopener noreferrer"
                className="social-link"
              >
                UW
              </a>
            </div>
          </div>
          <form className="contact-form">
            <input
              className="form-input"
              type="text"
              name="name"
              placeholder="Your name"
              aria-label="Your name"
            />
            <input
              className="form-input"
              type="email"
              name="email"
              placeholder="Email"
              aria-label="Email"
            />
            <textarea
              className="form-input"
              name="message"
              placeholder="Tell me about your project"
              aria-label="Tell me about your project"
            />
            <button className="btn-submit" type="submit">
              Send message →
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}
