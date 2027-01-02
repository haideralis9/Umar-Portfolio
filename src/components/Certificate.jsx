import { useRef } from "react";

// Box with a thumbnail and "View Certificate"; the popup takes the size of the certificate itself.
export default function Certificate({ title, image, date }) {
  const ref = useRef(null);
  const show = () => ref.current.showModal();
  const alt = `${title} certificate`;
  return (
    <div className="cert">
      <button type="button" className="cert-box" onClick={show} aria-label={`View certificate: ${title}`}>
        <img src={image} alt="" loading="lazy" />
      </button>
      <button type="button" className="cert-link" onClick={show}>View Certificate</button>
      <dialog ref={ref} className="cert-pop" aria-label={alt}
        onClick={(e) => e.target === ref.current && ref.current.close()}>
        <button type="button" className="cert-close" onClick={() => ref.current.close()} aria-label="Close">×</button>
        <img src={image} alt={alt} />
        {date && <p>Completed: {date}</p>}
      </dialog>
    </div>
  );
}
