function Image({ imageLink, hebrewAlt, englishAlt, language, theme }) {
  return (
    <div className={`artwork-frame artwork-frame--${theme}`}>
      <img
        className="settings-artwork"
        src={imageLink}
        alt={language === 'he' ? hebrewAlt : englishAlt}
      />
    </div>
  );
}

export default Image;
