import { useLanguage } from '@/contexts/LanguageContext';
import { Language, languageNames } from '@/data/kurals';

const languages: Language[] = ['ta', 'en', 'hi', 'te', 'ur'];

export default function LanguageSelector() {
  const { language, setLanguage } = useLanguage();

  return (
    <select
      value={language}
      onChange={(e) => setLanguage(e.target.value as Language)}
      className="glass-card rounded-lg px-3 py-2 text-sm text-foreground bg-card border-border cursor-pointer focus:outline-none focus:ring-1 focus:ring-primary"
    >
      {languages.map((lang) => (
        <option key={lang} value={lang} className="bg-card text-foreground">
          {languageNames[lang][lang]}
        </option>
      ))}
    </select>
  );
}
