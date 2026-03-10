import { useState } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { LanguageProvider } from "@/contexts/LanguageContext";
import IntroAnimation from "@/components/IntroAnimation";
import Index from "./pages/Index";
import BookView from "./pages/BookView";
import ChapterView from "./pages/ChapterView";
import KuralView from "./pages/KuralView";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => {
  const [introComplete, setIntroComplete] = useState(false);

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <LanguageProvider>
          <Toaster />
          <Sonner />
          {!introComplete && (
            <IntroAnimation onComplete={() => setIntroComplete(true)} />
          )}
          <BrowserRouter>
            <Routes>
              <Route path="/" element={<Index />} />
              <Route path="/book/:bookId" element={<BookView />} />
              <Route path="/chapter/:chapterNum" element={<ChapterView />} />
              <Route path="/kural/:kuralNum" element={<KuralView />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </BrowserRouter>
        </LanguageProvider>
      </TooltipProvider>
    </QueryClientProvider>
  );
};

export default App;
