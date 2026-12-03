// The hand-edited photo dividers between sections, with the section title.
function SectionBanner({ id, image, title }) {
  return (
    <div className="section-banner" id={id}>
      <img src={image} alt="" aria-hidden="true" loading="lazy" />
      <h2 className="section-title">{title}</h2>
    </div>
  );
}

export default SectionBanner;
