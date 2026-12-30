export default function Section({ id, heading, children }) {
  return (
    <section id={id} className="block" aria-labelledby={`${id}-h`}>
      <h2 id={`${id}-h`}>{heading}</h2>
      {children}
    </section>
  );
}
