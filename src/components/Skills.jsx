import { skills } from '../data/portfolio.js';
import Reveal from './Reveal.jsx';

export default function Skills() {
  return (
    <section id="skills" className="border-t border-line bg-paper">
      <div className="container-x">
        <Reveal>
          <p className="eyebrow">TECHNICAL SKILLS</p>
          <h2 className="h2 mt-3">Tools &amp; capabilities.</h2>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 items-start gap-6 md:grid-cols-2 lg:grid-cols-3">
          {skills.map((category, i) => (
            <Reveal
              key={category.group}
              delay={i * 0.08}
              className="w-full rounded-xl border border-line bg-[#fdfcfa] p-7 transition-colors duration-300 ease-in-out hover:border-accent/45 sm:p-8"
            >
              <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-accent">
                {category.group}
              </h3>
              <ul className="mt-5 flex flex-wrap gap-2.5">
                {category.items.map((tool) => (
                  <li
                    key={tool}
                    className="rounded-lg border border-line bg-paper px-3.5 py-1.5 text-sm text-charcoal transition-colors duration-200 ease-in-out hover:border-accent/60 hover:bg-accentSoft/45 hover:text-ink"
                  >
                    {tool}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
