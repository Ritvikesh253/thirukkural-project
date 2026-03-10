import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import Layout from '@/components/Layout';
import { useLanguage } from '@/contexts/LanguageContext';
import { books, uiText } from '@/data/kurals';

const bookIcons = ['🕉️', '⚖️', '❤️'];
const bookGradients = [
  'from-primary/20 to-accent/10',
  'from-primary/15 to-primary/5',
  'from-accent/20 to-primary/10',
];

export default function Index() {
  const navigate = useNavigate();
  const { language } = useLanguage();

  return (
    <Layout>
      <div className="max-w-5xl mx-auto pt-8 sm:pt-16">
        {/* Hero */}
        <div className="text-center mb-16">
          <h1 className="font-tamil text-4xl sm:text-6xl md:text-7xl text-primary text-glow mb-4">
            திருக்குறள்
          </h1>
          <p className="font-display text-lg sm:text-xl text-muted-foreground italic mb-2">
            {uiText.subtitle[language]}
          </p>
          <p className="text-sm text-muted-foreground">
            {uiText.byThiruvalluvar[language]} • 1,330 {uiText.kuralsCount[language]}
          </p>
          <div className="mt-6 h-px w-24 mx-auto bg-primary/30" />
        </div>

        {/* Three Books */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {books.map((book, i) => (
            <motion.button
              key={book.id}
              onClick={() => navigate(`/book/${book.id}`)}
              className={`glass-card rounded-2xl p-6 sm:p-8 text-left transition-all duration-300 group bg-gradient-to-br ${bookGradients[i]}`}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + i * 0.15, duration: 0.5 }}
              whileHover={{ y: -4, scale: 1.02 }}
            >
              <span className="text-3xl mb-4 block">{bookIcons[i]}</span>
              <h2 className="font-tamil text-2xl text-primary text-glow mb-1">
                {book.name.ta}
              </h2>
              {language !== 'ta' && (
                <p className="font-display text-lg text-foreground/80 mb-3">
                  {book.name[language]}
                </p>
              )}
              <p className="text-sm text-muted-foreground mb-6 leading-relaxed">
                {book.description[language]}
              </p>
              <div className="flex items-center gap-4 text-xs text-muted-foreground">
                <span>{book.chapters} {uiText.chaptersCount[language]}</span>
                <span className="text-primary/30">•</span>
                <span>{book.kurals} {uiText.kuralsCount[language]}</span>
              </div>
              <div className="mt-4 text-sm text-primary font-display tracking-wider group-hover:translate-x-1 transition-transform">
                {uiText.explore[language]} →
              </div>
            </motion.button>
          ))}
        </div>
      </div>
    </Layout>
  );
}
