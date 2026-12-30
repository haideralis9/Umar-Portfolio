import data from "../data/portfolioData.js";
import { isLive } from "../data/sections.js";
import Section from "./Section.jsx";

export default function SkillsSection() {
  if (!isLive("skills")) return null;
  return (
    <Section id="skills" heading={data.skills.heading}>
      <ul className="rows">
        {data.skills.items.map((s) => (
          <li key={s.name}>
            <h3>{s.name}</h3>
            <p>{s.description}</p>
            <p>{s.evidence}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
