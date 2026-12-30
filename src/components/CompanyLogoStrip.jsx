import data from "../data/portfolioData.js";

export default function CompanyLogoStrip() {
  const list = data.companies.filter((c) => data.previewMode || c.confirmed);
  if (!list.length) return null;
  return (
    <section className="strip" aria-label="Companies">
      <ul>
        {list.map((c) => (
          <li key={c.name}>
            <img src={c.logo} alt={c.name} width={c.w} height={c.h} style={{ "--w": c.w }} />
          </li>
        ))}
      </ul>
    </section>
  );
}
