function List({ hebrewItems, englishItems, language, theme, fontSize }) {
  const items = language === 'he' ? hebrewItems : englishItems;

  return (
    <ul className={`preview-list preview-list--${theme}`} style={{ fontSize: `${fontSize}px` }}>
      {items.map((item, index) => (
        <li key={`${index}-${item}`}>
          <span className="list-check" aria-hidden="true">✓</span>
          {item}
        </li>
      ))}
    </ul>
  );
}

export default List;
