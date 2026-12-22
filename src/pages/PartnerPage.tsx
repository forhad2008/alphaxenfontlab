import {BasalteSponsorSection} from '../components/basalte/BasalteSponsorSection';
import type {PageId} from '../components/PageHeader';

interface PartnerPageProps {
  isDark: boolean;
  onToggleTheme: () => void;
  onNavigate: (page: PageId) => void;
  onClose?: () => void;
}

export function PartnerPage({onNavigate, onClose}: PartnerPageProps) {
  return (
    <BasalteSponsorSection
      immersive
      onClose={onClose ?? (() => onNavigate('home'))}
    />
  );
}
