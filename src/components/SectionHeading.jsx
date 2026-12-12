export default function SectionHeading({ eyebrow, children, description, light = false }) {
  return (
    <div className={`section-heading${light ? " section-heading-light" : ""}`}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2>{children}</h2>
      {description && <p className="section-description">{description}</p>}
    </div>
  );
}
