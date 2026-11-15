import { useLanguage } from '../context/LanguageContext'
import { languages } from '../i18n/translations'

function LanguageSwitcher() {
  const { lang, setLang } = useLanguage()

  return (
    <div>
      <label htmlFor="lang-select" className="sr-only">Language</label>
      <select
        id="lang-select"
        value={lang}
        onChange={(e) => setLang(e.target.value)}
        className="rounded-md border border-brand-gold/40 bg-brand-card px-2 py-1 text-sm text-brand-cream focus:border-brand-gold focus:outline-none"
      >
        {languages.map((l) => (
          <option key={l.code} value={l.code}>{l.label}</option>
        ))}
      </select>
    </div>
  )
}

export default LanguageSwitcher