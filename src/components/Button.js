function Button({ hebrewText, englishText, onClick, theme, language, fontSize, type = 'button' }) {
  return (
    <button
      className={`action-button action-button--${theme}`}
      type={type}
      onClick={onClick}
      style={{ fontSize: `${fontSize}px` }}
    >
      {language === 'he' ? hebrewText : englishText}
    </button>
  );
}

export default Button;
