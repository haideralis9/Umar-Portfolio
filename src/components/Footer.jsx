import data from "../data/portfolioData.js";
import { navItems, goTo } from "../data/sections.js";
import SocialLink from "./SocialLink.jsx";

export default function Footer() {
  if (!data.footer.visible) return null;
  const { linkedin, instagram } = data.social;
  const { credit } = data.footer;
  return (
    <footer className="footer">
      <div><strong>{data.name}</strong><br />{data.title}</div>
      <nav aria-label="Footer">
        {navItems.filter((n) => n.live).map((n) => (
          <a key={n.id} className="navlink" href={`#${n.id}`} onClick={goTo(n.id)}>{n.label}</a>
        ))}
        {linkedin && <SocialLink label="LinkedIn" url={linkedin} />}
        {instagram && <SocialLink label="Instagram" url={instagram} />}
      </nav>
      <a className="navlink" href="#home" onClick={goTo("home")}>Back to Top ↑</a>
      <small>
        © {new Date().getFullYear()} {data.name}.
        {credit && (
          <span className="credit">
            {" "}Created by{" "}
            <a href={credit.url} target="_blank" rel="noreferrer noopener">{credit.name}</a>
          </span>
        )}
      </small>
    </footer>
  );
}
