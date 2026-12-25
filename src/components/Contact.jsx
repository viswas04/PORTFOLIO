import { Mail, Phone, ArrowUpRight } from 'lucide-react';
import { contact, links, linkedinUrl } from '../data/portfolio.js';
import { GithubIcon, LinkedinIcon } from './Icons.jsx';
import Reveal from './Reveal.jsx';

export default function Contact() {
  const rows = [
    { label: 'Email', value: links.email, href: `mailto:${links.email}`, icon: <Mail size={18} /> },
    { label: 'Phone', value: links.phone, href: `tel:${links.phoneHref}`, icon: <Phone size={18} /> },
    { label: 'GitHub', value: 'github.com/viswas04', href: links.github, icon: <GithubIcon />, ext: true },
    { label: 'LinkedIn', value: 'Connect on LinkedIn', href: linkedinUrl, icon: <LinkedinIcon />, ext: true },
  ];
  return (
    <section id="contact" className="border-t border-line bg-ink text-paper">
      <div className="container-x grid gap-12 md:grid-cols-12">
        <Reveal className="md:col-span-6">
          <p className="eyebrow !text-[#8fbfab]">Contact</p>
          <h2 className="mt-3 font-display text-3xl leading-tight sm:text-5xl">{contact.heading}</h2>
          <p className="mt-5 max-w-md leading-relaxed text-paper/70">{contact.description}</p>
          <a
            href={`mailto:${links.email}`}
            className="btn mt-8 bg-paper text-ink hover:bg-accentSoft"
          >
            <Mail size={16} />
            Email Me
          </a>
        </Reveal>
        <Reveal delay={0.1} className="md:col-span-6">
          <ul className="divide-y divide-white/15 border-y border-white/15">
            {rows.map((r) => (
              <li key={r.label}>
                <a
                  href={r.href}
                  {...(r.ext ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  className="group flex items-center gap-4 py-5 transition-colors duration-200 ease-in-out hover:text-[#8fbfab]"
                >
                  <span className="transition-transform duration-200 ease-in-out group-hover:translate-x-0.5">
                    {r.icon}
                  </span>
                  <span className="w-20 text-xs uppercase tracking-widest text-paper/60 transition-colors duration-200 group-hover:text-paper/80">
                    {r.label}
                  </span>
                  <span className="flex-1 break-all text-sm sm:text-base">{r.value}</span>
                  <ArrowUpRight
                    size={16}
                    className="translate-y-0.5 opacity-0 transition-all duration-200 ease-in-out group-hover:translate-x-0.5 group-hover:translate-y-0 group-hover:opacity-100"
                  />
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
