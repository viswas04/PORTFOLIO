import viswasPhoto from "../assets/viswas.png";
import { motion } from 'framer-motion';
import { ArrowDownRight, Mail } from 'lucide-react';
import { profile, links, linkedinUrl } from '../data/portfolio.js';
import { GithubIcon, LinkedinIcon } from './Icons.jsx';
import { EASE_OUT_EXPO } from './Reveal.jsx';

const fade = (delay) => ({
  initial: { opacity: 0, y: 14 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay, ease: EASE_OUT_EXPO },
});

export default function Hero() {
  return (
    <section id="home" className="flex min-h-screen items-center pb-16 pt-28 md:pt-32">
      <div className="container-x grid items-center gap-12 md:grid-cols-12">
        <div className="md:col-span-7">
          <motion.p {...fade(0)} className="eyebrow">HELLO, I'M</motion.p>
          <motion.h1 {...fade(0.09)} className="mt-4 font-display text-[3.2rem] leading-[0.95] sm:text-7xl lg:text-8xl">
            {profile.heroName[0]}<br />{profile.heroName[1]}
          </motion.h1>
          <motion.p {...fade(0.18)} className="mt-6 text-sm font-medium text-charcoal sm:text-base">{profile.title}</motion.p>
          <motion.p {...fade(0.27)} className="mt-6 max-w-xl text-lg leading-relaxed text-charcoal">{profile.intro}</motion.p>
          <motion.p {...fade(0.36)} className="mt-4 max-w-xl leading-relaxed text-muted">{profile.support}</motion.p>
          <motion.div {...fade(0.45)} className="mt-8 flex flex-wrap gap-3">
            <a href="#projects" className="group btn btn-primary">
              Explore My Work
              <ArrowDownRight
                size={16}
                className="transition-transform duration-200 ease-in-out group-hover:translate-x-0.5 group-hover:translate-y-0.5"
              />
            </a>
            <a href="#contact" className="btn btn-ghost">Contact Me</a>
          </motion.div>
          <motion.div {...fade(0.54)} className="mt-8 flex flex-wrap items-center gap-5">
            <div className="flex items-center gap-3 text-muted">
              <a
                href={links.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="rounded-md p-1 transition-all duration-200 ease-in-out hover:-translate-y-0.5 hover:text-ink"
              >
                <GithubIcon />
              </a>
              <a
                href={linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="rounded-md p-1 transition-all duration-200 ease-in-out hover:-translate-y-0.5 hover:text-ink"
              >
                <LinkedinIcon />
              </a>
              <a
                href={`mailto:${links.email}`}
                aria-label="Email"
                className="rounded-md p-1 transition-all duration-200 ease-in-out hover:-translate-y-0.5 hover:text-ink"
              >
                <Mail size={18} />
              </a>
            </div>
            <span className="h-4 w-px bg-line" />
            <span className="inline-flex items-center gap-2 text-sm text-muted">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-50" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
              </span>
              {profile.status}
            </span>
          </motion.div>
        </div>

        <motion.div
          className="md:col-span-5"
          initial={{ opacity: 0, scale: 0.96, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.68, delay: 0.2, ease: EASE_OUT_EXPO }}
        >
          <div className="group relative mx-auto aspect-[4/5] w-full max-w-xs sm:max-w-sm">
            <div
              className="absolute -right-3 -top-3 h-full w-full rounded-xl border border-line/70 transition-transform duration-300 ease-in-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
            <div className="relative h-full w-full overflow-hidden rounded-xl border border-line/80 bg-white shadow-sm transition-shadow duration-300 ease-in-out group-hover:shadow-md">
              <img
                src={viswasPhoto}
                alt="Molugu Venkata Viswas"
                className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.02]"
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
