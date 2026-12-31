import data from "../data/portfolioData.js";
import { isLive } from "../data/sections.js";
import Dropdown from "./Dropdown.jsx";

const Meta = ({ main, extra }) => (<>{main} <span className="sep">|</span> <span className="muted">{extra}</span></>);

function ReadMore({ job }) {
  const written = job.roles.filter((r) => r.details.length);
  return (
    <details className="more">
      <summary className="more-btn">
        <span className="when-closed">Read More</span><span className="when-open">Read Less</span> <span aria-hidden="true">›</span>
      </summary>
      {written.length ? written.map((r) => (
        <div key={r.title}>
          {job.roles.length > 1 && <h4>{r.title}</h4>}
          <ul>{r.details.map((d) => <li key={d}>{d}</li>)}</ul>
        </div>
      )) : <p className="muted">Full details coming soon.</p>}
    </details>
  );
}

export default function ExperienceSection() {
  if (!isLive("experience")) return null;
  const { heading, open, items } = data.experience;
  return (
    <Dropdown id="experience" heading={heading} open={open}>
      <ol className="jobs">
        {items.map((job) => {
          const many = job.roles.length > 1;
          const [role] = job.roles;
          return (
            <li key={job.company} className="job">
              {job.logo && <img className="job-logo" src={job.logo} alt="" loading="lazy" />}
              {many ? (
                <>
                  <h3><Meta main={job.company} extra={job.dates} /></h3>
                  <ol className="timeline">
                    {job.roles.map((r) => (
                      <li key={r.title}>
                        <h4><Meta main={r.title} extra={r.type} /></h4>
                        <p className="muted">{r.dates}</p>
                        <p className="summary">{r.summary}</p>
                      </li>
                    ))}
                  </ol>
                </>
              ) : (
                <>
                  <h3><Meta main={role.title} extra={role.type} /></h3>
                  <p><Meta main={job.company} extra={job.dates} /></p>
                  <p className="summary">{role.summary}</p>
                </>
              )}
              <ReadMore job={job} />
            </li>
          );
        })}
      </ol>
    </Dropdown>
  );
}
