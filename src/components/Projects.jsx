import { useState } from 'react';
import { Play, ExternalLink } from 'lucide-react';
import mahabharathaShowreel from '../assets/mahabharatha-showreel.mp4';
import creativeWorkflowImage from "../assets/ai-creative-workflows.png";
import computerVisionImage from "../assets/ai-computer-vision.png";
import { projects } from '../data/portfolio.js';
import Reveal from './Reveal.jsx';

const projectImages = {
  'AI CREATIVE WORKFLOWS': creativeWorkflowImage,
  'AI & COMPUTER VISION EXPERIMENTS': computerVisionImage,
};

function Media({ project }) {
  const [loaded, setLoaded] = useState(false);
  const imageSrc = project.image || projectImages[project.title];
  return (
    <div className="relative aspect-[16/10] w-full overflow-hidden bg-charcoal">
      <img
        src={imageSrc}
        alt={project.title}
        loading="lazy"
        decoding="async"
        onLoad={() => setLoaded(true)}
        className={`block h-full w-full object-cover transition-all duration-500 ease-out group-hover:scale-[1.03] ${
          loaded ? 'opacity-100' : 'opacity-90'
        }`}
      />
    </div>
  );
}

function ActionButton({ href, icon: Icon, children, primary }) {
  const cls = `btn ${primary ? 'btn-primary' : 'btn-ghost'}`;
  if (href) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>
        <Icon size={16} />
        {children}
      </a>
    );
  }
  return (
    <button
      type="button"
      disabled
      title="Link not yet available"
      className={`${cls} cursor-not-allowed opacity-60 hover:translate-y-0 hover:shadow-none active:scale-100`}
    >
      <Icon size={16} />
      {children} · Coming soon
    </button>
  );
}

export default function Projects() {
  const [main, ...rest] = projects;
  return (
    <section id="projects" className="border-t border-line">
      <div className="container-x">
        <Reveal>
          <p className="eyebrow">Featured Projects</p>
          <h2 className="h2 mt-3">Selected work.</h2>
        </Reveal>

        <Reveal
          delay={0.08}
          className="group mt-12 overflow-hidden rounded-xl border border-line bg-white/60 transition-all duration-300 ease-in-out hover:-translate-y-1 hover:border-accent/40 hover:bg-white/90 hover:shadow-md"
        >
          <div className="relative aspect-video w-full overflow-hidden rounded-t-xl bg-ink">
            <video
              src={mahabharathaShowreel}
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
              disablePictureInPicture
              controlsList="nodownload nofullscreen noremoteplayback"
              className="pointer-events-none h-full w-full object-cover"
            />
          </div>
          <div className="grid gap-8 p-6 sm:p-10 lg:grid-cols-2">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-accent">{main.category}</p>
              <h3 className="mt-2 font-display text-3xl sm:text-4xl">{main.title}</h3>
              <p className="mt-4 leading-relaxed text-charcoal">{main.description}</p>
              <div className="mt-6 flex flex-wrap gap-3">
                <ActionButton primary href={main.showreelUrl} icon={Play}>Watch Showreel</ActionButton>
                <ActionButton href={main.projectUrl} icon={ExternalLink}>View Project</ActionButton>
              </div>
            </div>
            <div className="space-y-6">
              <div>
                <h4 className="text-sm font-semibold">My contribution</h4>
                <ul className="mt-3 space-y-2 text-sm text-charcoal">
                  {main.contribution.map((c) => (
                    <li key={c} className="flex gap-3">
                      <span className="mt-2 h-px w-3 shrink-0 bg-accent" />
                      {c}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="text-sm font-semibold">Tools used</h4>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {main.tools.map((t) => (
                    <li
                      key={t}
                      className="rounded-full border border-line px-3 py-1 text-xs text-charcoal transition-colors duration-200 ease-in-out hover:border-accent/50 hover:text-ink"
                    >
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </Reveal>

        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {rest.map((p, i) => (
            <Reveal
              key={p.title}
              delay={0.1 + i * 0.1}
              className="group overflow-hidden rounded-xl border border-line bg-white/60 transition-all duration-300 ease-in-out hover:-translate-y-1 hover:border-accent/40 hover:bg-white/90 hover:shadow-md"
            >
              <Media project={p} />
              <div className="p-6">
                <p className="text-xs font-semibold uppercase tracking-widest text-accent">{p.category}</p>
                <h3 className="mt-2 font-display text-2xl">{p.title}</h3>
                <p className="mt-3 leading-relaxed text-charcoal">{p.description}</p>
                <span className="mt-4 inline-block rounded-full bg-accentSoft px-3 py-1 text-xs text-accent">
                  Placeholder · details coming soon
                </span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
