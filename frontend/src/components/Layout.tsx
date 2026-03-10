import { ReactNode } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import AnimatedBackground from './AnimatedBackground';
import LanguageSelector from './LanguageSelector';
import { useLanguage } from '@/contexts/LanguageContext';
import { uiText } from '@/data/kurals';

interface LayoutProps {
  children: ReactNode;
  showBack?: boolean;
  breadcrumbs?: { label: string; path?: string }[];
}

export default function Layout({ children, showBack = false, breadcrumbs }: LayoutProps) {
  const navigate = useNavigate();
  const { language } = useLanguage();

  return (
    <div className="min-h-screen relative">
      <AnimatedBackground />

      {/* Header */}
      <header className="relative z-10 flex items-center justify-between px-4 sm:px-8 py-4">
        <div className="flex items-center gap-4">
          {showBack && (
            <button
              onClick={() => navigate(-1)}
              className="glass-card p-2 rounded-full hover:bg-primary/10 transition-colors"
            >
              <ArrowLeft className="w-5 h-5 text-primary" />
            </button>
          )}
          <button onClick={() => navigate('/')} className="flex items-center gap-2 group">
            <span className="font-tamil text-lg sm:text-xl text-primary text-glow">திருக்குறள்</span>
            <span className="hidden sm:inline font-display text-sm text-muted-foreground tracking-wider">Thirukkural</span>
          </button>
        </div>

        <div className="flex items-center gap-4">
          {/* Breadcrumbs */}
          {breadcrumbs && breadcrumbs.length > 0 && (
            <nav className="hidden md:flex items-center gap-2 text-sm text-muted-foreground">
              <button onClick={() => navigate('/')} className="hover:text-primary transition-colors">
                {uiText.home[language]}
              </button>
              {breadcrumbs.map((crumb, i) => (
                <span key={i} className="flex items-center gap-2">
                  <span className="text-primary/30">/</span>
                  {crumb.path ? (
                    <button onClick={() => navigate(crumb.path!)} className="hover:text-primary transition-colors">
                      {crumb.label}
                    </button>
                  ) : (
                    <span className="text-foreground/70">{crumb.label}</span>
                  )}
                </span>
              ))}
            </nav>
          )}
          <LanguageSelector />
        </div>
      </header>

      {/* Content */}
      <motion.main
        className="relative z-10 px-4 sm:px-8 pb-12"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        {children}
      </motion.main>
    </div>
  );
}
