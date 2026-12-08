import React from 'react';
import {LandingSection} from './LandingSection';

const stats: {num: string; label: string; tone: 'light' | 'dark'}[] = [
  {num: '51', label: 'Teilnehmende', tone: 'light'},
  {num: '14', label: 'Teams', tone: 'dark'},
  {num: '8', label: 'Challenges', tone: 'light'},
  {num: '10', label: 'Tage', tone: 'dark'},
];

const statTone = {
  light: 'bg-blue-3 text-blue-11',
  dark: 'bg-blue-4 text-blue-12',
};

// LandingLeitthema – the "Access to Justice" theme statement plus a key-figure
// strip.
export function LandingLeitthema() {
  return (
    <LandingSection eyebrow={'Leitthema 2026'}>
      <h2 className={'text-3xl md:text-5xl font-bold leading-tight mb-6'}>
        Zugang zum Recht.<br />
        <span className={'text-blue-11'}>Für alle.</span>
      </h2>

      <div className={'max-w-[680px] flex flex-col gap-5 text-text-l ' +
        'md:text-head-s leading-relaxed text-grey-11'}>
        <p>
          Der Legal Loves Tech Hackathon 2026 stand unter dem Leitthema{' '}
          <strong className={'text-blue-12'}>„Access to Justice"</strong>: Wie
          kann der Einsatz von Künstlicher Intelligenz und digitalen Werkzeugen
          dazu beitragen, rechtliche Prozesse verständlicher, zugänglicher und
          gerechter zu gestalten?
        </p>
        <p className={'text-blue-12 font-semi-bold'}>
          Gemeinsam haben wir Prototypen entwickelt, die Barrieren im
          Rechtssystem abbauen.
        </p>
      </div>

      <div className={'grid grid-cols-2 sm:grid-cols-4 gap-4 mt-12'}>
        {stats.map((s) => (
          <div key={s.label}
            className={statTone[s.tone] + ' rounded-2xl p-6 text-center'}>
            <div className={'text-4xl md:text-5xl font-bold leading-none'}>
              {s.num}
            </div>
            <div className={'text-text-s uppercase tracking-wide text-blue-12 ' +
              'mt-2 opacity-70'}>
              {s.label}
            </div>
          </div>
        ))}
      </div>
    </LandingSection>
  );
}
