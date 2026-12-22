import {BasalteSponsorSection} from '../components/basalte/BasalteSponsorSection';
import type {PageId} from '../components/PageHeader';

interface PartnerPageProps {
  isDark: boolean;
  onToggleTheme: () => void;
  onNavigate: (page: PageId) => void;
}

export function PartnerPage({onNavigate}: PartnerPageProps) {
  return (
    <BasalteSponsorSection
      immersive
      onClose={() => onNavigate('home')}
    />
  );
}
