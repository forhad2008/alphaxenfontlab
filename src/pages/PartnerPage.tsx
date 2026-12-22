import {BasalteSponsorSection} from '../components/basalte/BasalteSponsorSection';
import {PageHeader, type PageId} from '../components/PageHeader';

interface PartnerPageProps {
  isDark: boolean;
  onToggleTheme: () => void;
  onNavigate: (page: PageId) => void;
}

export function PartnerPage({
  isDark,
  onToggleTheme,
  onNavigate,
}: PartnerPageProps) {
  return (
    <main className="bg-[#fafaf9] text-[#0a0a0a] dark:bg-[#0c0c0e] dark:text-[#f5f5f4] transition-colors duration-300">
      <div className="px-5 sm:px-10 md:px-14">
        <PageHeader
          kicker="Sponsored Partner Feature"
          titlePrefix="Interactive"
          titleAccent="Basalte"
          titleSuffix="Fragrances"
          description="Explore five signature volcanic niche fragrances from our partner house Basalte. Click any vessel to inspect scent notes up close, enable ambient audio, or enter fullscreen mode."
          isDark={isDark}
          onToggleTheme={onToggleTheme}
          onBackHome={() => onNavigate('home')}
        />
      </div>

      <BasalteSponsorSection standalone />
    </main>
  );
}
