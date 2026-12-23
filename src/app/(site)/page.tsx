import PortfolioPage from '@/components/Portfolio/PortfolioPage';
import type { Metadata } from 'next';

import { metadataByLanguage } from '@/components/Portfolio/translations';
export const metadata: Metadata = metadataByLanguage.en;

export default function Home() {
  return <PortfolioPage />;
}
