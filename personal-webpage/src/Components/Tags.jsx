function Tags({ items, label = 'Technologies' }) {
  if (!items?.length) return null;
  return (
    <ul className="tags" aria-label={label}>
      {items.map((t) => (
        <li key={t} className="tag">
          {t}
        </li>
      ))}
    </ul>
  );
}

export default Tags;
