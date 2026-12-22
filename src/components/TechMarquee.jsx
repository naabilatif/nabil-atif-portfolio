import React from 'react';

const ITEMS = [
  'HTML5',
  'CSS3',
  'Tailwind CSS',
  'JavaScript',
  'React.js',
  'Next.js',
  'Node.js',
  'Express.js',
];

export default function TechMarquee() {
  return (
    <div
      dir="ltr"
      aria-label="Core technologies"
      className="border-y border-slate-200 bg-white py-4 dark:border-white/10 dark:bg-[#070b16] transition-colors duration-200"
    >
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-6 gap-y-2 px-6">
        {ITEMS.map((item, idx) => (
          <React.Fragment key={item}>
            <span className="font-display text-xs font-semibold tracking-[0.14em] text-slate-700 dark:text-slate-300 sm:text-sm">
              {item}
            </span>
            {idx < ITEMS.length - 1 && (
              <span aria-hidden="true" className="text-red-500/80">
                ·
              </span>
            )}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
}
