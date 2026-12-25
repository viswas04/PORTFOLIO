import { GraduationCap } from 'lucide-react';
import { education } from '../data/portfolio.js';
import Reveal from './Reveal.jsx';

export default function Education() {
  return (
    <section id="education" className="border-t border-line">
      <div className="container-x">
        <Reveal>
          <p className="eyebrow">Education</p>
          <h2 className="h2 mt-3">Academic background.</h2>
        </Reveal>
        <div className="mt-12 divide-y divide-line border-y border-line">
          {education.map((e, i) => (
            <Reveal
              key={e.degree}
              delay={0.06 + i * 0.08}
              className="grid gap-2 py-6 transition-colors duration-200 ease-in-out hover:bg-white/40 md:grid-cols-12 md:items-center md:gap-6 md:px-2"
            >
              <p className="text-sm text-muted md:col-span-2">{e.years}</p>
              <div className="md:col-span-7">
                <h3 className="flex items-start gap-2 font-display text-xl sm:text-2xl">
                  {i === 0 && <GraduationCap size={22} className="mt-1 shrink-0 text-accent" />}
                  {e.degree}
                </h3>
                <p className="mt-1 text-charcoal">{e.school}</p>
              </div>
              <p className="text-sm font-medium text-accent md:col-span-3 md:text-right">{e.score}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
