'use client';

import Link from 'next/link';
import { useState } from 'react';

import { useLanguage } from './LanguageProvider';
export default function SiteHeader() {
  const { t, language, choose } = useLanguage();
  const navigation = [
    { label: t.projects, href: '#projects' },
    { label: t.skills, href: '#skills' },
    { label: t.experience, href: '#experience' },
  ];

  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header
      onKeyDown={(e) => {
        if (e.key === 'Escape' && menuOpen) {
          setMenuOpen(false);
          e.currentTarget.querySelector('button')?.focus();
        }
      }}
    >
      <div className='site-header__inner'>
        <Link
          href='#home'
          className='site-brand'
          aria-label={'Ignacio José García Padilla, ' + t.home}
          onClick={() => setMenuOpen(false)}
        >
          <svg
            width='41'
            height='41'
            viewBox='0 0 44 44'
            fill='none'
            stroke='currentColor'
            strokeWidth='1.8'
            aria-hidden='true'
          >
            <path d='M2 34L15 13L22 24L29 10L42 34ZM10 21L15 23L18 18M24 20L29 22L34 19' />
            <path
              fill='currentColor'
              stroke='none'
              d='M21 1L22.5 6L27 7L22.5 8L21 13L19.5 8L15 7L19.5 6Z'
            />
          </svg>
          IGP
        </Link>

        <button
          type='button'
          className='menu-toggle'
          aria-label={menuOpen ? t.close : t.open}
          aria-expanded={menuOpen}
          aria-controls='primary-navigation'
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
        </button>

        <nav
          id='primary-navigation'
          className={`site-nav${menuOpen ? 'site-nav--open' : ''}`}
          aria-label={t.nav}
        >
          {navigation.map((item) => (
            <Link
              href={item.href}
              key={item.href}
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </Link>
          ))}
          <Link
            href='#contact'
            className='site-nav__contact'
            onClick={() => setMenuOpen(false)}
          >
            {t.contact}
            <span aria-hidden='true'>↗</span>
          </Link>
        </nav>
        <button
          type='button'
          className='language-switch'
          aria-label={t.change}
          title={t.change}
          onClick={() => {
            setMenuOpen(false);
            choose();
          }}
        >
          <svg
            width='17'
            height='17'
            viewBox='0 0 24 24'
            fill='none'
            stroke='currentColor'
            strokeWidth='1.6'
            aria-hidden='true'
          >
            <circle cx='12' cy='12' r='10' />
            <ellipse cx='12' cy='12' rx='4' ry='10' />
            <path d='M2 12H22' />
          </svg>
          {language.toUpperCase()}
        </button>
      </div>
    </header>
  );
}
