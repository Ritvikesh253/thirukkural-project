import { useParams, useNavigate } from 'react-router-dom';
import { useEffect, useCallback, useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import Layout from '@/components/Layout';
import { useLanguage } from '@/contexts/LanguageContext';
import { getKuralByNumber, getChapterByNumber, getBookById, getKuralsByChapter, uiText, type Language } from '@/data/kurals';
import { speakKural, stopSpeaking, isAudioPlaying, LANG_LABELS } from '@/lib/speech';

const ALL_LANGS: Language[] = ['ta', 'en', 'hi', 'te', 'ur'];

export default function KuralView() {
  const { kuralNum } = useParams<{ kuralNum: string }>();
  const navigate = useNavigate();
  const { language } = useLanguage();
  const [playingLang, setPlayingLang] = useState<Language | null>(null);

  const kural = getKuralByNumber(Number(kuralNum));
  const chapter = kural ? getChapterByNumber(kural.chapter) : undefined;
  const book = chapter ? getBookById(chapter.book) : undefined;
  const chapterKurals = chapter ? getKuralsByChapter(chapter.number) : [];
  const currentIdx = chapterKurals.findIndex(k => k.number === kural?.number);
  const prevKural = currentIdx > 0 ? chapterKurals[currentIdx - 1] : null;
  const nextKural = currentIdx < chapterKurals.length - 1 ? chapterKurals[currentIdx + 1] : null;

  const goNext = useCallback(() => { if (nextKural) navigate(`/kural/${nextKural.number}`); }, [nextKural, navigate]);
  const goPrev = useCallback(() => { if (prevKural) navigate(`/kural/${prevKural.number}`); }, [prevKural, navigate]);

  // Stop speech when navigating away
  useEffect(() => {
    return () => stopSpeaking();
  }, [kuralNum]);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') goNext();
      if (e.key === 'ArrowLeft') goPrev();
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [goNext, goPrev]);

  // Listen for speech end to reset button state
  // Auto-reset playing state when speech ends
  useEffect(() => {
    if (!playingLang) return;
    const check = setInterval(() => {
      if (!isAudioPlaying()) {
        setPlayingLang(null);
      }
    }, 500);
    return () => clearInterval(check);
  }, [playingLang]);

  const handlePlay = (lang: Language) => {
    if (!kural) return;
    if (playingLang === lang) {
      stopSpeaking();
      setPlayingLang(null);
      return;
    }
    stopSpeaking();
    setPlayingLang(lang);
    speakKural(kural, lang);
  };

  if (!kural || !chapter || !book) return <Layout><p className="text-center text-muted-foreground mt-20">Kural not found</p></Layout>;

  return (
    <Layout
      showBack
      breadcrumbs={[
        { label: book.name[language], path: `/book/${book.id}` },
        { label: chapter.name[language], path: `/chapter/${chapter.number}` },
        { label: `${uiText.kural[language]} ${kural.number}` },
      ]}
    >
      <div className="max-w-2xl mx-auto pt-8 sm:pt-16">
        <motion.div
          key={kural.number}
          className="glass-card rounded-2xl p-8 sm:p-12 text-center"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4 }}
        >
          <p className="text-xs text-muted-foreground uppercase tracking-widest mb-1">
            {chapter.name[language]}
          </p>
          <p className="text-xs text-primary/50 font-mono mb-8">
            {uiText.kural[language]} {kural.number}
          </p>

          <p className="font-tamil text-2xl sm:text-3xl md:text-4xl text-primary text-glow leading-relaxed">
            {kural.tamil.line1}
          </p>
          <p className="font-tamil text-2xl sm:text-3xl md:text-4xl text-primary text-glow leading-relaxed mb-8">
            {kural.tamil.line2}
          </p>

          <div className="h-px w-16 mx-auto bg-primary/20 mb-8" />

          {language !== 'ta' && (
            <p className="text-base sm:text-lg text-foreground/80 leading-relaxed mb-8 font-display italic">
              "{kural.translations[language]}"
            </p>
          )}

          {/* ── 5-Language Audio Buttons ── */}
          <div className="pt-4 border-t border-primary/10">
            <p className="text-xs text-muted-foreground mb-3">🔊 {uiText.listen[language]}</p>
            <div className="flex items-center justify-center gap-3 flex-wrap">
              {ALL_LANGS.map((lang) => {
                const isActive = playingLang === lang;
                const label = LANG_LABELS[lang];
                return (
                  <button
                    key={lang}
                    onClick={() => handlePlay(lang)}
                    aria-label={`Read in ${label.native}`}
                    className={`
                      flex flex-col items-center gap-1 group
                    `}
                  >
                    <span
                      className={`
                        w-12 h-12 rounded-full flex items-center justify-center text-lg
                        border-2 transition-all duration-200
                        ${isActive
                          ? 'bg-[#D4AF37] border-[#B8962F] text-white animate-pulse shadow-[0_0_12px_rgba(212,175,55,0.5)]'
                          : 'bg-white/10 border-primary/30 text-primary hover:scale-110 hover:border-[#D4AF37] hover:shadow-[0_0_12px_rgba(212,175,55,0.3)]'
                        }
                      `}
                    >
                      {isActive ? '⏹️' : '▶️'}
                    </span>
                    <span className="text-[10px] text-muted-foreground group-hover:text-primary transition-colors">
                      {label.native}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </motion.div>

        {/* Navigation */}
        <div className="flex items-center justify-between mt-8">
          <button
            onClick={goPrev}
            disabled={!prevKural}
            className="glass-card flex items-center gap-2 px-4 py-2 rounded-lg text-sm disabled:opacity-30 hover:bg-primary/10 transition-colors text-foreground"
          >
            <ChevronLeft className="w-4 h-4" />
            {uiText.previous[language]}
          </button>
          <span className="text-xs text-muted-foreground">
            {currentIdx + 1} / {chapterKurals.length}
          </span>
          <button
            onClick={goNext}
            disabled={!nextKural}
            className="glass-card flex items-center gap-2 px-4 py-2 rounded-lg text-sm disabled:opacity-30 hover:bg-primary/10 transition-colors text-foreground"
          >
            {uiText.next[language]}
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </Layout>
  );
}
