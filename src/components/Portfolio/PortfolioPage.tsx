'use client';
import { useLanguage } from './LanguageProvider';
import Link from 'next/link';
import Aurora from './Aurora';

function Illustration({ theme }: { theme: string }) {
  return (
    <svg
      className={'art ' + theme}
      viewBox='0 0 360 200'
      aria-hidden='true'
      fill='none'
      stroke='currentColor'
    >
      {theme === 'cobalt' ? (
        <g transform='translate(180 42)'>
          {[64, 32, 0].map((y) => (
            <g key={y} transform={'translate(0 ' + y + ')'}>
              <path d='M-76 0L0 36 76 0V12L0 48 -76 12Z' fill='#101b34' />
              <path d='M-76 0L0 -36 76 0 0 36Z' fill='#263e70' />
              <path d='M0 36V48M-38 -18L38 18M38 -18L-38 18' />
            </g>
          ))}
        </g>
      ) : theme === 'teal' ? (
        <g>
          {Array.from({ length: 17 }, (_, i) => (
            <path
              key={i}
              transform={'translate(0 ' + (i * 9 - 54) + ')'}
              d='M-10 65Q65 120 127 54T237 42T380 5'
              opacity='.44'
            />
          ))}
          <circle cx='180' cy='100' r='38' fill='#10312e' />
          <path d='M180 47V153M127 100H233' />
          <circle cx='180' cy='100' r='7' fill='currentColor' />
        </g>
      ) : (
        <g fontSize='24' fontWeight='600'>
          {[0, 1].map((i) => (
            <g
              key={i}
              transform={
                'translate(' + (89 + i * 79) + ' ' + (43 + i * 48) + ')'
              }
            >
              <rect width='103' height='68' rx='13' fill='#41291f' />
              <text
                x='51'
                y='43'
                textAnchor='middle'
                fill='currentColor'
                stroke='none'
              >
                {i ? 'ES' : 'EN'}
              </text>
            </g>
          ))}
        </g>
      )}
    </svg>
  );
}

export default function PortfolioPage() {
  const { t } = useLanguage();
  return (
    <main>
      <section className='hero'>
        <Aurora />
        <div className='intro'>
          <p className='label'>
            <span aria-hidden='true'>✦</span> {t.role}
          </p>
          <h1>
            Ignacio José
            <br />
            García Padilla
          </h1>
          <p className='lead'>{t.lead}</p>
          <div className='actions'>
            <Link className='primary' href='#projects'>
              {t.view} <span aria-hidden='true'>↓</span>
            </Link>
            <Link href='#contact'>
              {t.touch} <span aria-hidden='true'>↗</span>
            </Link>
          </div>
        </div>
        <p className='location'>
          <svg
            width='17'
            height='17'
            viewBox='0 0 24 24'
            fill='none'
            stroke='currentColor'
            strokeWidth='1.6'
            aria-hidden='true'
          >
            <path d='M12 22S4 14 4 9a8 8 0 1 1 16 0c0 5-8 13-8 13Z' />
            <circle cx='12' cy='9' r='3' />
          </svg>
          Cabo Rojo, Puerto Rico <span>·</span> {t.bilingual}
        </p>
      </section>
      <div className='forest'>
        <section id='projects'>
          <h2>
            <small>01</small>
            {t.projects}
          </h2>
          <div className='projects'>
            {t.work.map((p) => (
              <article key={p.number}>
                <Illustration theme={p.theme} />
                <p className='label'>{p.category}</p>
                <h3>{p.title}</h3>
                <p>{p.description}</p>
                <ul>
                  {p.tags.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>
        <section id='skills'>
          <h2>
            <small>02</small>
            {t.skills}
          </h2>
          {t.capabilities.map((c) => (
            <article className='row' key={c.title}>
              <h3>{c.title}</h3>
              <p>{c.description}</p>
              <ul>
                {c.skills.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </article>
          ))}
        </section>
        <section id='experience'>
          <h2>
            <small>03</small>
            {t.experience}
          </h2>
          <div className='background'>
            <article id='about'>
              <h3>{t.history}</h3>
              {t.jobs.map(([title, place, description]) => (
                <p key={title}>
                  <strong>{title}</strong>
                  {place}
                  <br />
                  {description}
                </p>
              ))}
            </article>
            <article>
              <h3>{t.training}</h3>
              {t.certificates.map((t) => (
                <p key={t.title}>
                  <strong>{t.title}</strong>
                  {t.provider} · {t.detail}
                </p>
              ))}
              <p>
                <strong>{t.languages}</strong>
                {t.levels}
              </p>
            </article>
          </div>
        </section>
        <section id='contact'>
          <h2>
            <small>04</small>
            {t.touch}
          </h2>
          <a href='mailto:ignaciojg2001@gmail.com'>ignaciojg2001@gmail.com ↗</a>
          <p>{t.availability}</p>
        </section>
      </div>
      <div className='cabin' aria-hidden='true' />
    </main>
  );
}
