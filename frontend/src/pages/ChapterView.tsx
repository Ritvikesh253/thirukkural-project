import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Volume2 } from 'lucide-react';
import Layout from '@/components/Layout';
import { useLanguage } from '@/contexts/LanguageContext';
import { getChapterByNumber, getBookById, getKuralsByChapter, uiText } from '@/data/kurals';
import { speakKural, stopSpeaking } from '@/lib/speech';

export default function ChapterView() {
  const { chapterNum } = useParams<{ chapterNum: string }>();
  const navigate = useNavigate();
  const { language } = useLanguage();

  const chapter = getChapterByNumber(Number(chapterNum));
  const book = chapter ? getBookById(chapter.book) : undefined;
  const kurals = getKuralsByChapter(Number(chapterNum));

  if (!chapter || !book) return <Layout><p className="text-center text-muted-foreground mt-20">Chapter not found</p></Layout>;

  return (
    <Layout
      showBack
      breadcrumbs={[
        { label: book.name[language], path: `/book/${book.id}` },
        { label: `${uiText.chapter[language]} ${chapter.number}` },
      ]}
    >
      <div className="max-w-3xl mx-auto pt-4">
        <div className="text-center mb-10">
          <p className="text-xs text-muted-foreground uppercase tracking-widest mb-2">{uiText.chapter[language]} {chapter.number}</p>
          <h1 className="font-tamil text-2xl sm:text-3xl text-primary text-glow mb-1">{chapter.name.ta}</h1>
          {language !== 'ta' && <p className="font-display text-lg text-foreground/80">{chapter.name[language]}</p>}
        </div>

        {kurals.length === 0 ? (
          <p className="text-center text-muted-foreground py-12">{uiText.noDataAvailable[language]}</p>
        ) : (
          <div className="space-y-4">
            {kurals.map((kural, i) => (
              <motion.div
                key={kural.number}
                className="glass-card rounded-xl p-5 sm:p-6 cursor-pointer hover:border-primary/40 transition-all"
                onClick={() => navigate(`/kural/${kural.number}`)}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05, duration: 0.4 }}
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <span className="text-xs text-primary/50 font-mono">{uiText.kural[language]} {kural.number}</span>
                    <p className="font-tamil text-lg sm:text-xl text-primary mt-2 leading-relaxed">{kural.tamil.line1}</p>
                    <p className="font-tamil text-lg sm:text-xl text-primary leading-relaxed">{kural.tamil.line2}</p>
                    {language !== 'ta' && (
                      <p className="text-sm text-muted-foreground mt-3 leading-relaxed">{kural.translations[language]}</p>
                    )}
                  </div>
                  <button
                    onClick={(e) => { e.stopPropagation(); speakKural(kural, language); }}
                    className="w-10 h-10 rounded-full flex items-center justify-center border-2 border-primary/30 bg-white/5 hover:border-[#D4AF37] hover:shadow-[0_0_12px_rgba(212,175,55,0.3)] hover:scale-110 transition-all shrink-0"
                    title={uiText.listen[language]}
                  >
                    <Volume2 className="w-4 h-4 text-primary" />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </Layout>
  );
}
