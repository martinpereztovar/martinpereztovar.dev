const links = [
  { label: "Home", href: "#home" },
  { label: "Projects", href: "#projects" },
  { label: "Blog", href: "#blog" },
  { label: "Contact", href: "#contact" },
];

export default function Nav() {
  return (
    <nav className="portfolio-nav">
      <a className="nav-logo" href="#home">
        martinpereztovar<span>.</span>dev
      </a>
      <ul className="nav-links">
        {links.map((link, index) => (
          <li key={link.href}>
            <a className={index === 0 ? "active" : undefined} href={link.href}>
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
