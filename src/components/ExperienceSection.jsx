import data from "../data/portfolioData.js";
import { isLive } from "../data/sections.js";
import Section from "./Section.jsx";

export default function ExperienceSection() {
  if (!isLive("experience")) return null;
  return (
    <Section id="experience" heading={data.experience.heading}>
      <ol className="rows">
        {data.experience.items.map((e) => (
          <li key={e.company + e.start}>
            <span>{[e.start, e.end].filter(Boolean).join(" – ")}</span>
            <div>
              {e.logo && <img className="exp-logo" src={e.logo} alt="" loading="lazy" />}
              <h3>{e.role}</h3>
              <p>{[e.company, e.location].filter(Boolean).join(", ")}</p>
            </div>
            <div>
              {[["Responsibilities", e.responsibilities], ["Achievements", e.achievements]].map(([t, l]) =>
                l?.length ? (
                  <div key={t}><h4>{t}</h4><ul>{l.map((x) => <li key={x}>{x}</li>)}</ul></div>
                ) : null
              )}
              {e.photos?.map((ph) => (
                <img key={ph.src} src={ph.src} alt={ph.alt} width={ph.width} height={ph.height} loading="lazy" />
              ))}
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
