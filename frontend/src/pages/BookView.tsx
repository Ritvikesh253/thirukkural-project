import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import Layout from '@/components/Layout';
import { useLanguage } from '@/contexts/LanguageContext';
import { getChaptersByBook, getBookById, getKuralsByChapter, uiText } from '@/data/kurals';

export default function BookView() {
  const { bookId } = useParams<{ bookId: string }>();
  const navigate = useNavigate();
  const { language } = useLanguage();

  const book = getBookById(bookId || '');
  const chapters = getChaptersByBook(bookId || '');

  if (!book) return <Layout><p className="text-center text-muted-foreground mt-20">Book not found</p></Layout>;

  return (
    <Layout showBack breadcrumbs={[{ label: book.name[language] }]}>
      <div className="max-w-5xl mx-auto pt-4">
        <div className="text-center mb-10">
          <h1 className="font-tamil text-3xl sm:text-4xl text-primary text-glow mb-1">{book.name.ta}</h1>
          {language !== 'ta' && <p className="font-display text-xl text-foreground/80">{book.name[language]}</p>}
          <p className="text-sm text-muted-foreground mt-2">{book.chapters} {uiText.chaptersCount[language]}</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {chapters.map((ch, i) => {
            const hasKurals = getKuralsByChapter(ch.number).length > 0;
            return (
              <motion.button
                key={ch.number}
                onClick={() => hasKurals && navigate(`/chapter/${ch.number}`)}
                className={`glass-card rounded-xl p-5 text-left transition-all group ${hasKurals ? 'cursor-pointer' : 'opacity-50 cursor-default'}`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.03, duration: 0.4 }}
                whileHover={hasKurals ? { y: -2 } : {}}
              >
                <div className="flex items-start gap-3">
                  <span className="text-xs text-primary/60 font-mono mt-1">{ch.number}</span>
                  <div>
                    <p className="font-tamil text-base text-primary">{ch.name.ta}</p>
                    {language !== 'ta' && <p className="text-sm text-foreground/70 mt-0.5">{ch.name[language]}</p>}
                    <p className="text-xs text-muted-foreground mt-2">
                      {hasKurals ? `10 ${uiText.kuralsCount[language]}` : uiText.noDataAvailable[language]}
                    </p>
                  </div>
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>
    </Layout>
  );
}
