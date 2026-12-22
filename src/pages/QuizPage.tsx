import {LevelQuizSection} from '../components/LevelQuizSection';
import {PageHeader, type PageId} from '../components/PageHeader';

interface QuizPageProps {
  isDark: boolean;
  onToggleTheme: () => void;
  onNavigate: (page: PageId) => void;
  onRecommendEnroll: (fontTitle: string) => void;
}

export function QuizPage({
  isDark,
  onToggleTheme,
  onNavigate,
  onRecommendEnroll,
}: QuizPageProps) {
  return (
    <main className="bg-[#fafaf9] text-[#0a0a0a] dark:bg-[#0c0c0e] dark:text-[#f5f5f4] transition-colors duration-300 px-5 sm:px-10 md:px-14 pb-20 sm:pb-28">
      <PageHeader
        kicker="03. Typography &amp; Licensing Quiz"
        titlePrefix="Test your craft in"
        titleAccent="5 minutes"
        description="Answer 15 timed questions on kerning, variable fonts, OpenType SVG, and commercial licensing to discover your recommended Alphaxen release."
        isDark={isDark}
        onToggleTheme={onToggleTheme}
        onBackHome={() => onNavigate('home')}
      />

      <div className="max-w-6xl mx-auto">
        <LevelQuizSection onRecommendEnroll={onRecommendEnroll} embedded />
      </div>
    </main>
  );
}
