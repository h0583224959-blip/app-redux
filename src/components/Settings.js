import { useDispatch } from 'react-redux';
import { setFontSize, setLanguage, toggleTheme } from '../features/settings/settingsSlice';

function Settings({ text, language, theme, fontSize }) {
  const dispatch = useDispatch();
  const isHebrew = language === 'he';

  return (
    <section className="settings-card card" aria-labelledby="settings-heading">
      <div className="card-heading">
        <div className="heading-icon">✳</div>
        <div>
          <h2 id="settings-heading">{text.settings}</h2>
          <p>{isHebrew ? 'הגדרות כלליות' : 'General preferences'}</p>
        </div>
      </div>

      <div className="setting-row">
        <div className="setting-description">
          <span className="setting-icon language-icon">文</span>
          <div>
            <h3>{text.language}</h3>
            <p>{text.languageHelp}</p>
          </div>
        </div>
        <div className="segmented-control" role="group" aria-label={text.language}>
          <button
            type="button"
            className={language === 'he' ? 'segment active' : 'segment'}
            onClick={() => dispatch(setLanguage('he'))}
            aria-pressed={language === 'he'}
          >עברית</button>
          <button
            type="button"
            className={language === 'en' ? 'segment active' : 'segment'}
            onClick={() => dispatch(setLanguage('en'))}
            aria-pressed={language === 'en'}
          >English</button>
        </div>
      </div>

      <div className="setting-row">
        <div className="setting-description">
          <span className="setting-icon theme-icon">{theme === 'light' ? '☼' : '☾'}</span>
          <div>
            <h3>{text.theme}</h3>
            <p>{text.themeHelp}</p>
          </div>
        </div>
        <div className="segmented-control theme-control" role="group" aria-label={text.theme}>
          <button
            type="button"
            className={theme === 'light' ? 'segment active' : 'segment'}
            onClick={() => theme === 'dark' && dispatch(toggleTheme())}
            aria-pressed={theme === 'light'}
          ><span aria-hidden="true">☼</span> {text.light}</button>
          <button
            type="button"
            className={theme === 'dark' ? 'segment active' : 'segment'}
            onClick={() => theme === 'light' && dispatch(toggleTheme())}
            aria-pressed={theme === 'dark'}
          ><span aria-hidden="true">☾</span> {text.dark}</button>
        </div>
      </div>

      <div className="setting-row setting-row--font">
        <div className="setting-description">
          <span className="setting-icon text-icon">Aa</span>
          <div>
            <h3>{text.textSize}</h3>
            <p>{text.textHelp}</p>
          </div>
        </div>
        <div className="font-size-control">
          <span className="font-size-label">{text.small}</span>
          <input
            type="range"
            min="10"
            max="30"
            value={fontSize}
            onChange={(event) => dispatch(setFontSize(event.target.value))}
            aria-label={text.textSize}
            style={{ '--range-progress': `${((fontSize - 10) / 20) * 100}%` }}
          />
          <span className="font-size-label font-size-label--large">{text.large}</span>
          <output className="font-size-value">{fontSize}px</output>
        </div>
      </div>

      <div className="card-footer">
        <span className="saved-check">✓</span>
        <span>{text.saved}</span>
      </div>
    </section>
  );
}

export default Settings;
