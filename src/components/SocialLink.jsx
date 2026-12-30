export default function SocialLink({ label, url }) {
  if (!url)
    return (
      <span className="navlink is-off" aria-disabled="true" title={`${label} link coming soon`}>
        {label}
      </span>
    );
  return (
    <a className="navlink" href={url} target="_blank" rel="noreferrer noopener">
      {label}
    </a>
  );
}
