import data from "../data/portfolioData.js";
import { isLive } from "../data/sections.js";
import Section from "./Section.jsx";

export default function ServicesSection() {
  if (!isLive("services")) return null;
  return (
    <Section id="services" heading={data.services.heading}>
      <ol className="rows">
        {data.services.items.map((s, i) => (
          <li key={s.name}>
            <span>{String(i + 1).padStart(2, "0")}</span>
            <h3>{s.name}</h3>
            <p>{s.description}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
