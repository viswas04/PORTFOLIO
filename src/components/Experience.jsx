import { experience } from '../data/portfolio.js';
import Reveal from './Reveal.jsx';

export default function Experience() {
  return (
    <section id="experience" className="border-t border-line">
      <div className="container-x">
        <Reveal>
          <p className="eyebrow">Experience</p>
          <h2 className="h2 mt-3">Professional experience.</h2>
        </Reveal>
        <ol className="mt-12 border-l border-line">
          {experience.map((e, i) => (
            <Reveal
              as="li"
              key={e.company}
              delay={0.08 + i * 0.1}
              className="group relative pb-12 pl-6 last:pb-0 sm:pl-10"
            >
              <span className="absolute -left-[5px] top-2 h-2.5 w-2.5 rounded-full border-2 border-accent bg-paper transition-colors duration-200 ease-in-out group-hover:bg-accent" />
              <p className="text-xs font-semibold tracking-widest text-accent">EXPERIENCE 0{i + 1}</p>
              <div className="mt-2 flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                <h3 className="font-display text-2xl sm:text-3xl">{e.role}</h3>
                <span className="text-sm text-muted">{e.duration}</span>
              </div>
              <p className="mt-1 text-sm font-medium tracking-wider text-charcoal">{e.company}</p>
              <ul className="mt-5 max-w-3xl space-y-2.5 text-charcoal">
                {e.points.map((p) => (
                  <li key={p} className="flex gap-3 leading-relaxed">
                    <span className="mt-2.5 h-px w-3 shrink-0 bg-accent" />
                    {p}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
