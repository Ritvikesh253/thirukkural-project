import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLanguage } from '@/contexts/LanguageContext';
import { uiText } from '@/data/kurals';

export default function IntroAnimation({ onComplete }: { onComplete: () => void }) {
  const [show, setShow] = useState(true);
  const { language } = useLanguage();
  const title = 'திருக்குறள்';
  const chars = title.split('');

  useEffect(() => {
    const timer = setTimeout(() => setShow(false), 4000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence onExitComplete={onComplete}>
      {show && (
        <motion.div
          className="fixed inset-0 flex flex-col items-center justify-center bg-background"
          style={{ zIndex: 100 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8 }}
        >
          {/* Decorative rings */}
          <motion.div
            className="absolute w-[500px] h-[500px] rounded-full border opacity-10"
            style={{ borderColor: 'hsl(42 90% 55%)' }}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 0.1 }}
            transition={{ duration: 2, ease: 'easeOut' }}
          />
          <motion.div
            className="absolute w-[700px] h-[700px] rounded-full border opacity-5"
            style={{ borderColor: 'hsl(42 90% 55%)' }}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 0.05 }}
            transition={{ duration: 2.5, ease: 'easeOut', delay: 0.3 }}
          />

          {/* Main title */}
          <div className="font-tamil text-5xl sm:text-7xl md:text-8xl text-glow text-primary tracking-wider mb-6">
            {chars.map((char, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 + i * 0.12, duration: 0.6, ease: 'easeOut' }}
              >
                {char}
              </motion.span>
            ))}
          </div>

          {/* English title */}
          <motion.p
            className="font-display text-xl sm:text-2xl text-primary/70 tracking-[0.3em] uppercase mb-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.8, duration: 1 }}
          >
            Thirukkural
          </motion.p>

          {/* Subtitle */}
          <motion.p
            className="font-display text-base sm:text-lg text-muted-foreground italic max-w-md text-center"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2.4, duration: 1 }}
          >
            {uiText.subtitle[language]}
          </motion.p>

          {/* Decorative line */}
          <motion.div
            className="mt-8 h-px w-32 bg-primary/30"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 3, duration: 1 }}
          />

          <motion.p
            className="mt-4 text-sm text-muted-foreground font-display"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 3.2, duration: 0.8 }}
          >
            {uiText.byThiruvalluvar[language]}
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
