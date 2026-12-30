import data from "../data/portfolioData.js";
import { isLive } from "../data/sections.js";
import Section from "./Section.jsx";

export default function CertificationsSection() {
  if (!isLive("certifications")) return null;
  return (
    <Section id="certifications" heading={data.certifications.heading}>
      <ul className="rows">
        {data.certifications.items.map((c) => (
          <li key={c.name}>
            <span>{c.date}</span>
            <h3>{c.name}</h3>
            <div>
              <p>{[c.institution, c.level].filter(Boolean).join(" · ")}</p>
              {c.image && <img src={c.image} alt={`Certificate: ${c.name}`} loading="lazy" />}
              {c.link && <a className="navlink" href={c.link} target="_blank" rel="noreferrer noopener">View credential</a>}
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}
