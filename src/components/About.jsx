import { Sparkles, Clapperboard, Workflow, Code2 } from 'lucide-react';
import { about } from '../data/portfolio.js';
import Reveal from './Reveal.jsx';

const icons = [Sparkles, Clapperboard, Workflow, Code2];

export default function About() {
  return (
    <section id="about" className="border-t border-line">
      <div className="container-x grid gap-12 md:grid-cols-12">
        <Reveal className="md:col-span-5">
          <p className="eyebrow">About</p>
          <h2 className="h2 mt-3">{about.heading}</h2>
        </Reveal>
        <div className="md:col-span-7">
          <Reveal delay={0.08} className="space-y-5 text-lg leading-relaxed text-charcoal">
            {about.paragraphs.map((p) => <p key={p}>{p}</p>)}
          </Reveal>
          <ul className="mt-10 grid gap-3 sm:grid-cols-2">
            {about.highlights.map((h, i) => {
              const Icon = icons[i];
              return (
                <Reveal
                  as="li"
                  key={h}
                  delay={0.14 + i * 0.08}
                  className="group flex items-center gap-3 rounded-lg border border-line bg-white/60 px-4 py-4 transition-all duration-300 ease-in-out hover:-translate-y-0.5 hover:border-accent/45 hover:bg-white hover:shadow-sm"
                >
                  <Icon
                    size={18}
                    className="text-accent transition-transform duration-200 ease-in-out group-hover:scale-105"
                  />
                  <span className="text-sm font-medium">{h}</span>
                </Reveal>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
