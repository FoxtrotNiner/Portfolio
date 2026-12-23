'use client';
import { useLanguage } from './LanguageProvider';
export default function SiteFooter() {
  const { t } = useLanguage();
  return (
    <footer>
      © {new Date().getFullYear()} Ignacio José García Padilla
      <a href='#home'>{t.top} ↑</a>
    </footer>
  );
}
