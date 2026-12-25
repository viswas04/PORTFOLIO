import {
  Clapperboard,
  Film,
  PanelsTopLeft,
  Image,
  Video,
  Workflow,
  PenTool,
} from 'lucide-react';
import { servicesSection } from '../data/portfolio.js';
import Reveal from './Reveal.jsx';

const iconMap = {
  Clapperboard,
  Film,
  PanelsTopLeft,
  Image,
  Video,
  Workflow,
  PenTool,
};

export default function Services() {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="border-t border-line bg-[#eef4f0]/75"
    >
      <div className="container-x">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="eyebrow">{servicesSection.eyebrow}</p>
          <h2 id="services-heading" className="h2 mt-3">
            {servicesSection.heading}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
            {servicesSection.subtitle}
          </p>
        </Reveal>

        <ul className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {servicesSection.items.map((service, index) => {
            const Icon = iconMap[service.icon] || Clapperboard;
            return (
              <Reveal
                as="li"
                key={service.title}
                delay={index * 0.08}
                className="group flex h-full flex-col items-center rounded-xl border border-line/80 bg-white p-7 text-center shadow-sm transition-all duration-300 ease-in-out hover:-translate-y-1 hover:border-accent/45 hover:shadow-md"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accentSoft text-accent transition-all duration-200 ease-in-out group-hover:scale-105 group-hover:bg-accent group-hover:text-paper">
                  <Icon size={22} strokeWidth={1.75} aria-hidden="true" />
                </div>
                <h3 className="mt-5 font-display text-lg font-medium leading-snug text-ink sm:text-xl">
                  {service.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-charcoal">
                  {service.description}
                </p>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
