import { Link } from 'react-router-dom';
import Logo from '../TopBar/Logo';
import { AUTHOR_URL, GITHUB_URL } from '@/lib/site';

const Footer = () => {
  return (
    <footer className="border-t border-border/70 bg-card/40">
      <div className="container flex flex-col gap-8 py-10 sm:flex-row sm:items-center sm:justify-between">
        <Link to="/" className="inline-flex items-center" aria-label="Kalki UI Hooks">
          <Logo />
        </Link>

        <nav aria-label="Footer" className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted-foreground">
          <Link to="/hooks" className="transition-colors hover:text-foreground">
            Hooks
          </Link>
          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-foreground"
          >
            GitHub
          </a>
        </nav>

        <p className="text-xs text-muted-foreground">
          Designed and developed by{' '}
          <a
            target="_blank"
            rel="noopener noreferrer"
            href={AUTHOR_URL}
            className="font-medium text-foreground transition-colors hover:text-primary"
            aria-label="Ravi Teja Ladi"
          >
            Ravi Teja Ladi
          </a>
        </p>
      </div>
    </footer>
  );
};

export default Footer;
