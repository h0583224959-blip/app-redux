import { useDispatch, useSelector } from 'react-redux';
import { resetSettings } from './features/settings/settingsSlice';
import Button from './components/Button';
import Image from './components/Image';
import List from './components/List';
import Settings from './components/Settings';
import './App.css';

const copy = {
  he: {
    greeting: 'מרחב אישי',
    title: 'ההגדרות שלי',
    subtitle: 'התאימי את החוויה בדיוק בשבילך',
    settings: 'התאמה אישית',
    language: 'שפה',
    languageHelp: 'בחרי את שפת הממשק',
    theme: 'ערכת צבעים',
    themeHelp: 'בחרי את המראה שנעים לך',
    light: 'מצב בהיר',
    dark: 'מצב כהה',
    textSize: 'גודל הטקסט',
    textHelp: 'שני את גודל הטקסט לנוחות הקריאה',
    small: 'קטן',
    large: 'גדול',
    preview: 'תצוגה מקדימה',
    previewTitle: 'הכל במקום אחד',
    previewText: 'השינויים שלך מתעדכנים מיד בכל הממשק.',
    listTitle: 'מה אפשר להתאים?',
    list: ['שפה עברית או אנגלית', 'ערכת צבעים בהירה או כהה', 'גודל טקסט בין 10 ל־30 פיקסלים'],
    reset: 'איפוס הגדרות',
    saved: 'השינויים מתעדכנים מיד בממשק',
    nav: 'הגדרות',
  },
  en: {
    greeting: 'YOUR SPACE',
    title: 'My settings',
    subtitle: 'Make your experience feel just right',
    settings: 'Personalize',
    language: 'Language',
    languageHelp: 'Choose your interface language',
    theme: 'Color theme',
    themeHelp: 'Choose the look that feels right',
    light: 'Light mode',
    dark: 'Dark mode',
    textSize: 'Text size',
    textHelp: 'Adjust text size for comfortable reading',
    small: 'Small',
    large: 'Large',
    preview: 'LIVE PREVIEW',
    previewTitle: 'Everything in one place',
    previewText: 'Your changes appear instantly across the interface.',
    listTitle: 'What can you customize?',
    list: ['Hebrew or English language', 'Light or dark color theme', 'Text size from 10 to 30 pixels'],
    reset: 'Reset settings',
    saved: 'Changes apply instantly across the interface',
    nav: 'Settings',
  },
};

function App() {
  const dispatch = useDispatch();
  const { language, theme, fontSize } = useSelector((state) => state.settings);
  const text = copy[language];
  const isHebrew = language === 'he';

  return (
    <div className={`app-shell theme-${theme}`} dir={isHebrew ? 'rtl' : 'ltr'}>
      <aside className="sidebar">
        <a className="brand" href="#home" aria-label="Settings home">
          <span className="brand-mark">s</span>
          <span className="brand-name">softspace</span>
        </a>
        <div className="sidebar-label">{isHebrew ? 'תפריט ראשי' : 'MAIN MENU'}</div>
        <div className="nav-item nav-item--active">
          <span className="nav-icon" aria-hidden="true">⚙</span>
          <span>{text.nav}</span>
          <span className="nav-indicator" />
        </div>
        <div className="sidebar-note">
          <span className="note-sparkle">✦</span>
          <p>{isHebrew ? 'הפינה שלך, בדרך שלך.' : 'Your space, your way.'}</p>
        </div>
        <div className="sidebar-profile">
          <div className="profile-avatar">H</div>
          <div>
            <strong>{isHebrew ? 'היי, הדסה' : 'Hi, Hadassa'}</strong>
            <span>{isHebrew ? 'החשבון שלי' : 'My account'}</span>
          </div>
          <span className="profile-dots">•••</span>
        </div>
      </aside>

      <main className="main-content" id="home">
        <header className="topbar">
          <span className="breadcrumb">{isHebrew ? 'מרחב אישי' : 'My space'} <span>/</span> {text.nav}</span>
          <div className="topbar-actions">
            <span className="status-dot" />
            <span className="status-copy">{isHebrew ? 'עדכון מיידי' : 'Instant updates'}</span>
            <div className="topbar-avatar">H</div>
          </div>
        </header>

        <section className="page-heading">
          <div>
            <p className="eyebrow">{text.greeting}</p>
            <h1>{text.title}</h1>
            <p className="page-subtitle">{text.subtitle}</p>
          </div>
          <Button
            hebrewText="איפוס"
            englishText="Reset"
            onClick={() => dispatch(resetSettings())}
            theme={theme}
            language={language}
            fontSize={14}
          />
        </section>

        <div className="dashboard-grid">
          <Settings text={text} language={language} theme={theme} fontSize={fontSize} />

          <section className="preview-card card" aria-labelledby="preview-heading">
            <div className="preview-card-heading">
              <div>
                <p className="eyebrow">{text.preview}</p>
                <h2 id="preview-heading">{text.previewTitle}</h2>
              </div>
              <span className="live-badge"><span /> LIVE</span>
            </div>
            <Image
              imageLink="/settings-art.svg"
              hebrewAlt="איור של מסך הגדרות עם צמחים"
              englishAlt="Illustration of a settings panel with plants"
              language={language}
              theme={theme}
            />
            <p className="preview-copy" style={{ fontSize: `${fontSize}px` }}>{text.previewText}</p>
            <Button
              hebrewText="זה נראה נהדר"
              englishText="Looks great"
              onClick={() => {}}
              theme={theme}
              language={language}
              fontSize={fontSize}
            />
          </section>
        </div>

        <section className="tips-card card">
          <div className="tips-heading">
            <span className="tips-icon">✦</span>
            <div>
              <h2>{text.listTitle}</h2>
              <p>{isHebrew ? 'כל האפשרויות שלך במקום אחד' : 'All your options in one place'}</p>
            </div>
          </div>
          <List
            hebrewItems={['שפה עברית או אנגלית', 'ערכת צבעים בהירה או כהה', 'גודל טקסט בין 10 ל־30 פיקסלים']}
            englishItems={['Hebrew or English language', 'Light or dark color theme', 'Text size from 10 to 30 pixels']}
            language={language}
            theme={theme}
            fontSize={fontSize}
          />
        </section>
        <footer className="page-footer">SOFTSPACE <span>·</span> {isHebrew ? 'נוצר עם מחשבה עלייך' : 'Made with you in mind'}</footer>
      </main>
    </div>
  );
}

export default App;
