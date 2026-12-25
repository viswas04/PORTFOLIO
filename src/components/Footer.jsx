import { profile } from '../data/portfolio.js';

export default function Footer() {
  return (
    <footer className="border-t border-white/15 bg-ink py-8 text-paper/60">
      <div className="container-x flex flex-col justify-between gap-2 text-sm sm:flex-row">
        <p>© {new Date().getFullYear()} {profile.name}</p>
      </div>
    </footer>
  );
}
