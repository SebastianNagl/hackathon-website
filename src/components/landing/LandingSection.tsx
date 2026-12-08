import React from 'react';

type Tone = 'white' | 'cream' | 'sky';

type Props = {
  id?: string
  eyebrow: string
  // light background tone for this band, alternated between sections to
  // keep the page feeling warm and hand-laid-out rather than one flat slab
  tone?: Tone
  // extra classes for the outer <section>
  className?: string
  children: React.ReactNode
};

const toneClass: Record<Tone, string> = {
  white: 'bg-white',
  cream: 'bg-olive-2',
  sky: 'bg-blue-3',
};

// LandingSection is the shared shell for the landing-page blocks: a light,
// full-bleed band with a hairline top border, an eyebrow label and a
// centred content column.
export function LandingSection(
    {id, eyebrow, tone = 'white', className = '', children}: Props,
) {
  return (
    <section
      id={id}
      className={toneClass[tone] + ' text-blue-12 border-t border-black/5 ' +
        'py-20 md:py-28 px-6 ' + className}
    >
      <div className={'max-w-[1000px] mx-auto'}>
        <p className={'text-blue-11 text-text-s font-semi-bold uppercase ' +
          'tracking-[0.18em] mb-5'}>
          {eyebrow}
        </p>
        {children}
      </div>
    </section>
  );
}
